import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createCanvas, Path2D, ImageData, GlobalFonts } from "@napi-rs/canvas";

import { THEMES } from "../src/themes.config.mjs";
import { buildThemeCss } from "../src/theme-css.mjs";

// Polyfill browser globals expected by ascii-magic-art/runtime/canvas.js before importing it.
globalThis.Path2D = Path2D;
globalThis.ImageData = ImageData;
globalThis.document = {
  createElement(tag) {
    if (tag === "canvas") return createCanvas(1, 1);
    return {};
  },
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const THEMES_OUT_DIR = path.join(ROOT_DIR, "themes");
const TMP_DIR = path.join(ROOT_DIR, ".tmp");
const SAMPLES_DIR = path.join(TMP_DIR, "samples");
const POSTERS_DIR = path.join(TMP_DIR, "posters");
const FRAMES_ROOT = path.join(TMP_DIR, "frames");
const ASCII_MAGIC_DIR = path.join(ROOT_DIR, "node_modules", "ascii-magic-art");

function ensureFonts() {
  const candidates = [
    ["/System/Library/Fonts/Menlo.ttc", "Menlo"],
    ["/System/Library/Fonts/Monaco.ttf", "Monaco"],
    ["/System/Library/Fonts/SFNSMono.ttf", "SF Mono"],
    ["/System/Library/Fonts/Supplemental/Apple Symbols.ttf", "Apple Symbols"],
  ];
  for (const [fontPath, family] of candidates) {
    if (fs.existsSync(fontPath) && !GlobalFonts.has(family)) {
      GlobalFonts.registerFromPath(fontPath, family);
    }
  }
  if (!GlobalFonts.has("Menlo")) {
    console.warn("Warning: Menlo font was not registered; fallback monospace will be used.");
  }
}

function parseCliArgs(argv) {
  let onlyIds = null;
  let framesOnly = false;
  let jsonOnly = false;
  for (const arg of argv) {
    if (arg.startsWith("--only=")) {
      onlyIds = new Set(
        arg
          .slice("--only=".length)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      );
    } else if (arg === "--frames-only") {
      framesOnly = true;
    } else if (arg === "--json-only") {
      jsonOnly = true;
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  return { onlyIds, framesOnly, jsonOnly };
}

function validateThemeJson(themeId, themeJson) {
  if (themeJson.version !== 1) throw new Error(`${themeId}: invalid version`);
  if (themeJson.appearance !== "dark") throw new Error(`${themeId}: appearance must be dark`);
  if (!/^#[0-9a-f]{6}$/i.test(themeJson.canvas)) throw new Error(`${themeId}: invalid canvas hex`);
  if (!/^#[0-9a-f]{6}$/i.test(themeJson.accent)) throw new Error(`${themeId}: invalid accent hex`);
  if (themeJson.css.length >= 100000) {
    throw new Error(`${themeId}: css length ${themeJson.css.length} exceeds 100000`);
  }
  const forbidden = [
    /@import/i,
    /image-set\s*\(/i,
    /url\s*\(\s*['"]?https?:/i,
    /filter\s*:\s*blur/i,
    /backdrop-filter\s*:\s*blur/i,
    /sidebar-wrapper\]\s*:has\(/i,
  ];
  for (const rx of forbidden) {
    if (rx.test(themeJson.css)) {
      throw new Error(`${themeId}: forbidden CSS pattern ${rx}`);
    }
  }
}

function writeThemeJson(theme) {
  fs.mkdirSync(THEMES_OUT_DIR, { recursive: true });
  const themeJson = {
    version: 1,
    name: theme.name,
    appearance: theme.appearance,
    canvas: theme.canvas,
    accent: theme.accent,
    colors: theme.colors,
    css: buildThemeCss(theme),
  };
  validateThemeJson(theme.id, themeJson);
  const outPath = path.join(THEMES_OUT_DIR, `${theme.id}.json`);
  fs.writeFileSync(outPath, `${JSON.stringify(themeJson, null, 2)}\n`, "utf8");
  return { outPath, cssBytes: Buffer.byteLength(themeJson.css, "utf8") };
}

function runImg2Webp({
  frameFiles,
  delayMs,
  outWebpPath,
  mode = "lossless",
  nearLossless = 100,
  quality = 75,
  method = 3,
  workDir,
}) {
  const argsFile = path.join(workDir, "img2webp-args.txt");
  const lines = ["-loop", "0", "-min_size", "-kmin", "0"];
  if (mode === "lossless") {
    lines.push("-lossless");
    if (nearLossless < 100) {
      lines.push("-near_lossless", String(nearLossless));
    }
  } else if (mode === "mixed") {
    lines.push("-mixed");
    if (nearLossless < 100) {
      lines.push("-near_lossless", String(nearLossless));
    }
  } else {
    lines.push("-lossy");
  }
  lines.push("-q", String(quality), "-m", String(method), "-d", String(delayMs), ...frameFiles, "-o", outWebpPath);
  fs.writeFileSync(argsFile, `${lines.join("\n")}\n`, "utf8");
  execFileSync("img2webp", [argsFile], { stdio: "pipe" });
}

function verifyWebp(outWebpPath, expectedFrames, delayMs, expectedWidth, expectedHeight) {
  const stat = fs.statSync(outWebpPath);
  const maxAllowedBytes = 16 * 1024 * 1024;
  if (stat.size >= maxAllowedBytes) {
    throw new Error(`${path.basename(outWebpPath)} is ${stat.size} bytes (>= 16 MB limit)`);
  }
  const info = execFileSync("webpmux", ["-info", outWebpPath], { encoding: "utf8" });
  const sizeRx = new RegExp(`Canvas size:\\s*${expectedWidth}\\s*x\\s*${expectedHeight}\\b`, "i");
  if (!sizeRx.test(info)) {
    throw new Error(`${path.basename(outWebpPath)} unexpected canvas size (expected ${expectedWidth}x${expectedHeight}):\n${info}`);
  }
  if (!/Features present:.*animation/i.test(info)) {
    throw new Error(`${path.basename(outWebpPath)} missing animation feature:\n${info}`);
  }
  if (!/Loop Count\s*:\s*0\b/i.test(info)) {
    throw new Error(`${path.basename(outWebpPath)} missing infinite loop count (0):\n${info}`);
  }
  const match = info.match(/Number of frames:\s*(\d+)/);
  const actualFrames = match ? Number(match[1]) : -1;
  if (actualFrames < 2 || actualFrames > expectedFrames) {
    throw new Error(
      `${path.basename(outWebpPath)} has ${actualFrames} frames, expected between 2 and ${expectedFrames}`,
    );
  }
  let totalDurationMs = 0;
  let parsedRows = 0;
  for (const line of info.split("\n")) {
    const m = line.match(/^\s*\d+:\s+\d+\s+\d+\s+\S+\s+-?\d+\s+-?\d+\s+(\d+)\s+/);
    if (m) {
      totalDurationMs += Number(m[1]);
      parsedRows++;
    }
  }
  const expectedDurationMs = expectedFrames * delayMs;
  if (parsedRows !== actualFrames || totalDurationMs !== expectedDurationMs) {
    throw new Error(
      `${path.basename(outWebpPath)} total duration ${totalDurationMs}ms (${parsedRows} rows), expected ${expectedDurationMs}ms`,
    );
  }
  return { sizeBytes: stat.size, frames: actualFrames, totalDurationMs };
}

async function buildTheme(theme, runtime, { framesOnly }) {
  const pieceUrl = pathToFileURL(path.join(ASCII_MAGIC_DIR, "pieces", `${theme.slug}.js`)).href;
  const mod = await import(pieceUrl);
  const { meta } = mod;

  const look = theme.look === "dots" ? { look: "dots" } : {};
  if (meta.cell === "square" && look.lift === undefined) look.lift = false;
  if (meta.dots) {
    for (const k in meta.dots) {
      if (look[k] === undefined) look[k] = meta.dots[k];
    }
  }

  const mode = runtime.renderMode(meta, look);
  const draw = mode === "text" ? runtime.withLook(mod.default(), meta.palette, look) : mod.default();

  const {
    width = 1920,
    height = 1080,
    bgFill,
    fps,
    frameCount,
    t0 = 0,
    delayMs,
    webpMode = "lossless",
    nearLossless = 100,
    webpQuality = 75,
    webpMethod = 3,
  } = theme.render;

  const aspect = runtime.cellAspect(meta);
  const cw = Math.max(width / meta.cols, height / (meta.rows * aspect));
  const ch = cw * aspect;
  const offsetX = (width - meta.cols * cw) / 2;
  const offsetY = (height - meta.rows * ch) / 2;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");
  const atlas = new runtime.GlyphAtlas();

  const renderFrameAt = (t) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = bgFill;
    ctx.fillRect(0, 0, width, height);
    const frame = draw(t);
    runtime.paint(ctx, frame, frame.palette || meta.palette, {
      ...look,
      x: offsetX,
      y: offsetY,
      cw,
      ch,
      mode,
      ink: "#e4e4e7",
      atlas,
      dpr: 1,
      noStamp: true,
    });
    return canvas.toBuffer("image/png");
  };

  if (framesOnly) {
    fs.mkdirSync(SAMPLES_DIR, { recursive: true });
    const sampleIndex = Math.floor(frameCount * 0.35);
    const sampleT = t0 + sampleIndex / fps;
    const samplePath = path.join(SAMPLES_DIR, `${theme.id}.png`);
    fs.writeFileSync(samplePath, renderFrameAt(sampleT));
    console.log(
      `[sample] ${theme.id}: ${width}x${height} mode=${mode} t=${sampleT.toFixed(2)}s -> ${path.relative(ROOT_DIR, samplePath)}`,
    );
    return;
  }

  const frameDir = path.join(FRAMES_ROOT, theme.id);
  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });
  fs.mkdirSync(POSTERS_DIR, { recursive: true });

  const posterIndex = Math.floor(frameCount * 0.35);
  const frameFiles = [];

  const startedAt = Date.now();
  for (let i = 0; i < frameCount; i++) {
    const t = t0 + i / fps;
    const png = renderFrameAt(t);
    const framePath = path.join(frameDir, `frame_${String(i).padStart(4, "0")}.png`);
    fs.writeFileSync(framePath, png);
    frameFiles.push(framePath);
    if (i === posterIndex) {
      fs.writeFileSync(path.join(POSTERS_DIR, `${theme.id}.png`), png);
    }
  }

  const outWebpPath = path.join(THEMES_OUT_DIR, `${theme.id}.webp`);
  fs.mkdirSync(THEMES_OUT_DIR, { recursive: true });
  const targetMaxBytes = 8 * 1024 * 1024;
  runImg2Webp({
    frameFiles,
    delayMs,
    outWebpPath,
    mode: webpMode,
    nearLossless,
    quality: webpQuality,
    method: webpMethod,
    workDir: frameDir,
  });

  const fallbacks = [
    { mode: "lossless", nearLossless: 60, quality: 75, method: 4 },
    { mode: "lossless", nearLossless: 20, quality: 75, method: 4 },
    { mode: "lossless", nearLossless: 0, quality: 75, method: 4 },
    { mode: "mixed", nearLossless: 0, quality: 70, method: 4 },
  ];
  for (const fb of fallbacks) {
    const size = fs.statSync(outWebpPath).size;
    if (size < targetMaxBytes) break;
    if (
      fb.mode === webpMode &&
      webpMode === "lossless" &&
      nearLossless <= fb.nearLossless &&
      webpMethod >= fb.method
    ) {
      continue;
    }
    console.log(
      `[re-encode] ${theme.id}: ${(size / 1048576).toFixed(2)} MB >= 8 MB, retrying mode=${fb.mode} nl=${fb.nearLossless} q=${fb.quality} m=${fb.method}`,
    );
    runImg2Webp({
      frameFiles,
      delayMs,
      outWebpPath,
      mode: fb.mode,
      nearLossless: fb.nearLossless,
      quality: fb.quality,
      method: fb.method,
      workDir: frameDir,
    });
  }

  const webpInfo = verifyWebp(outWebpPath, frameCount, delayMs, width, height);

  fs.rmSync(frameDir, { recursive: true, force: true });
  const { cssBytes } = writeThemeJson(theme);
  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(
    `[built] ${theme.id}: ${width}x${height}, ${webpInfo.frames}/${frameCount} frames (${(webpInfo.totalDurationMs / 1000).toFixed(2)}s @ ${fps}fps), ${(webpInfo.sizeBytes / 1048576).toFixed(2)} MB, css=${cssBytes}B (${elapsedSec}s)`,
  );
}

async function main() {
  const { onlyIds, framesOnly, jsonOnly } = parseCliArgs(process.argv.slice(2));

  const selected = onlyIds ? THEMES.filter((t) => onlyIds.has(t.id)) : THEMES;
  if (selected.length === 0) {
    throw new Error("No themes matched --only filter.");
  }

  if (jsonOnly) {
    for (const theme of selected) {
      const webpPath = path.join(THEMES_OUT_DIR, `${theme.id}.webp`);
      if (!fs.existsSync(webpPath)) {
        throw new Error(`Missing ${path.relative(ROOT_DIR, webpPath)}; run full build first.`);
      }
      const { cssBytes } = writeThemeJson(theme);
      console.log(`[json] ${theme.id}: css=${cssBytes}B`);
    }
    return;
  }

  ensureFonts();

  const canvasMod = await import(pathToFileURL(path.join(ASCII_MAGIC_DIR, "runtime", "canvas.js")).href);
  const glyphsMod = await import(pathToFileURL(path.join(ASCII_MAGIC_DIR, "runtime", "glyphs.js")).href);
  const runtime = {
    paint: canvasMod.paint,
    renderMode: canvasMod.renderMode,
    cellAspect: canvasMod.cellAspect,
    GlyphAtlas: canvasMod.GlyphAtlas,
    withLook: glyphsMod.withLook,
  };

  for (const theme of selected) {
    await buildTheme(theme, runtime, { framesOnly });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

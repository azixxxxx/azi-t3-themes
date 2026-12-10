import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { THEMES } from "../src/themes.config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const SRC_THEMES_DIR = path.join(ROOT_DIR, "themes");
const TARGET_THEMES_DIR = path.join(os.homedir(), ".t3", "userdata", "themes");

function main() {
  fs.mkdirSync(TARGET_THEMES_DIR, { recursive: true });

  for (const theme of THEMES) {
    const jsonSrc = path.join(SRC_THEMES_DIR, `${theme.id}.json`);
    const webpSrc = path.join(SRC_THEMES_DIR, `${theme.id}.webp`);
    if (!fs.existsSync(jsonSrc) || !fs.existsSync(webpSrc)) {
      throw new Error(`Missing built files for ${theme.id}. Run "npm run build" first.`);
    }

    const jsonDest = path.join(TARGET_THEMES_DIR, `${theme.id}.json`);
    const webpDest = path.join(TARGET_THEMES_DIR, `${theme.id}.webp`);

    fs.copyFileSync(webpSrc, webpDest);
    fs.copyFileSync(jsonSrc, jsonDest);

    const webpSizeMb = (fs.statSync(webpDest).size / 1048576).toFixed(2);
    console.log(`[installed] ${theme.id} -> ${TARGET_THEMES_DIR} (${webpSizeMb} MB WebP)`);
  }

  console.log(`\nInstalled ${THEMES.length} themes into ${TARGET_THEMES_DIR}`);
}

main();

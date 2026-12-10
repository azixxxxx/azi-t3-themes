<img src="assets/icon.svg" width="64" height="64" alt="azi-t3-themes icon">

# azi-t3-themes

A collection of 8 animated **4K UHD (`3840x2160`)** dark themes for [T3 Code](https://t3.codes), built from open-source animated ASCII scenes by [ASCII Magic](https://www.ascii-magic.com/ascii) (`ascii-magic-art`), paired with a Fable-inspired OKLCH palette hierarchy, subtle background blur during active conversations, and clean text contrast.

<!-- Hero preview slot: add screenshots/hero.png and remove this comment wrapper -->
<!-- ![azi-t3-themes Hero Preview](screenshots/hero.png) -->

## Features

- **Native 4K Animated WebP backgrounds**: rendered offline via `ascii-magic-art`'s canvas runtime at `3840x2160` (`desktop-4k` cover geometry) and encoded as lossless / near-lossless VP8L infinite loops (`Loop Count: 0`), with every asset strictly under T3 Code's 16 MB limit (`3.92 MB` to `14.65 MB`).
- **Scene-tuned 61-role OKLCH palettes**: each theme adapts neutral dark surface hues and primary/focus accents to match its scene while keeping warm ivory foreground text and semantic warning/error colors consistent.
- **Fable-inspired UI chrome**: built on T3 Code's native `--glass-opacity`, `--glass-blur`, `--glass-saturation`, and subtle bottom glow `--s` across the sidebar, project groups, composer, send button, switches, message bubbles, popovers, and scrollbars.
- **Adaptive readability**: empty welcome threads leave the 4K animation un-blurred; active conversations add a subtle `1.5-2.5px` backdrop blur, an edge-fading horizontal scrim across the center reading column (`42-53%` composite darkness), and light dark `text-shadow` on timeline prose (reset inside `.chat-markdown-codeblock` and `[data-user-message-bubble]`); Settings uses a `3.5px` backdrop blur.
- **Edge-to-edge on Windows, macOS, and Linux**: full-viewport `[data-slot=sidebar-wrapper]::before` (`inset: -8px`) and `::after` veil layers extend cleanly across `--desktop-window-right-resize-inset` (`6px` on Windows Electron) without leaving an un-blurred seam along the right edge or top-right header.

## Included Themes

| # | Theme ID | Display Name | Source Piece & Look | Canvas / Accent | 4K Loop (`3840x2160`) | WebP Size | Description |
|---|---|---|---|---|---|---|---|
| 1 | `switchback-dusk-drive` | Switchback Dusk Drive | `switchback-dusk-drive` (`dots`, 192x108) | `#0e0c1a` / `#e68344` | 30.00s @ 10 fps (300 frames) | 9.95 MB | Mountain switchback at dusk with headlights and emerging stars. |
| 2 | `summit-cloud-sea` | Summit Above Clouds | `summit-cloud-sea` (`dots`, 192x108) | `#121326` / `#e38674` | 24.05s @ 6 fps (142 encoded frames) | 11.48 MB | Snow-capped peak above drifting sunrise clouds with roped climbers. |
| 3 | `train-at-dusk` | Train at Dusk | `train-at-dusk` (`dots`, 104x36) | `#0f0d1b` / `#e0a846` | 23.38s @ 8 fps (187 frames) | 11.07 MB | Lit passenger train crossing a stone viaduct over a twilight river valley. |
| 4 | `meteor-shower` | Meteor Shower Lake | `meteor-shower` (`dots`, 104x36) | `#060818` / `#6c96f0` | 8.04s @ 15 fps (120 frames) | 3.92 MB | Meteors streaking across a Milky Way sky reflected in a mountain lake. |
| 5 | `earth-rotating` | Rotating Earth | `earth-rotating` (`dots`, 96x40) | `#050915` / `#4c9af0` | 17.93s @ 6 fps (108 frames) | 11.79 MB | Tilted Earth turning from sunlit continents into city-lit night. |
| 6 | `ring-shadow-closeup` | Saturn Ring Shadow | `ring-shadow-closeup` (`dots`, 104x38) | `#09080e` / `#cfa968` | 16.00s @ 8 fps (128 frames) | 10.57 MB | Saturn's shadow gliding across golden rings and clouds. |
| 7 | `black-hole` | Black Hole | `black-hole` (`original`, 100x38) | `#06050c` / `#eb7e20` | 7.04s @ 15 fps (105 frames) | 11.80 MB | Relativistic accretion disk swirling with a gravity-lensed halo. |
| 8 | `comet` | Comet Crossing | `comet` (`original`, 100x36) | `#060a1b` / `#58b0f0` | 15.94s @ 12 fps (192 frames) | 14.65 MB | Bright comet crossing a starry sky above pine silhouettes. |

## Screenshots

Drop PNG screenshots into the [`screenshots/`](screenshots) directory using the exact filenames below and uncomment the image tags to enable previews:

- `screenshots/hero.png` - Hero overview image shown at the top of this README

| Theme | Expected File | Preview Slot |
|---|---|---|
| **Switchback Dusk Drive** | `screenshots/switchback-dusk-drive.png` | <!-- ![Switchback Dusk Drive](screenshots/switchback-dusk-drive.png) --> *Pending screenshot* |
| **Summit Above Clouds** | `screenshots/summit-cloud-sea.png` | <!-- ![Summit Above Clouds](screenshots/summit-cloud-sea.png) --> *Pending screenshot* |
| **Train at Dusk** | `screenshots/train-at-dusk.png` | <!-- ![Train at Dusk](screenshots/train-at-dusk.png) --> *Pending screenshot* |
| **Meteor Shower Lake** | `screenshots/meteor-shower.png` | <!-- ![Meteor Shower Lake](screenshots/meteor-shower.png) --> *Pending screenshot* |
| **Rotating Earth** | `screenshots/earth-rotating.png` | <!-- ![Rotating Earth](screenshots/earth-rotating.png) --> *Pending screenshot* |
| **Saturn Ring Shadow** | `screenshots/ring-shadow-closeup.png` | <!-- ![Saturn Ring Shadow](screenshots/ring-shadow-closeup.png) --> *Pending screenshot* |
| **Black Hole** | `screenshots/black-hole.png` | <!-- ![Black Hole](screenshots/black-hole.png) --> *Pending screenshot* |
| **Comet Crossing** | `screenshots/comet.png` | <!-- ![Comet Crossing](screenshots/comet.png) --> *Pending screenshot* |

## Installation

> **Note**: Custom T3 Code themes apply to the **Desktop** and **Web** apps (mobile is not styled by themes). Each theme requires **both** `<theme-id>.json` and `<theme-id>.webp` in the same T3 Code themes folder.

### Option 1: Clone & Install All 8 Themes (Recommended)

Requires only Git and Node.js (the installer uses Node built-ins only; no `npm install` needed):

```bash
git clone https://github.com/azixxxxx/azi-t3-themes.git
cd azi-t3-themes
node scripts/install-t3.mjs
```

This copies all `.json` and `.webp` files from [`themes/`](themes) into your T3 Code themes directory (`~/.t3/userdata/themes` on macOS/Linux, `%USERPROFILE%\.t3\userdata\themes` on Windows).

### Option 2: Download a Single Theme Without Cloning

Replace `switchback-dusk-drive` with any Theme ID from the table above.

**macOS / Linux (`curl`):**

```bash
THEME_ID="switchback-dusk-drive"
mkdir -p ~/.t3/userdata/themes
curl -fsSL "https://raw.githubusercontent.com/azixxxxx/azi-t3-themes/main/themes/${THEME_ID}.json" -o ~/.t3/userdata/themes/${THEME_ID}.json
curl -fsSL "https://raw.githubusercontent.com/azixxxxx/azi-t3-themes/main/themes/${THEME_ID}.webp" -o ~/.t3/userdata/themes/${THEME_ID}.webp
```

**Windows PowerShell:**

```powershell
$themeId = "switchback-dusk-drive"
$dest = Join-Path $env:USERPROFILE ".t3\userdata\themes"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Invoke-WebRequest "https://raw.githubusercontent.com/azixxxxx/azi-t3-themes/main/themes/$themeId.json" -OutFile (Join-Path $dest "$themeId.json")
Invoke-WebRequest "https://raw.githubusercontent.com/azixxxxx/azi-t3-themes/main/themes/$themeId.webp" -OutFile (Join-Path $dest "$themeId.webp")
```

### Option 3: Manual Copy

Download the `.json` and `.webp` files you want from [`themes/`](themes) and place both files (with matching base names) into:

- **macOS / Linux**: `~/.t3/userdata/themes/`
- **Windows**: `%USERPROFILE%\.t3\userdata\themes\`

### Activating a Theme

1. **In T3 Code UI**: open **Settings -> Appearance -> Themes** and select any installed theme.
2. **Or via T3 Code CLI**:
   - **macOS / Linux**:
     ```bash
     t3 theme set switchback-dusk-drive
     t3 theme show
     ```
   - **Windows**:
     ```powershell
     t3.cmd theme set switchback-dusk-drive
     t3.cmd theme show
     ```

> **Tip**: If you overwrite the `.webp` of an already-active theme, switch briefly to another theme (such as `black-hole`) and back to `switchback-dusk-drive` (or restart T3 Code) so Electron reloads the updated WebP from disk instead of keeping the old image cached in memory.

### Uninstalling / Reverting

Switch back to the stock `t3-code` theme (**Settings -> Appearance -> Themes -> T3 Code** or `t3 theme set t3-code`) and delete the corresponding `.json` and `.webp` files from your themes directory.

## How It Works & Customization

T3 Code executes inside Chromium/Electron and disallows external `<script>` injection inside custom themes. Each scene from `ascii-magic-art` is therefore rendered offline onto a `3840x2160` `@napi-rs/canvas` surface (`scripts/build-themes.mjs`) and packed into an infinite-looping VP8L Animated WebP exposed via `var(--theme-background-image)`.

- [`src/themes.config.mjs`](src/themes.config.mjs) defines the render parameters (`width`, `height`, `fps`, `frameCount`, `webpMode`, `nearLossless`), generates the 61 `oklch(...)` color roles (`buildFableColors`), and configures per-theme blur and scrim opacities (`chatBlurPx`, `chatVeilEdge`, `chatVeilCenterOverlay`, `settingsVeil`, `headerVeil`, `panelVeil`).
- [`src/theme-css.mjs`](src/theme-css.mjs) builds the scoped `.dark` stylesheet using T3 Code's documented `data-slot` / `data-workspace-area` selectors and native `--glass-*` tokens.
- [`scripts/build-themes.mjs`](scripts/build-themes.mjs) renders frames with `ascii-magic-art/runtime/canvas.js`, encodes Animated WebPs with `img2webp` (applying automatic near-lossless / mixed size fallbacks if needed to stay below 16 MB), verifies canvas size and loop integrity with `webpmux`, and outputs `<id>.webp` + `<id>.json` into `themes/`.

### Rebuilding & Customizing Locally

Full WebP rebuilding requires **Node.js (>= 18)** and `img2webp` + `webpmux` (from Homebrew `webp` on macOS: `brew install webp`). Editing colors or CSS only needs Node.js.

```bash
# Install devDependencies (@napi-rs/canvas, ascii-magic-art)
npm install

# Regenerate only .json files (colors + CSS) while keeping existing 4K WebPs intact
npm run build:json
node scripts/install-t3.mjs

# Rebuild a single theme's 4K WebP + JSON (useful after tuning width/height/fps in src/themes.config.mjs)
node scripts/build-themes.mjs --only=switchback-dusk-drive

# Full rebuild of all 8 4K Animated WebPs + JSONs + install
npm run build
node scripts/install-t3.mjs

# Fast single-frame 4K PNG smoke test of 4 representative themes into .tmp/samples/
npm run build:sample
```

## Repository Structure

```text
azi-t3-themes/
├── assets/
│   └── icon.svg              # Repository badge icon
├── screenshots/              # Prepared folder for hero.png and <theme-id>.png previews
├── scripts/
│   ├── build-themes.mjs      # Offline 4K canvas renderer + img2webp/webpmux pipeline
│   └── install-t3.mjs        # Zero-dependency installer into ~/.t3/userdata/themes
├── src/
│   ├── theme-css.mjs         # Fable-inspired T3 Code CSS + full-viewport blur/veil builder
│   └── themes.config.mjs     # 8 theme presets, 61-role OKLCH generator, render configs
├── themes/
│   ├── <theme-id>.json       # Ready-to-use T3 Code theme definitions (8 files)
│   └── <theme-id>.webp       # Pre-built 4K (3840x2160) Animated WebP loops (8 files)
├── LICENSE                   # MIT License
├── package.json
└── README.md
```

## License & Attribution

- This repository is released under the [MIT License](LICENSE).
- Animated ASCII scenes and rendering runtime come from [`ascii-magic-art`](https://www.ascii-magic.com/ascii) (Copyright (c) 2026 ASCII Magic, MIT License).
- UI chrome hierarchy and OKLCH palette structure are adapted from the Fable dark theme for T3 Code.

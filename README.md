# Vibra Music Web

The official Vibra Music web player and companion browser extension.

| Package | What it is |
|---|---|
| `app/` | The site: Vite 8, React 19, TypeScript, React Router 8, TanStack Query, Zustand, Tailwind CSS v4 |
| `extension/` | Manifest V3 extension for Chromium and Firefox, built with WXT |
| `shared/` | The page ↔ extension bridge contract and client, used by both |
| `docs/` | Architectural specifications, YouTube playback, Spotify/Discord integrations, lyrics, and automix documentation |
| `fixtures/` | Real captured responses for parser tests |
| `scripts/` | Fixture capture scripts |

## Setup

Requires Node 22 or newer and pnpm:

```bash
pnpm install
```

## Run the Web App

```bash
pnpm dev
```

Serves at `http://localhost:5173`.

## Run the Web Extension

Build both Chromium and Firefox extension targets:

```bash
pnpm build
```

Or for development with hot reload:

```bash
pnpm dev:ext
```

- **Chrome, Edge, Brave:** Open `chrome://extensions` → Enable **Developer mode** → Click **Load unpacked** → Select `extension/.output/chrome-mv3`. The extension ID is pinned by `extension/dev-key/` (`pkddffeebcmhhanjcigilehaeonkkfih`), so the web app recognizes it immediately.
- **Firefox:** Open `about:debugging#/runtime/this-firefox` → Click **Load Temporary Add-on** → Select `extension/.output/firefox-mv3/manifest.json`.

## Package Extension for Download

To bundle the browser extension for direct user downloads from the site's Extension page:

```bash
pnpm build:site
```

This builds both targets, outputs the unpacked extensions into `extension/.output/`, and writes:
- `app/public/downloads/vibramusic-extension-chrome (<version>).zip`
- `app/public/downloads/vibramusic-extension-firefox (<version>).zip`
- `app/public/downloads/extension.json` (version metadata polled by the site)

Then builds the web app into `app/dist/`.

## Configuration

| Variable | Where | Default | Description |
|---|---|---|---|
| `VIBRA_SITE_ORIGINS` | extension build | `https://app.vibramusic.store,https://vibramusic.store,https://web.vibramusic.store,http://localhost:5173` | Comma-separated origins the extension serves |
| `VIBRA_STORE_BUILD=1` | extension build | `0` | Excludes dev key for Chrome Web Store upload |
| `VITE_EXTENSION_ID_CHROMIUM` | app (`.env.local`) | Pinned dev key ID | Extension ID for store builds |
| `VITE_ANDROID_APP_URL` | app (`.env.local`) | GitHub releases URL | Link to official Android APK release |
| `VITE_PARTY_SERVER_URL` | app (`.env.local`) | `https://party.vibramusic.store` | Listen Together WebSocket party server |

## Verification & Checks

```bash
pnpm typecheck
pnpm test
pnpm build:site
```

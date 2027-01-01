# Huli Ka Balbon - Guess the Imposter Game

An offline-ready, pass-and-play **Guess the Imposter** party game (Pinoy version) built as a lightweight static Progressive Web App (PWA).

## Features

- **Pass-and-play game loop:** Setup → Pass Phone Gate → Swipe/Tap to Reveal → Discussion Timer → Slot Machine Impostor Reveal.
- **Curated word bank:** Filipino & Global categories with **Easy / Medium / Hard** difficulty filters, used-word tracking, and word meanings.
- **On-device bobblehead avatars:** Photo cutout powered by MediaPipe Image Segmenter (`@mediapipe/tasks-vision`), cached for offline use.
- **Player management:** Add, rename, and remove players; recent players, drag/reorder, table (circle) view, mid-game removal (with impostor reassignment if the impostor quits before everyone peeks), and comma-separated import/export.
- **More games shelf:** Launch UNNO · Color Clash and other Alekzz games; linked games open in a new browser tab.
- **First-time help:** An onboarding tutorial and a link to a short how-to-play video.
- **Audio & effects:** Web Audio API spy music, SFX, alarm, click feedback for buttons and controls, SpeechSynthesis voiceovers, fireworks canvas, and light/dark theme toggle.
- **Offline & PWA ready:** Service Worker (`sw.js`), Web App Manifest (`manifest.json`), "Add to home screen" prompt, `localStorage` persistence & round recovery, in-app update notices (`changelog.json`), About the creator modal, and Report/Suggest button.

## Optional Configuration

In [`index.html`](index.html), fill in these empty constants whenever you're ready:

- `REPORT_EMAIL` — Email address for the **Report / Suggest** button (falls back to share/clipboard when empty).
- `CREATOR_LINK` — Optional Facebook or portfolio URL shown inside **About the creator**.

To publish more games in the **More games** shelf, add entries to `GAME_LIBRARY` with a `title`, `description`, and `url`. An optional `image` can point to the game's cover art. Use an `http://` or `https://` URL; each game opens in a new browser tab.

## Local Preview

Because Service Workers require `http://` or `https://` (not `file://`), serve the folder with any static server:

```bash
npx serve .
```

or with Python:

```bash
python -m http.server 8000
```

## Releasing Future Updates

1. Update `VERSION` in **both** [`index.html`](index.html) and [`sw.js`](sw.js) (must match, e.g., `2.2.0`).
2. Add a new entry at the top of [`changelog.json`](changelog.json) with `"version"`, `"date"`, and `"changes"`.
3. Commit and push to GitHub — Vercel deploys automatically, and returning users get the in-app **A new update is ready** prompt.

## Vercel Deployment Settings

- **Framework Preset:** `Other`
- **Build Command:** *(leave empty / none)*
- **Output Directory:** *(leave empty / `./`)*
- **Root Directory:** `./`
- **Environment Variables:** None required

Cache headers for `sw.js`, `changelog.json`, and `manifest.json` are preconfigured in [`vercel.json`](vercel.json).

# Starlo — Showcase Website

Interactive 3D parallax showcase website for **Starlo** ([desktop app](https://github.com/prateekraawat1/starlo-app)) — a translucent, click-through Spotify synced lyrics overlay for Windows and macOS.

## Features

- **3D Star-Travel & Layered Parallax:** Scroll-driven Z-space flight across 7 glowing star anchors with radial warp streaks, rotating glass shards, Milky Way backdrop, and pointer-reactive depth tilt.
- **5 Interactive Lyric Engines:** `Constellation Stars`, `Kinetic Stack`, `Album Art Float`, `Karaoke Flow`, and `Minimal Subtitles`.
- **4 Beat Visualizers & 6 Theme Presets:** Live preview for `Border Equalizer`, `Center Pulse Rings`, `Center Horizon Wave`, and `Radial Beat Orbit` across all 6 colorways from the desktop app.
- **Accessible & Hardened:** `prefers-reduced-motion` support, offscreen canvas pause, keyboard star navigation (`ArrowUp`/`ArrowDown`), and strict security headers in `next.config.ts`.

## Local Development

```bash
npm install
npm run dev
```

## CI/CD & Verification

- **CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)):** Runs `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm audit --audit-level=high`, and `npm run build` on pushes and pull requests.
- **Deploy ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):** Runs pre-deploy checks and deploys prebuilt artifacts to Vercel on pushes to `main` when `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` repository secrets are set.

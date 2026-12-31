# DUMP — Architecture

## Keep It Minimal
No backend, no login, no bloated frameworks. Build a fast, static, offline-first web app that runs as a mobile PWA today and wraps cleanly into a Capacitor Android APK later.

## Stack (Proposed for Approval)
- **React + TypeScript + Vite:** Minimal, clean static output (`dist/`) compatible with both PWA and Capacitor WebView.
- **Tailwind CSS:** Full surgical control over bespoke typography, hairline grids, and dark/light tokens—zero pre-styled SaaS component kits.
- **IndexedDB (local browser database):** Stores both JSON records (thoughts, closed loops) **and binary video blobs** for the Soul Threshold offline with zero server cost.
- **PWA (`vite-plugin-pwa`):** Home-screen install + offline caching.

## Folder Structure (v1 Slice)
```text
src/
  app/          # App state machine (Threshold -> Room), theme toggle
  views/        # ThresholdView (Soul), RoomView (Mind + Randomizer), ArchiveDrawer
  components/   # Editorial typography, hairline rules, Dump input, Media manager
  data/         # Types + single IndexedDB repository (thoughts + threshold media)
  lib/          # Randomizer picker, JSON backup, Capacitor-safe platform helpers
  styles/       # Late Night Broadsheet CSS tokens, fonts, subtle grain
```

## v1 Data Model
- **`ThresholdMedia` (Soul):** `id`, `title?`, `kind`: `'file' | 'url'`, `blob?` (stored in IndexedDB for instant offline autoplay), `url?`, `createdAt`.
- **`ThoughtLoop` (Mind):** `id`, `text`, `status`: `'open' | 'closed'`, `closingNote?`, `drawnCount`, `createdAt`, `closedAt?`.

*(Discover, Body, Learning, and AI Memory models will only be added when those layers are built—no premature schemas.)*

## Technical Note on Soul Threshold Videos
To keep v1 offline, instant, and free of Google OAuth login friction:
- **Seed clips from Google Drive:** Clips you place in the `DUMP App/` Drive folder are pulled in, lightly optimized for mobile playback, and bundled into the app as your starter Soul reel library.
- **Add more anytime on phone:** Additional `.mp4`/`.webm` clips uploaded in-app are stored locally in IndexedDB for full-bleed, offline, zero-chrome playback.
- **Quiet fallback:** If no clips are loaded yet, a calm typographic threshold screen appears instead.

## Capacitor & Mobile Readiness
- Relative/base-safe build paths for Android WebView.
- `viewport-fit=cover` + `env(safe-area-inset-*)` padding.
- Storage and device helpers isolated in `src/data/` and `src/lib/` so Capacitor plugins drop in cleanly later.

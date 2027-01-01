---
trigger: glob
globs: "vite.config.*, next.config.*, capacitor.config.*, package.json, index.html, manifest.json, manifest.webmanifest, **/*manifest*, **/*sw*, **/*service-worker*, **/router/**, **/routes/**, **/data/**, **/storage/**, **/db/**, **/store/**, **/lib/storage*"
description: "Enforces mobile-first PWA ergonomics, offline-first local storage, and Capacitor Android APK readiness on config, routing, storage, manifest, service worker, and build files."
---

# PWA & Mobile Readiness Rules

Consult `docs/ARCHITECTURE.md` before changing build settings, routing strategy, persistence schemas, or platform boundaries.

## Mobile-First Touch & Viewport Ergonomics
- **Thumb-Friendly Touch Targets:** Ensure interactive controls have at least a `44px × 44px` hit target with comfortable spacing to prevent mis-taps, and place primary actions within natural thumb reach.
- **Safe-Area Insets:** Configure `viewport-fit=cover` and respect `env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`, `env(safe-area-inset-left)`, and `env(safe-area-inset-right)` on fixed headers, bottom navigation, and full-bleed layouts.
- **Touch-First Interactions:** Never hide essential actions behind hover states.

## Offline-First Local Storage
- **Local-First Source of Truth:** Persist user data locally (e.g., IndexedDB or localStorage behind a dedicated storage adapter) so all core Soul -> Mind -> Body flows work seamlessly offline.
- **Clean Persistence Abstraction:** Isolate read/write operations behind a thin storage module so storage engines can evolve or bridge to Capacitor native storage later without touching UI code.
- **Resilient PWA Shell:** Keep the web app manifest valid (`display: "standalone"`, dark ink theme/background colors, complete icons) and ensure service worker caching is predictable and safe against stale-shell issues.

## Capacitor Android APK Compatibility
- **Static & Relative-Safe Builds:** Keep the app buildable as a self-contained static web bundle with relative/base-safe asset paths compatible with Capacitor's WebView.
- **Capacitor-Safe Web APIs:** Avoid server-only runtime dependencies, browser popup flows, or fragile routing assumptions that fail inside an Android WebView.
- **Isolated Platform Hooks:** Wrap device capabilities (haptics, notifications, share, filesystem, status bar) behind small utility adapters so Capacitor plugins can be added cleanly later.

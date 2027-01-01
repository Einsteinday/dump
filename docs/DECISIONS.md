# DUMP — Decisions Log

### DEC-001 — Mobile-First PWA First, Capacitor Android APK Later
- **Date:** 2026-12-31
- **Decision:** Build as an offline-first mobile PWA now; wrap with Capacitor for Android later.
- **Why:** Fastest loop for daily real-world testing without app-store overhead, with zero rewrite needed for Android later.

### DEC-002 — Prove the Room & Randomizer Loop Before Layering Other Modules
- **Date:** 2026-12-31
- **Decision:** Scope v1 strictly to **Soul Threshold** + **The Room** + **Capture & Randomizer Loop**. Defer Discover ("Tonight's 3"), Body check-in, Learning threads, and AI Memory until this core slice feels genuinely magnetic.
- **Why:** Avoids building a wide, shallow app. If the room's atmosphere and single-thought randomizer don't feel right, extra features won't save it.

### DEC-003 — Defer AI Layer & Editable Memory to v2
- **Date:** 2026-12-31
- **Decision:** Do not build an AI companion or `Memory` screen in v1.
- **Why:** Wait for real personal usage data first; premature AI adds complexity and generic UI risk.

### DEC-004 — Local IndexedDB Storage (Including Threshold Video Blobs)
- **Date:** 2026-12-31
- **Decision:** Keep v1 100% local on-device via IndexedDB (no login or backend), supporting locally uploaded `.mp4`/`.webm` clips for the Soul Threshold alongside JSON export/import for thoughts.
- **Why:** Instagram/TikTok block clean chromeless autoplay embeds in browsers. Local clips in IndexedDB play full-bleed, offline, and without platform UI clutter—preserving the Zen/broadsheet atmosphere.

### DEC-005 — Stack: React + TypeScript + Vite + Tailwind CSS
- **Date:** 2026-12-31
- **Status:** Approved
- **Decision:** Use React + TypeScript + Vite + Tailwind CSS + `vite-plugin-pwa`.
- **Why:** Smallest clean static-web setup with full typographic and spatial control and direct compatibility with Capacitor.

### DEC-006 — Phone-First UX, Anytime Dump, & Drive-Seeded Threshold Clips
- **Date:** 2026-12-31
- **Decision:** Design mockups and UI primarily for **9:16 mobile screens**; allow **quick dumping anytime during the day** without being blocked by the Soul Threshold; seed v1 Soul videos by pulling clips from the user's `DUMP App/` Drive folder into the app (plus local phone uploads in IndexedDB) rather than building live Google Drive OAuth sync in v1.
- **Why:** Matches real usage (phone-first, daytime sparks -> evening exploration) while keeping v1 login-free, fast, and offline-capable.

### DEC-007 — Cinematic Digital Sanctuary Identity & Vertical Descent Navigation
- **Date:** 2027-01-01
- **Decision:** Pivot visual identity away from literal newspaper/broadsheet or circular dial widgets toward a **cinematic digital sanctuary** (benchmarked on `Ref 1` in Drive: monumental architecture, vast horizons, solitary human figure, moody natural twilight/amber lighting, zero purple AI gradients, zero cards/progress rings/top-right badges). Keep Home ultra-pure (`DUMP` top-left + bottom capture bar) and use a single **vertical descent** gesture (`Home → Soul → Mind → Body`) instead of a direct aspect selector.
- **Why:** Entering DUMP should feel like stepping into another world, and a single vertical descent eliminates even the choice of picking Soul/Mind/Body directly.


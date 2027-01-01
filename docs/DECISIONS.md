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

### DEC-008 — Reserve v1.1 Slots in Vertical-Descent Blueprint While Shipping Pure v1 First
- **Date:** 2027-01-01
- **Decision:** Reserve clean architectural slots in the `Home → Soul → Mind → Body` blueprint for upcoming v1.1 layers—`Read` (*Tonight's 3*) and `Threads` (calm ongoing craft/exam prep, zero overdue guilt) inside Mind, plus **Daily Anchors** (2–4 simple daily physical habits, no streaks) and **Nightly Reflection** (*"What stayed with you tonight?"*) inside Body—while building and shipping the lean v1 app first (`DEC-002`) with zero extra npm dependencies.
- **Why:** Prevents v1.1 features from feeling bolted on later while protecting the Sanctuary vibe and proving the core Capture + Randomizer loop first.

### DEC-009 — GitHub Pages Mobile PWA Hosting, Ref 1 Home Greeting, & Rotating Sanctuary Worlds
- **Date:** 2027-01-01
- **Decision:** Make `Einsteinday/dump` public and auto-deploy the PWA to GitHub Pages (`https://einsteinday.github.io/dump/`) on merges to `main`; keep Dark Sanctuary (`#0C0D10`) as the primary palette; bring Ref 1's luminous top-left vertical monolith + `DUMP` and time-aware greeting (`"Good evening, Robin"` + `"What's on your mind tonight?"`) onto Home; and rotate across 4 curated offline-cached Sanctuary worlds on each app open.
- **Why:** Enables instant HTTPS mobile PWA installation and real evening testing on phone while delivering the *"same mind, different universe"* arrival feeling.




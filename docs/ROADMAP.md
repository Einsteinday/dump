# DUMP — Roadmap

Ship one small, testable step at a time. Prove the **atmosphere** and the **Capture + Randomizer loop** before adding anything else.

---

## v1 — Prove the Room & the Loop
- [x] **1. Scaffold Lean PWA:** Initialize React + TypeScript + Vite + Tailwind CSS with `viewport-fit=cover`, safe-area CSS, and base PWA manifest.
- [x] **2. Define Aspect Layouts & Sanctuary Foundations:** Finalize what lives inside each vertical-descent screen (`Home → Soul → Mind → Body`) under the *Cinematic Digital Sanctuary* visual direction (`Ref 1` benchmark, `DEC-007`), then rebuild the Home screen and base tokens to match.
- [x] **3. Build Local IndexedDB Store:** Persist `ThoughtLoop` items and `ThresholdMedia` clips offline on-device, plus lightweight seed state for first launch.
- [x] **4. Build Soul Threshold (Entry Screen):** Full-bleed atmospheric entry playing a random saved video clip (with graceful typographic fallback), quiet "Enter" transition into the Room, and minimal clip uploader/manager.
- [x] **5. Build The Room + Capture + Randomizer:** The core *Late Night Broadsheet* space—fast **Dump** capture, **Draw One** randomizer spotlight, **Close Loop** (with optional closing note), **Draw Another**, and a quiet archive drawer.
- [ ] **6. UI/UX Polish, Screen Population & Audit:**
  - **Architecture check:** Explore merging **Soul** into the **Home** screen (tightening the descent to 3 chambers: `Soul/Home → Mind → Body`).
  - Make Home background truly full-bleed edge-to-edge (no heavy bottom scrim cutoffs) and test a more vibrant lighting pass of the original Overlook artwork.
  - Upgrade `Drop a thought...` capture bar to a glossy translucent surface matching `Ref 1`, plus 1–2 quiet invitations (e.g., resurfaced spark) so Home feels inviting without dashboard clutter.
  - Give drawn thoughts in **Mind** an inline thinking/notes area so ideas can evolve over days, and unify atmospheric depth across all chambers so none feel empty.
  - Resolve open design question: guilt-free daily continuity/rhythm bar vs. strict zero-streak principle (`PHILOSOPHY.md`).
  - Run `.agent/workflows/ui-review.md` on mobile dimensions (`https://einsteinday.github.io/dump/`).

---

## Next Layers (Only After v1 Feels Right in Real Evening Use)
- [ ] **Body Exit Check-in:** Lightweight end-of-evening physical continuity note (no streaks).
- [ ] **Discover ("Tonight's 3"):** Finite 3-read edition—no infinite scroll.
- [ ] **Recurring / Learning Threads:** Optional ongoing craft/study spaces.
- [ ] **Capacitor Android Wrap:** Package the verified PWA into an Android APK.

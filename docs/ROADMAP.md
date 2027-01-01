# DUMP — Roadmap

Ship one small, testable step at a time. Prove the **atmosphere** and the **Capture + Randomizer loop** before adding anything else.

---

## v1 — Prove the Room & the Loop
- [x] **1. Scaffold Lean PWA:** Initialize React + TypeScript + Vite + Tailwind CSS with `viewport-fit=cover`, safe-area CSS, and base PWA manifest.
- [ ] **2. Define Aspect Layouts & Sanctuary Foundations:** Finalize what lives inside each vertical-descent screen (`Home → Soul → Mind → Body`) under the *Cinematic Digital Sanctuary* visual direction (`Ref 1` benchmark, `DEC-007`), then rebuild the Home screen and base tokens to match.
- [ ] **3. Build Local IndexedDB Store:** Persist `ThoughtLoop` items and `ThresholdMedia` clips offline on-device, plus lightweight seed state for first launch.
- [ ] **4. Build Soul Threshold (Entry Screen):** Full-bleed atmospheric entry playing a random saved video clip (with graceful typographic fallback), quiet "Enter" transition into the Room, and minimal clip uploader/manager.
- [ ] **5. Build The Room + Capture + Randomizer:** The core *Late Night Broadsheet* space—fast **Dump** capture, **Draw One** randomizer spotlight, **Close Loop** (with optional closing note), **Draw Another**, and a quiet archive drawer.
- [ ] **6. Backup, Offline Check & UI Audit:** Add JSON backup export/import, verify offline PWA behavior on mobile dimensions, and run `.agent/workflows/ui-review.md` to refine space, typography, and motion.

---

## Next Layers (Only After v1 Feels Right in Real Evening Use)
- [ ] **Body Exit Check-in:** Lightweight end-of-evening physical continuity note (no streaks).
- [ ] **Discover ("Tonight's 3"):** Finite 3-read edition—no infinite scroll.
- [ ] **Recurring / Learning Threads:** Optional ongoing craft/study spaces.
- [ ] **Capacitor Android Wrap:** Package the verified PWA into an Android APK.

# DUMP — Project Brain

## Overview
**DUMP** is a personal **"Soul -> Mind -> Body"** app with a loop-closing companion, crafted as a **Cinematic Digital Sanctuary**—vast, atmospheric, introspective worlds with minimal UI and a single vertical descent (`Home → Soul → Mind → Body`).

## Platform Strategy
- **Phase 1 (Now):** Mobile-first Progressive Web App (PWA) designed for calm, offline-capable daily use on phones.
- **Phase 2 (Later):** Structured cleanly from day one for packaging as a **Capacitor Android APK** without rewriting core app logic.

## Hard Guardrails
1. **Small, testable changes:** Keep every edit focused, incremental, and easy to verify.
2. **Ask before adding libraries:** Do not install new dependencies or packages without explicit user approval first.
3. **Strict v1 scope:** Never design or build features outside `docs/FEATURES.md` v1.
4. **Log major choices:** Record significant technical, architectural, or product decisions in `docs/DECISIONS.md`.
5. **Keep the roadmap current:** Update `docs/ROADMAP.md` whenever a task is completed.
6. **End-of-chat handoff (`"Wrap up"`):** Because chats do not share memory, follow `.agent/workflows/wrap-up.md` whenever the user says `"Wrap up"`—log decisions, update docs, upload generated mockups/videos to `DUMP App/` on Drive under revision folders (plus lightweight approved mockups in `docs/mockups/`), and commit & push to GitHub.
7. **Concise communication:** Keep replies short, informative, and direct. Explain in detail only when needed (unfamiliar coding concepts, important tradeoffs, or when you think something is wrong).

## Documentation File Map
Load files **on demand**—do not read all of `docs/` unless the task genuinely requires them.

- `docs/PRODUCT.md` — Read when clarifying product vision, target user, core loop, or positioning.
- `docs/PHILOSOPHY.md` — Read when writing UI copy, shaping companion tone/voice, or designing emotional and behavioral flows.
- `docs/DESIGN_SYSTEM.md` — Read before creating or styling UI components, typography, palette, texture, spacing, or motion.
- `docs/ARCHITECTURE.md` — Read before changing data models, local storage, folder structure, routing, PWA setup, or Capacitor boundaries.
- `docs/FEATURES.md` — Read to verify v1 feature scope, acceptance criteria, and out-of-scope boundaries.
- `docs/ROADMAP.md` — Read to pick the next unchecked task and check items off upon completion.
- `docs/DECISIONS.md` — Read before revisiting past tradeoffs and append to whenever a major technical or product decision is made.
- `docs/LESSONS.md` — Read when troubleshooting or wrapping up; append 1–2 line gotchas only when something non-obvious is learned.

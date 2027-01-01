# DUMP — Design System ("Cinematic Digital Sanctuary")

## Spatial & Visual Philosophy
DUMP is **not** a newspaper, magazine, journal, or productivity dashboard. It is a **cinematic digital sanctuary**—opening it should feel like **entering another world**, not opening an app.

- **The world is the experience:** Full-bleed, monumental environments featuring vast scale, colossal architecture, distant horizons, moody natural lighting, and occasional solitary human silhouettes that evoke **curiosity, solitude, wonder, and quiet melancholy**.
- **Environment first, UI second:** Background imagery is not decorative wallpaper—it establishes the emotional tone. Interface elements are minimal, discreet, and integrated into the shadow and negative space so they coexist with the world rather than covering it.
- **No decision fatigue in navigation:** On Home (The Overlook), there is no tab bar or menu grid—just the world, instant thought capture, and a single **vertical descent** into the evening sequence (**Home → Soul → Mind → Body**).
- **Craft borrowed, never copied:** Apple, Things 3, Bear, Opal, Flighty, Arc, Teenage Engineering, Braun, Kinfolk, and Muji inform usability, restraint, and interaction polish—never the overall visual identity.

---

## Palette (Natural Cinematic Restraint)
Colors complement the atmospheric world rather than competing with it. **Zero purple/blue AI gradients.**

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-void` | `#0C0D10` | Deep twilight slate fallback / mist floor |
| `--surface-glass` | `rgba(18, 19, 23, 0.48)` | Smoked translucent glass for integrated controls |
| `--border-hairline` | `rgba(234, 229, 220, 0.14)` | Whisper-thin glass/structural edge |
| `--ink-primary` | `#EAE5DC` | Crisp warm bone-white typography |
| `--ink-secondary` | `rgba(234, 229, 220, 0.62)` | Muted atmospheric metadata & captions |
| `--ink-muted` | `rgba(234, 229, 220, 0.36)` | Subtle placeholders & descent cues |
| `--accent-amber` | `#C88A56` | Muted horizon amber / natural dusk light |

---

## Typography
- **Primary UI & Expressive Display:** Refined, highly legible sans/serif pairing (`Inter` for crisp UI/wordmark, `Newsreader` or `Cormorant` selectively for introspective prompts and drawn thoughts).
- **Metadata / Waypoints:** `JetBrains Mono` (`11px`, wide tracking, uppercase) used sparingly for quiet structural cues.
- **Legibility over imagery:** Place text inside natural foreground shadow/mist zones with subtle atmospheric scrims—never opaque solid boxes.

---

## Composition & Motion
- **Unobstructed horizon:** On Home, let the monumental environment own the vast majority of the viewport. Only `DUMP` (top-left), the bottom capture bar, and a whisper-quiet descent cue sit on screen.
- **Fluid, intentional transitions:** Slow, cinematic vertical transitions (`420ms–650ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) as you descend from Home → Soul → Mind → Body. Respect `prefers-reduced-motion`.
- **Mobile ergonomics:** Minimum `44px × 44px` touch targets, natural thumb-zone capture bar, and full `env(safe-area-inset-*)` support.

---

## Vertical Descent Layout Blueprint (`Home → Soul → Mind → Body`)
One continuous `100dvh` vertical shaft navigated by slow vertical swipe/scroll or tapping the quiet bottom cue—no tab bars, no decision fatigue.

| Chamber | Atmospheric Role | v1 Contents | Reserved v1.1 Slots |
| :--- | :--- | :--- | :--- |
| **0 · Home (The Overlook)** | Vast twilight horizon, open sky, arrival | `D U M P` top-left, smoked-glass `Drop a thought...` capture bar in lower mist, `DESCEND ⌄` cue | — |
| **1 · Soul (The Threshold)** | Kinetic stillness, state-shift out of work mode | Full-bleed 9:16 ambient video (zero player chrome) + typographic fallback, discreet `Clips` sheet, `MIND ⌄` bypass | Soul Shelf / reflections |
| **2 · Mind (The Room)** | Quiet obsidian interior, maximum typographic clarity | Single-thought **Draw** randomizer spotlight (`Close loop` + optional 1-line note, `Draw another`), quiet **Shelf** archive drawer | Whisper mode switch inside Mind: `Draw` · `Read` (*Tonight's 3*) · `Threads` (ongoing craft/exam prep, zero overdue guilt) |
| **3 · Body (The Exit)** | Dim warm horizon floor, grounding & closure | Quiet closing vista (*"Step away from the screen."*) + `RETURN ↑` cue | **Daily Anchors** (2–4 simple daily physical habits, no streaks) + **Nightly Reflection** (*"What stayed with you tonight?"*) |

---

## Hard Don'ts
- No SaaS dashboards, card-heavy layouts, or excessive rounded containers.
- No purple/blue AI-style gradients or glowing sparkle icons.
- No newspaper/magazine layouts as the primary visual identity.
- No top-right badge clutter, progress rings, streak counters, or 5-icon toolbars.
- No random decorative elements disconnected from the environment.

# DUMP — Design System ("Late Night Broadsheet")

## Spatial & Visual Philosophy
Translate **Zen architecture** into a **Late Night Broadsheet**:
- **Space as material:** Generous negative space, quiet proportion, deliberate asymmetry, and clear sightlines.
- **Light & shadow:** Tonal depth and subtle surface warmth—never harsh pure-black/pure-white glare or glowing gradients.
- **Craft is the product:** If the atmosphere feels generic, the feature doesn't ship.

---

## Palette (Dual Atmospheric Themes)

### Late Night Ink (Dark — Default)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#10100F` | Deep quiet ink void |
| `--bg-surface` | `#171614` | Subtle tonal paper lift |
| `--ink-primary` | `#EAE4D8` | Warm newsprint off-white |
| `--ink-secondary` | `#918A7E` | Muted stone / metadata |
| `--rule-hairline` | `#292622` | Crisp `1px` architectural line |
| `--accent` | `#C46D4E` | Restrained terracotta bookmark accent |

### Warm Paper (Light — Toggle)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F3EEE4` | Warm broadsheet rag stock |
| `--bg-surface` | `#EAE3D5` | Tonal recess / inset |
| `--ink-primary` | `#1A1916` | Deep typeset charcoal |
| `--ink-secondary` | `#666055` | Graphite datelines & captions |
| `--rule-hairline` | `#D6CDBE` | Crisp `1px` paper rule |
| `--accent` | `#A2492C` | Deep rust ink accent |

---

## Typography
- **Editorial Serif (Headlines, Drawn Thought, Masthead):** `Newsreader` (or `Instrument Serif`), fallback `Georgia, serif`. Expressive scale and italic nuance for emphasis.
- **Clean Sans (Body & Quiet UI):** `Inter` (or `Plus Jakarta Sans`), fallback `system-ui, sans-serif`. `15–16px`, `1.6` line-height, max `60ch` measure.
- **Mono / Small Caps (Datelines, Folio, Loop Index):** `JetBrains Mono` (`11px`, `0.12em` tracking, uppercase) for quiet structural markings.

---

## Composition & Surface
- **Hairlines over cards:** Use `1px` rules and generous breathing room (`24px–56px`) rather than boxed rounded cards.
- **Sharp architectural geometry:** `0px–3px` border radius; avoid bubbly `16px–24px` pill/card clutter.
- **Subtle paper grain:** Ultra-faint (~2–3%) tactile noise texture so surfaces feel like ink and paper, not flat plastic.
- **Focal discipline:** On the Room and Drawn Loop views, one primary focal point owns the space at a time.

---

## Motion & Mobile Touch
- **Motion:** Unhurried, architectural settles (`280ms–450ms`, `cubic-bezier(0.22, 1, 0.36, 1)`). Smooth crossfade from Soul Threshold into the Room. Respect `prefers-reduced-motion`.
- **Mobile ergonomics:** Minimum `44px × 44px` touch targets, natural thumb-zone primary triggers, and full `env(safe-area-inset-*)` support.

---

## Hard Don'ts
- No SaaS dashboards, rounded-card grids, heavy drop shadows, or colorful AI gradients.
- No streak counters, progress rings, KPI widgets, or endless scroll lists.

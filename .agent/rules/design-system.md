---
trigger: glob
globs: "*.css, *.scss, *.html, *.jsx, *.tsx, *.vue, *.svelte, **/components/**, **/styles/**, **/pages/**, **/views/**, **/layouts/**, **/ui/**"
description: "Enforces DUMP's Late Night Broadsheet editorial aesthetic on UI, CSS, layout, and component edits."
---

# Design System Rules — Late Night Broadsheet

Always consult `docs/DESIGN_SYSTEM.md` (and `docs/PHILOSOPHY.md` for copy/tone) before introducing new visual patterns or components.

## Core Aesthetic Principles
- **Editorial Serif Headings:** Use refined editorial serif typography for headlines, titles, and section headers with intentional scale and hierarchy.
- **Crisp, Readable Body Copy:** Pair headings with clean, highly legible body typography, comfortable line-height, and a restrained reading measure.
- **Dark Ink & Newsprint Tones:** Build around deep dark ink backgrounds and warm, muted newsprint/paper foregrounds with calm, low-glare contrast suited for late-night reading.
- **Subtle Texture & Hairline Structure:** Favor subtle paper/film grain and crisp hairline rules or dividers over heavy containers or loud elevation.
- **Generous Whitespace:** Let screens breathe. Prioritize calm pacing, clear focal points, and mobile-first readability over density.
- **Calm Motion:** Keep transitions slow, subtle, and grounded (gentle fades, quiet settles). Respect `prefers-reduced-motion`.

## Strictly Avoid
- Generic neon SaaS gradients, glowing accents, or cyberpunk palettes.
- Cluttered cards packed with badges, pills, avatars, or decorative chrome.
- Heavy drop shadows, glassmorphism gimmicks, or bouncy/gamified animations.
- Dashboard bloat or visual noise that breaks the quiet broadsheet atmosphere.

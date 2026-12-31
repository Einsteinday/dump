---
description: Audit the current screen against docs/DESIGN_SYSTEM.md and docs/PHILOSOPHY.md and list concrete visual or copy fixes.
---

# UI Review

Follow these steps in order whenever this workflow is invoked:

1. **Read the source-of-truth docs**
   - Read `docs/DESIGN_SYSTEM.md` for visual tokens, typography, color, texture, spacing, and motion rules.
   - Read `docs/PHILOSOPHY.md` for product tone, emotional intent, and the Soul -> Mind -> Body experience.

2. **Inspect the current screen**
   - Review the active screen's component markup, CSS/styles, layout structure, and all visible microcopy (plus rendered preview or screenshot if available).

3. **Audit visual design against `docs/DESIGN_SYSTEM.md`**
   - **Typography:** Editorial serif headings, crisp readable body copy, balanced hierarchy, and comfortable line lengths.
   - **Color & Atmosphere:** Dark ink/newsprint tones, calm late-night contrast, subtle grain, and hairline dividers—flag any generic neon SaaS gradients, harsh glare, or heavy shadows.
   - **Whitespace & Composition:** Generous breathing room, uncluttered surfaces, and clear visual focus—flag any cluttered cards or dashboard bloat.
   - **Mobile Ergonomics & Motion:** Thumb-friendly touch targets (`>= 44px`), safe-area inset handling, and calm, restrained motion.

4. **Audit copy & experience against `docs/PHILOSOPHY.md`**
   - **Voice & Tone:** Check that headings, prompts, buttons, empty states, and companion replies feel quiet, grounded, and human—never corporate, preachy, or noisy.
   - **Flow Alignment:** Verify the screen supports the Soul -> Mind -> Body arc and loop-closing companion without friction or unnecessary prompts.

5. **Deliver concrete, prioritized fixes**
   - Present a clear list of specific visual and copy fixes grouped by:
     - **High-Impact Fixes** (violations of core aesthetic, legibility, mobile usability, or philosophy)
     - **Visual Polish** (spacing, typography, contrast, divider, or motion refinements)
     - **Copy & Tone Tweaks** (exact before -> after wording suggestions)
   - Reference the exact file or component for every item so each fix is directly actionable.

6. **Confirm before editing**
   - Ask which fixes the user wants applied before modifying files, unless the user explicitly asked to apply them right away.

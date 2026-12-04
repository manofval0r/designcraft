---
name: design-a11y-perf
description: Use when checking or fixing accessibility and performance at design level: WCAG 2.2 AA checks, contrast, focus, keyboard, text spacing, reflow, Core Web Vitals, layout shift, image and font loading, animation cost. Do not use for server-side performance, database queries or general code review.
---

# Design accessibility and performance

## Accessibility pass (WCAG 2.2)
1. **Contrast:** text 4.5:1, large text (18pt or 14pt bold) 3:1; UI component boundaries and meaningful graphics 3:1. Ratios are strict (4.499 fails).
2. **Targets:** AA floor 24x24 CSS px (or a 24 px circle that touches no neighbour); working goal 44 px. Note: 44 px (2.5.5) is AAA.
3. **Focus:** visible in at least one mode (2.4.7, AA); a focused item must not be fully hidden by sticky bars or banners (2.4.11, AA). Design a 2 px ring with 3:1 contrast; that satisfies the AAA 2.4.13 intent.
4. **Keyboard:** everything operable by keyboard (A). Custom controls expose name, role and state (A); prefer native elements.
5. **Reflow and spacing:** works at 320 px wide with no two-axis scroll; survives line-height 1.5, paragraph spacing 2x, letter-spacing 0.12em, word-spacing 0.16em. No fixed-height text boxes.
6. **Motion:** `prefers-reduced-motion` respected (the off-switch rule 2.3.3 is AAA, but do it anyway).

## Performance pass
1. **Core Web Vitals "good" at the 75th percentile:** LCP 2.5 s, INP 200 ms, CLS 0.1. Poor: INP above 500 ms, CLS above 0.25.
2. **Layout shift:** width/height or `aspect-ratio` on every image and embed; reserved `min-height` for ads and widgets; skeletons at final size; never insert content above existing content.
3. **LCP image:** never lazy-load it, `fetchpriority="high"`, preload if referenced only from CSS or JS.
4. **Fonts and images:** see `references/loading-and-shift.md`.
5. **Animation:** transform and opacity only; `will-change` as a last resort. See `references/wcag-checks.md` for the full list.

Common real-world failures to look for first (WebAIM Million 2026): low-contrast text (83.9% of pages), missing alt text, missing form labels, empty links and buttons.

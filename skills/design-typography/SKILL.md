---
name: design-typography
description: Use when choosing or tuning type: font sizes and scale, line length, line height, fluid sizing with clamp(), font loading, numerals in tables. Do not use for layout spacing (design-foundations) or colour contrast values (design-colour).
---

# Design typography

## Procedure
1. **Set the base.** Body 16-18 px on the web (15-25 px is the workable range; judge by x-height). Use rem or em, never fixed px for body.
2. **Choose a scale** of 5-6 steps: ratio 1.2 on small screens, 1.25-1.333 on large; interpolate with `clamp()` so there are no breakpoints. Details: `references/scale-and-fluid.md`.
3. **Line length** 45-90 characters; use `max-width: 65ch` as a default.
4. **Line height** unitless: 1.4-1.5 for body, 1.1-1.25 for large headings.
5. **Fonts:** one display plus one body face is enough; `system-ui` is a valid body choice. Ship WOFF2 only and subset it. Choose `font-display` deliberately; see `references/loading-and-numerals.md`.
6. **Numbers in columns:** `font-variant-numeric: tabular-nums`.
7. **Survive user overrides:** layouts must not clip when users set line-height 1.5, paragraph spacing 2x, letter-spacing 0.12em, word-spacing 0.16em.

## Avoid
- More than 3 sizes in one hierarchy; three or more font families.
- Fluid type from `vw` alone (breaks zoom); keep max no more than about 2.5x min.
- Justified text on narrow columns; fixed-height text boxes.
- Default font stack on a design that is meant to look designed.

Font pairing has no sourced numeric rule in this plugin yet; run `design-research` if a pairing decision matters.

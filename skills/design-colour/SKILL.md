---
name: design-colour
description: Use when choosing or fixing colour: building a palette from a brand hue, semantic colour tokens, text and UI contrast, dark mode, status colours, colour-blind safety, OKLCH or color-mix. Do not use for type sizing (design-typography) or layout spacing (design-foundations).
---

# Design colour

## Procedure
1. **Start from the project's palette** if one exists. Only generate a palette when none is given.
2. **Build in OKLCH.** Fix the hue, step lightness (L) from about 0.97 to 0.2 across 9-10 stops, taper chroma at both ends, cap chroma to what sRGB can show. Greys: 8-10 shades; each primary/accent 5-10. Do not make shades with lighten/darken helpers; tune by eye. See `references/palette-and-oklch.md`.
3. **Two token layers:** raw palette steps, then roles (background, surface, text, text-muted, border, accent, on-accent, success, warning, danger), mapped per theme.
4. **Check contrast for every role pair:** text 4.5:1 (large text 3:1), UI components and graphics 3:1. Ratios are strict: 4.499 fails.
5. **Never colour alone.** Pair status colours with an icon or label; links distinguished only by colour need 3:1 against surrounding text plus another cue.
6. **Dark mode:** declare `color-scheme: light dark`; use off-black and off-white rather than pure; re-check every pair; dim photos a little. See `references/contrast-and-dark-mode.md`.
7. **Limit emphasis:** at most 2 primary and 2 secondary colours; bright saturated colour only for what matters.

## Avoid
- Pure `#000` on `#fff`, purple-to-blue default gradients, gradient text on headings.
- Grey text on a coloured background without measuring it.
- Mixing in sRGB for gradients (muddy midpoints); use `color-mix(in oklab, ...)`.
- Treating APCA as a compliance standard: WCAG 2.x ratios still are.

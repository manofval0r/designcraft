# Palettes and OKLCH

- OKLCH: L 0-1, chroma from 0 (grey) with a practical sRGB/P3 ceiling near 0.37 (MDN says in practice below 0.5), hue 0-360. Rough hue anchors: red 20, yellow 90, green 140, blue 220, purple 320.
- Lightness tracks perceived brightness across hues, unlike HSL, so equal L steps give consistent series for different hues.
- Hover by lightness shift: about +0.05 to +0.1 L in the source's examples.
- sRGB covers about 35% of visible colours, P3 about 30% more. Ship an sRGB-safe value and raise chroma inside `@media (color-gamut: p3)`. Out-of-gamut values get clipped and hues can shift.
- LCH blues drift toward purple as chroma changes; OKLCH is steadier.
- `color-mix()` defaults to oklab. Use oklab for even gradient steps, oklch to keep chroma; avoid srgb mixes (grey or dark midpoints).
- Shade scale method (Refactoring UI): fix 900, 500, 100 first, then 700 and 300, then 800, 600, 400, 200. Darkest for text, lightest for tinted backgrounds. Pick the base shade by testing it as a button background.
- Palette from one hue (synthesis): fixed hue, L from 0.97 down to 0.2 in 9-10 stops, chroma tapering at the ends, then verify text pairs at 4.5:1. The claim that black text works on any hue at L of 0.87 or more comes from one article and is unverified; check with a tool.
- Gaps: no sourced numbers for neutral tinting or saturation targets, and Material 3 role/tone pairs were not readable.

## Sources
- https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl
- https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch
- https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix
- https://refactoringui.com/previews/building-your-color-palette/

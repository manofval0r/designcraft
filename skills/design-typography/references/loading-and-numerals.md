# Font loading and numerals

- Ship WOFF2 only (Brotli, about 30% smaller than WOFF). Subset with `unicode-range`; Latin is roughly 100-1,000 glyphs, CJK over 10,000. Check the licence before subsetting.
- `font-display`: `swap` (no block, swaps whenever loaded), `fallback` (about 100 ms block, 3 s swap window), `optional` (about 100 ms block, no swap), `block` (2-3 s block). Use `optional` when performance matters most, `swap` for brand text; mix per face.
- Discovery: inline `@font-face` and critical CSS in the head; `preconnect` third-party font origins (with `crossorigin`); preload only the few critical fonts and a single format; use `size-adjust` on fallbacks to cut layout shift.
- Fewer fonts: `system-ui` avoids downloads. One variable font beats several static weights only when many variations are used.
- Numerals: `font-variant-numeric: tabular-nums` for equal-width digits in columns, `proportional-nums` for running text, `lining-nums` / `oldstyle-nums`, `slashed-zero`. Support depends on the font.
- Legibility: large default size, high contrast, plain background. If people read about 20% slower than on a reference design, legibility is poor.

## Sources
- https://web.dev/articles/font-best-practices
- https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
- https://www.nngroup.com/articles/legibility-readability-comprehension/

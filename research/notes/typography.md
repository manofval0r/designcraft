# Typography: scales, measure, leading, fluid type, loading, numerals

Scope: type scale ratios, line length, line-height, minimum sizes, fluid type with clamp(), font loading, font-display, subsetting, and numerals for a general-purpose design-principles plugin. Researched 2026-12-04. All rows paraphrased from pages opened in this session. Font pairing: Butterick's pairing page returned 404, so no sourced pairing rule is included; weights guidance is limited to APCA lookups.

| claim | number or threshold | source URL | confidence |
|---|---|---|---|
| Body line length: 45-90 characters per line including spaces (average over the block); quick check is 2-3 alphabets per line | 45-90 chars | https://practicaltypography.com/line-length.html | high |
| WCAG AAA (1.4.8) caps line width at 80 characters (40 for CJK) and asks for no justified text | 80 chars; 40 CJK | https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html | high |
| Line spacing: 120-145% of the point size; in CSS use a unitless number | 1.2-1.45 | https://practicaltypography.com/line-spacing.html | high |
| WCAG AAA (1.4.8): line spacing at least 1.5 within paragraphs and paragraph spacing at least 1.5 times line spacing | 1.5 / 1.5x | https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html | high |
| WCAG AA (1.4.12): layouts must survive user overrides of line-height 1.5, paragraph spacing 2x, letter-spacing 0.12em, word-spacing 0.16em of font size, without losing content (design so fixed-height boxes do not clip) | 1.5 / 2 / 0.12 / 0.16 | https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html | high |
| Web body text size: 15-25 px, adjust to the font because x-height varies; trust your eyes | 15-25 px | https://practicaltypography.com/point-size.html | high |
| NN/g hierarchy guide: body about 14-16px, subheadings 18-22px, headers up to 32px, no more than 3 sizes | 14-16 / 18-22 / <=32 px | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | med |
| Utopia fluid scale example: define a small-screen scale at ratio 1.2 (viewport 320px) and a large-screen scale at ratio 1.333 (viewport 1500px); the browser interpolates, so no breakpoints. The site's own nav shows other presets (360-1240px, ratios 1.2 and 1.25) | 1.2 to 1.333; 320-1500 px | https://utopia.fyi/blog/designing-with-fluid-type-scales/ | med |
| Fluid type with clamp(): bound with em/rem not px so the user's default is respected; web.dev example `clamp(1em, 17px + 0.24vw, 1.125em)` (minimum 1em, maximum 112.5%) | min 1em; max 1.125em; slope 0.24vw | https://web.dev/articles/baseline-in-action-fluid-type | high |
| Zoom safety for fluid type: pure viewport units ignore zoom and can break WCAG 1.4.4 (200% resize); keep the vw coefficient small and keep max no more than 2.5x min | max/min <= 2.5 | https://web.dev/articles/baseline-in-action-fluid-type | high |
| WCAG "large text" is at least 18pt (about 24px) or 14pt bold (about 18.5px); this changes contrast requirements | 18pt / 14pt bold | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | high |
| APCA size/weight lookup (reference Helvetica/Arial): Lc 90 body needs 14px/400 or 18px/300; Lc 75 needs 18px/400, 16px/500 or 14px/700; Lc 60 needs 24px/400, 21px/500 or 16px/700; Lc 45 only for 36px/400 or 24px bold headlines | see row | https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html | med |
| font-display values: swap (0ms block, infinite swap), fallback (100ms block, 3s swap), optional (100ms block, no swap), block (2-3s block); use optional when performance matters most, swap for brand text, can mix per face | 100ms / 3s | https://web.dev/articles/font-best-practices | high |
| Ship WOFF2 only (Brotli, about 30% smaller than WOFF); subset with unicode-range (Latin about 100-1,000 glyphs, CJK over 10,000); check licence before subsetting | WOFF2; ~30% | https://web.dev/articles/font-best-practices | high |
| Loading mechanics: inline @font-face and critical CSS in head so fonts are discovered early; preconnect third-party font origins (font files need crossorigin); preload only the few critical fonts and a single format; use size-adjust to reduce fallback layout shift (no numbers given) | preload 1 format | https://web.dev/articles/font-best-practices | high |
| Reduce font count: system-ui for body avoids downloads; one variable font can replace several weights but is larger than one static style, so it pays off only when many variations are used | qualitative | https://web.dev/articles/font-best-practices | med |
| Numerals: font-variant-numeric tabular-nums gives equal-width digits for columns (OpenType tnum); proportional-nums for running text; lining-nums vs oldstyle-nums; slashed-zero separates 0 from O; support depends on the font | values listed | https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric | high |
| Legibility: use a reasonably large default size, high character-to-background contrast, plain backgrounds; if users read about 20% slower than on a reference design, legibility is poor | 20% slower | https://www.nngroup.com/articles/legibility-readability-comprehension/ | med |
| (synthesis) A modular scale with 5-6 steps at ratio 1.2 mobile and 1.25-1.333 desktop, base 16-18px, yields roughly 16 to 40px headings; pair with unitless line-height 1.5 for body and 1.1-1.25 for large headings | scale as stated | https://utopia.fyi/blog/designing-with-fluid-type-scales/ | low |
| (synthesis) Combine body 45-90 characters with `max-width: 65ch`-style limits expressed in ch, which tracks the chosen font | about 65ch | https://practicaltypography.com/line-length.html | med |

## Gaps
- Font pairing rules: Butterick's combining-fonts page returned 404; no sourced pairing numbers.
- Weight guidance beyond APCA lookups, tracking/letter-spacing for headings and all-caps: no opened source.
- Material 3 type scale tokens: page is client-rendered, no text returned.
- The 1.618 or "perfect fourth" named ratios: only Utopia's 1.2/1.25/1.333 were sourced.

# Scale, measure and fluid type

- Line length: 45-90 characters per line (average across the block); WCAG AAA caps at 80. A quick check is two to three alphabets per line.
- Line spacing: 120-145% of the font size (CSS unitless 1.2-1.45). WCAG AAA asks 1.5 within paragraphs and paragraph spacing 1.5x line spacing.
- WCAG AA 1.4.12: nothing may be lost when users apply line-height 1.5, paragraph spacing 2x, letter-spacing 0.12em, word-spacing 0.16em.
- Body size on the web: 15-25 px depending on the font. Hierarchy guide: body 14-16, subheads 18-22, headers up to 32, no more than 3 sizes.
- "Large text" for contrast means 18pt (about 24 px) or 14pt bold (about 18.5 px).
- Fluid scale (Utopia): small-screen ratio 1.2 at 320 px, large-screen ratio 1.333 at 1500 px; the browser interpolates.
- Fluid with `clamp()`: bound with em/rem so user defaults are respected. Example: `clamp(1em, 17px + 0.24vw, 1.125em)`. Keep max no more than 2.5x min so 200% zoom still works.
- Starter recipe (synthesis): base 16-18 px, 5-6 steps, ratios as above, giving headings of roughly 16 to 40 px.
- APCA size/weight lookup (reference Helvetica/Arial): Lc 90 body needs 14 px/400 or 18 px/300; Lc 75 needs 18 px/400, 16 px/500 or 14 px/700; Lc 60 needs 24 px/400 or 16 px/700. APCA is a WCAG 3 candidate, not a compliance standard.

## Sources
- https://practicaltypography.com/line-length.html
- https://practicaltypography.com/line-spacing.html
- https://practicaltypography.com/point-size.html
- https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
- https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- https://utopia.fyi/blog/designing-with-fluid-type-scales/
- https://web.dev/articles/baseline-in-action-fluid-type
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html

# Foundations: hierarchy, spacing, grids, density, whitespace, targets

Scope: visual hierarchy, spacing scales (4/8 base units), responsive layout classes, grouping and proximity, whitespace, density and touch-target sizing, for a general-purpose design-principles plugin. Researched 2026-12-04. All rows paraphrased from pages opened in this session. Apple HIG and Material 3 pages are JavaScript-rendered and returned no usable text, so Material 2 and Android developer docs stand in; Apple HIG numbers (44pt target, 16pt margins) are therefore NOT included. Alignment and proportion (golden ratio etc.) had no source I could open; treat as a gap.

| claim | number or threshold | source URL | confidence |
|---|---|---|---|
| Lay out on an 8dp baseline grid; use 4dp increments for icons and type | 8 / 4 | https://m2.material.io/design/layout/spacing-methods.html | high |
| Interactive elements should be at least 48dp so they are easy to tap | 48dp | https://m2.material.io/design/layout/spacing-methods.html | high |
| Atlassian spacing tokens are multiples of an 8px base: 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 px (finer 2/4/6 steps exist for compact UI) | base 8px; scale 0-80px | https://atlassian.design/foundations/spacing | high |
| Spacing bands by role: 0-8px for compact UI (icon-text gaps, badges, table cells, input padding); 12-24px for button padding and card interiors; 32-80px for major page sections | 0-8 / 12-24 / 32-80 px | https://atlassian.design/foundations/spacing | high |
| Spacing is a hierarchy tool: group related items closer, unrelated farther; consistent spacing gives scan rhythm, varied spacing makes focal points; tweak optically when the scale looks unbalanced | qualitative | https://atlassian.design/foundations/spacing | med |
| Use no more than 3 type sizes in one hierarchy and no more than 2 large elements; web body about 14-16px, subheadings 18-22px, headers up to 32px | max 3 sizes; 14-16 / 18-22 / <=32 px | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | med |
| Limit colour emphasis to at most 2 primary and 2 secondary colours and at most 3 contrast treatments in complex designs; reserve bright saturated colour for important items | 2+2 colours; 3 treatments | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | med |
| Space around an element raises its attention: give the most important element the most room; keep headings closer to their content than to the previous section; squint test (blur the design) checks the hierarchy | qualitative; squint test | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | high |
| Law of Proximity: items near each other are perceived as grouped, so spacing alone can signal grouping | qualitative | https://lawsofux.com/law-of-proximity/ | high |
| Law of Common Region: items inside a shared bounded area (outline or background) read as a group | qualitative | https://lawsofux.com/law-of-common-region/ | high |
| Hick's Law: decision time rises with number and complexity of choices; cut options, chunk tasks, highlight the recommended one. The page gives no formula or threshold | no number | https://lawsofux.com/hicks-law/ | high |
| Fitts's Law: bigger and closer targets are faster and more accurate; leave space between targets to avoid mis-taps | no number | https://lawsofux.com/fittss-law/ | high |
| WCAG 2.2 minimum target size is 24x24 CSS px, or smaller targets pass if a 24px-diameter circle centred on each does not touch another target or its circle (also exceptions for inline, equivalent, user-agent, essential) | 24x24 CSS px | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | high |
| web.dev tap-target advice: aim for about 48x48 CSS px (about 9mm), pad a 24px icon up to 48px, keep about 8px between targets | 48px target; 8px gap | https://web.dev/articles/accessible-tap-targets | high |
| Android window size classes (width): compact <600dp, medium 600-839dp, expanded 840-1199dp, large 1200-1599dp, extra-large >=1600dp; classes follow the window, not the device; design from expanded down | 600 / 840 / 1200 / 1600 dp | https://developer.android.com/develop/ui/views/layout/window-size-classes | high |
| WCAG reflow: vertical-scroll content must work at 320 CSS px wide (a 1280px viewport at 400% zoom) with no two-dimensional scrolling | 320 CSS px | https://www.w3.org/WAI/WCAG22/Understanding/reflow.html | high |
| F-pattern: when text is unformatted and users are in efficiency mode they scan along the top and left edge; counter by putting key points in the first two paragraphs, front-loading headings and subheadings, bolding key phrases, using lists | first 2 paragraphs; first 2 words of heading | https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ | med |
| Aesthetic-usability effect: attractive designs are perceived as working better and tolerate minor usability flaws, but can hide real problems in testing | qualitative | https://lawsofux.com/aesthetic-usability-effect/ | med |
| (synthesis) A 4px sub-grid for type and icons with 8px steps for layout, drawing from rows 1 and 3, suits a default scale of 4, 8, 12, 16, 24, 32, 48, 64 and keeps every value inside the Atlassian token set | scale 4-64 px | https://atlassian.design/foundations/spacing | med |
| (synthesis) Check density by tiering: compact tools use the 0-8px band, content apps the 12-24px band, marketing pages the 32-80px band for section gaps (derived from the Atlassian bands) | tiers as listed | https://atlassian.design/foundations/spacing | low |

## Gaps
- Apple HIG (44pt targets, margins) and Material 3 grid/margin/gutter numbers: pages are client-rendered and returned nothing real; not included.
- Refactoring UI spacing chapter returned 404; its "start with too much whitespace" and scale advice is unsourced here.
- NN/g whitespace and mobile touch-target articles returned 404; no comprehension-uplift number for whitespace.
- Grid column counts, golden-ratio proportion and alignment rules: no opened source.

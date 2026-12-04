---
name: design-foundations
description: Use when laying out or restructuring a UI: visual hierarchy, spacing scale, grouping, density, responsive breakpoints, touch-target sizes, whitespace. Do not use for font choice (design-typography), colour (design-colour) or motion (design-motion).
---

# Design foundations

Hierarchy and spacing do most of the work in a layout. Fix these before touching decoration.

## Procedure
1. **Pick the one thing** the screen is for. Give it the most size, contrast and surrounding space.
2. **Set a spacing scale** and use only its values: 4, 8, 12, 16, 24, 32, 48, 64 px (8px layout steps, 4px for icons and type). See `references/spacing-and-density.md`.
3. **Group by proximity.** A heading sits closer to its content than to the section above. Related items get the smaller gap, unrelated the larger.
4. **Limit the levels.** At most 3 type sizes and 2 large elements per hierarchy; at most 2 primary and 2 secondary colours; bright saturated colour only on what matters.
5. **Size targets.** 24 px is the WCAG AA floor; aim for 44 to 48 px on touch with about 8 px between targets.
6. **Test responsiveness** at 320 px (reflow, no sideways scroll), 375, 768, 1024, 1440. Design from the widest class down, or from the narrowest up, but check both.
7. **Squint test.** Blur the screen mentally or literally: the primary element should still stand out.

## Density tiers (synthesis)
Compact tools: 0-8 px gaps. Content apps: 12-24 px. Marketing pages: 32-80 px between sections. Pick the tier first, then stay in it.

## Avoid
- Equal spacing everywhere (no hierarchy), or only two spacing values.
- Every block in a card; cards in cards.
- Centre-aligning most text.
- Adding borders to separate things that spacing could separate.

Load `references/hierarchy.md` for the hierarchy and grouping rules and the laws behind them. Check `design-critique` before finishing.

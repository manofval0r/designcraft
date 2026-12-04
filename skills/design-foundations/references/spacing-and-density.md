# Spacing, targets and breakpoints

- 8 px baseline for layout, 4 px for icons and type (Material 2). Token sets in practice use 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 px (Atlassian); a default subset of 4, 8, 12, 16, 24, 32, 48, 64 stays inside it (synthesis).
- Bands by role: 0-8 px compact UI (icon-text gaps, badges, table cells, input padding); 12-24 px button padding and card interiors; 32-80 px major sections.
- Touch targets: WCAG 2.2 AA minimum 24x24 CSS px (or a 24 px circle around the target that touches no other target). Practical goal 48x48 px with about 8 px between targets; pad a 24 px icon up to 48 px.
- Android window-width classes: compact under 600 dp, medium 600-839, expanded 840-1199, large 1200-1599, extra-large 1600+. Classes follow the window, not the device.
- Reflow: content must work at 320 CSS px wide with no two-directional scrolling (WCAG 1.4.10).
- Apple HIG numbers (such as 44 pt targets) were not verifiable from the sources we could open. Check the current HIG before quoting them.

## Sources
- https://m2.material.io/design/layout/spacing-methods.html
- https://atlassian.design/foundations/spacing
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://web.dev/articles/accessible-tap-targets
- https://developer.android.com/develop/ui/views/layout/window-size-classes
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- Default scale and density tiers are our own derivation (synthesis).

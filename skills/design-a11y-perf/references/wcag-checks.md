# WCAG 2.2 checks that matter at design time

| Check | Level | Threshold |
|---|---|---|
| Text contrast (1.4.3) | AA | 4.5:1; large text 3:1 (18pt or 14pt bold, about 24 or 18.5 px) |
| Non-text contrast (1.4.11) | AA | 3:1 for component boundaries, states, meaningful graphics |
| Target size minimum (2.5.8) | AA | 24x24 CSS px or spacing exception; 44 px (2.5.5) is AAA |
| Focus visible (2.4.7) | AA | visible in one mode; indicator gets 3:1 via 1.4.11 |
| Focus not obscured (2.4.11) | AA | focused item not entirely hidden |
| Focus appearance (2.4.13) | AAA | 2 px perimeter, 3:1 change |
| Reflow (1.4.10) | AA | 320 CSS px wide or 256 px tall, no two-axis scroll (400% zoom on 1280 px) |
| Text spacing (1.4.12) | AA | survive 1.5 / 2 / 0.12 / 0.16 overrides |
| Keyboard (2.1.1) | A | all functions, no keystroke timing |
| Name, role, value (4.1.2) | A | custom controls expose them; a div-as-button fails |
| Animation from interactions (2.3.3) | AAA | off switch; `prefers-reduced-motion` is a sufficient technique |

Exemptions for contrast: inactive controls, pure decoration, invisible text, logotypes. Hover effects and controls already identified by visible text are outside 1.4.11.

Animation cost: use `transform` and `opacity`. In one demo, animating `top` and `left` dropped about 50% of frames against about 1% for `transform` (medium confidence). `will-change`: last resort, not on many elements or large subtrees, set just before a change and reset to `auto` after; it can create a stacking context.

Gaps: screen-reader testing practice (VoiceOver, NVDA, TalkBack) is not covered yet.

## Sources
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
- https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://web.dev/articles/animations-guide
- https://developer.mozilla.org/en-US/docs/Web/CSS/will-change
- https://webaim.org/projects/million/

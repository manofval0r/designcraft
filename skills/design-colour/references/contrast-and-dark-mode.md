# Contrast, colour-blind safety, dark mode

- WCAG 2.2 AA text: 4.5:1 normal, 3:1 large (18pt or 14pt bold). AAA: 7:1 and 4.5:1. Exempt: disabled controls, pure decoration, logos.
- Non-text contrast: UI component boundaries and states, and meaningful graphics, 3:1 against neighbours.
- Colour must not be the only cue (1.4.1). Inline links told apart by colour alone need 3:1 against body text plus a second cue on hover and focus.
- Focus indicator (2.4.13, level AAA): 3:1 change and at least 2 CSS px perimeter. The AA rule is 2.4.7 focus visible, with 3:1 via non-text contrast.
- APCA Lc targets (WCAG 3 candidate, not compliance): body 75 minimum and 90 preferred; content 60; large headline 45; placeholder/disabled 30; non-text dividers and focus 15; solid icons 30; outline icons 45.
- Colour-vision deficiency: about 8% of men and 1 in 200 women (one advocacy source; medium confidence). Pair status colours with icons or text, and give states a 3:1 lightness difference so they survive greyscale (synthesis).
- Dark mode: set `color-scheme: light dark` on `:root` so controls and scrollbars follow; the source uses rgb(5,5,5) and rgb(250,250,250) rather than pure black and white; dim photos with about `grayscale(50%)`. Re-test every role pair in both themes.

## Sources
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html
- https://www.colourblindawareness.org/colour-blindness/
- https://web.dev/articles/prefers-color-scheme

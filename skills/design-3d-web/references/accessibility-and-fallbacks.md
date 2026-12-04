# Accessibility and fallbacks for 3D

- Opt in to decorative motion rather than opting out: `@media (prefers-reduced-motion: no-preference)`; for JS animation use `matchMedia` and re-check on change. Strip parallax, zoom and autoplay first; keep tiny functional feedback.
- WCAG 2.3.3 (AAA): interaction-triggered motion, including parallax, must be switchable off unless essential.
- Camera motion: avoid sustained oscillation near 0.2 Hz, give a stationary frame of reference, avoid unattended automatic travel. Apple writes this for spatial computing; applying it to full-screen web 3D is our inference (medium confidence).
- Canvas is a black box to assistive tech. Keep real text, headings, links and buttons in a synced HTML layer; hide fallback content visually, not with `display: none`; support 200% text zoom and reflow; give the canvas `role="img"` and an `aria-label`, plus a polite live region for section changes. Source is community guidance, not a standard.
- Provide a no-3D path (HTML version) for no-JS or devices that cannot render the scene, built from the same content layer.
- Controls drawn in or over the scene: 24x24 CSS px is the WCAG 2.2 AA floor, 44 px the enhanced target.

## Sources
- https://web.dev/articles/prefers-reduced-motion
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json
- https://discourse.threejs.org/t/accessibility-for-3d-websites/87092
- https://blog.master.dev/virtual-scroll-driven-3d-scenes/
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html

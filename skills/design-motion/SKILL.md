---
name: design-motion
description: Use when adding, tuning or reviewing UI animation: transitions, easing, durations, springs, stagger, enter/exit, reduced motion, deciding whether to animate at all, View Transitions, FLIP. Do not use for three.js scene or shader animation (design-3d-web) or gesture mechanics (design-interaction).
---

# Design motion

Motion explains change and confirms action. If it does neither, remove it.

## Procedure
1. **Should it animate?** By frequency: used 100+ times a day or keyboard-triggered, no animation; tens a day, minimal; occasional (modal, toast), standard; rare or first-time, room for delight. Errors, confirmations and focus indicators appear immediately.
2. **Pick duration** by role: press feedback 100-160 ms, tooltip or small popover 125-200 ms, dropdown 150-250 ms, modal or drawer 200-500 ms, most other UI under 300 ms. Hard ceiling about 400 ms for big moves. Exits 50-100 ms shorter than entrances. See `references/timing-and-easing.md`.
3. **Pick easing:** ease-out for things entering, ease-in for things leaving, ease-in-out for on-screen moves, linear only for constant motion (progress). Never ease-in on a UI element that appears.
4. **Springs** for direct manipulation and interruptible motion; keep bounce small (0.1-0.3). Details in `references/springs-and-choreography.md`.
5. **Animate only `transform` and `opacity`.** Use FLIP for layout changes. Use `will-change` sparingly.
6. **Reduced motion:** write full motion first, then under `prefers-reduced-motion: reduce` swap movement for a short fade; keep essential motion in simplified form. See `references/reduced-motion-and-performance.md`.
7. **Review slowly:** replay at 2-5x duration to see flaws.

## Avoid
- Entrances from `scale(0)`; start at 0.9-0.97 with opacity 0.
- The same fade-in on everything; bounce with large overshoot.
- Stagger that delays interaction; cap the total so the last item starts by about 300-400 ms.
- Hover motion on touch; gate it with `@media (hover: hover) and (pointer: fine)`.
- Animating width, height, top or left.

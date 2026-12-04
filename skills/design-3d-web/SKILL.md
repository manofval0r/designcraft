---
name: design-3d-web
description: Use when deciding how a web 3D scene should look, behave and perform: art direction, tone mapping, post-processing taste, budgets, mobile limits, reduced motion, fallbacks, scroll-driven scenes, or whether to use 3D at all. For three.js API detail use the threejs-skills-cloudai skills. Do not use for UI transitions (design-motion) or native mobile UI.
---

# Design 3D for the web

This skill covers craft and budgets. For API calls, load the installed `threejs-skills-cloudai:*` skills (fundamentals, materials, lighting, shaders, postprocessing, performance, react-three-fiber, loaders, asset-pipeline).

## Procedure
1. **Decide if 3D earns its place.** Skip it when the scene carries the only copy of text or navigation, blocks native scroll, needs sustained motion, or targets low-end phones on slow networks. Ship a static poster and load 3D on user intent.
2. **Pick a look first:** brand-stable colour (Khronos PBR Neutral tone mapping) or filmic photoreal; verify brand colours on screen against the CSS hex values. See `references/look-and-post.md`.
3. **Budget before building:** cap pixel ratio at 2-3, render on demand for mostly still scenes, instance repeats, keep draw calls to a few hundred, shadows only where needed. Measure draw calls and GPU time on a real low-end phone; there is no sourced triangle budget. See `references/budgets-and-delivery.md`.
4. **Deliver small:** KTX2 textures (ETC1S for colour, UASTC for normal and roughness-metal), Draco or meshopt geometry, quantised attributes.
5. **Make it accessible:** real text and controls in an HTML layer, `prefers-reduced-motion` honoured, no sustained camera oscillation near 0.2 Hz, hit targets of at least 24 px (aim 44), a no-3D path. See `references/accessibility-and-fallbacks.md`.
6. **Handle failure:** listen for `webglcontextlost`; avoid synchronous GPU reads in the loop.

## Avoid
- Bloom everywhere; use it only on emissive accents.
- Hijacking scroll without keyboard and screen-reader equivalents.
- Fixed pixel ratio on 3x phones; point-light shadows by default (6 renders per light).

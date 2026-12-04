# Budgets and delivery

- Pixel ratio: cap at 2 or 3 (devices report up to 5). Better, make it adaptive: start moderate, drop on sustained slowdowns, rise when there is headroom (example ladder 1.5, 1, 2; floor 0.5 while moving, 200 ms debounce).
- Draw calls: each mesh is one. React Three Fiber docs say never above 1000 and ideally a few hundred; instance repeats (their example uses 100,000 instances in one call). Count with Spector.js and `renderer.info`; there is no universal number.
- Aim above 60 fps on the dev machine so weaker devices still clear 60.
- Render on demand (`frameloop="demand"` plus `invalidate()`) for mostly still scenes.
- Shadows: a point light costs six scene renders, directional and spot cost one. Keep frustum and map small; refresh static shadow maps only on change.
- LOD for repeated or distant props (example switch distances 0, 10, 20 units). Update distant objects every 2nd or 3rd frame.
- Textures: KTX2 with Basis. ETC1S for colour maps, UASTC for normal and roughness-metal. Dimensions multiples of 4 (power of two is safest). Mips add about 33% memory. Only a 4096 max size is guaranteed everywhere.
- Geometry: Draco can reach under 10% of original size but costs decode time and reorders vertices; meshopt keeps GPU-friendly order and decodes fast. Quantise: normals 10-12 bits, UVs about 12 bits, positions half-float or 16-bit normalised.
- GPU stalls: synchronous `getError`, `get*Parameter` and `readPixels` can stall around 1 ms or more. Handle `webglcontextlost`. When GPU-bound, shrink the back buffer, not the CSS size.
- Gaps: no sourced triangle budgets; iOS canvas memory ceilings are unverified, so check on the target iOS version.

## Sources
- https://discoverthreejs.com/tips-and-tricks/
- https://r3f.docs.pmnd.rs/advanced/scaling-performance
- https://threejs-journey.com/lessons/performance-tips
- https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md
- https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- https://github.com/zeux/meshoptimizer
- https://www.khronos.org/gltf/

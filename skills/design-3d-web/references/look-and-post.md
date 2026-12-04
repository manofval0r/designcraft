# Look, tone mapping and post-processing

- three.js offers no, Linear, Reinhard, Cineon, ACESFilmic, AgX, Neutral and Custom tone mapping. Khronos PBR Neutral is designed to keep product and brand colours stable: compression starts above about 0.76, and base colours with channels between 0.08 and 0.8 reproduce exactly on a lit shiny dielectric.
- For a stylised or brand-palette scene prefer Neutral; for cinematic photoreal lighting a filmic curve is fine. Always compare on-screen colour to the CSS value (synthesis).
- Bloom needs tone mapping on the renderer, the pass must get the real render size (the default is 256x256), and it should be disposed when unused. Docs example values: strength 1.5, radius 0.4, threshold 0.85. Treat bloom as an accent (synthesis): keep the threshold near 0.85 and use less strength than the example unless the scene is deliberately neon.
- Scroll-driven scenes: keep native scroll semantics. If scroll is virtualised, restore progress feedback, keyboard control and screen-reader context. One source uses damping 0.08 normally and 1 (instant) for reduced motion.

## Sources
- https://github.com/KhronosGroup/ToneMapping/blob/main/PBR_Neutral/README.md
- https://threejs.org/docs/#api/en/constants/Renderer
- https://threejs.org/docs/pages/UnrealBloomPass.html
- https://blog.master.dev/virtual-scroll-driven-3d-scenes/

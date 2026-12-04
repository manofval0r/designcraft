# Reduced motion and performance

- `prefers-reduced-motion` takes `no-preference` or `reduce`. Treat `reduce` as a request to cut or soften non-essential movement (scaling, panning, parallax, zoom), not necessarily to remove every animation. Write full motion first and override inside the media query. Widely supported since January 2020.
- Substitute: swap transform movement for a gentle opacity or colour fade (for example 0.2 s). Keep essential motion, such as a progress indicator, in simplified form.
- WCAG 2.3.3 (level AAA): interaction-triggered motion animation must be switchable off unless essential. Scroll movement is exempt.
- Animate only `transform` and `opacity` so work stays on the compositor. In one demo, animating `top` and `left` cost 37 ms of rendering plus 79 ms of painting and dropped 50% of frames; `transform` dropped about 1%. Target 60 fps (about 16.7 ms per frame).
- FLIP: measure First, apply the end state and measure Last, Invert with a transform, Play by removing it with a transition. Finish the measuring inside about 100 ms of the input.
- View Transitions: same-document with `document.startViewTransition(cb)` (feature-detect and fall back to a plain update); cross-document with `@view-transition { navigation: auto; }` on both same-origin pages. Support versions change quickly, so check current support before relying on it.

## Sources
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://web.dev/articles/animations-guide
- https://aerotwist.com/blog/flip-your-animations/
- https://developer.chrome.com/docs/web-platform/view-transitions

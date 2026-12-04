# Loading, layout shift and Core Web Vitals

- Thresholds at the 75th percentile, split by mobile and desktop: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less. INP above 500 ms is poor; CLS above 0.25 is poor. (LCP "poor" band and the 50 ms long-task figure were not confirmed, so they are left out.)
- INP: input delay comes from main-thread work. Split long callbacks into separate tasks and run visual updates before non-critical work.
- CLS causes: images or video without dimensions, fonts that differ from their fallback, ads and widgets that resize, content inserted above existing content. Shifts within 500 ms of user input do not count.
- Fixes: width and height (or `aspect-ratio`) on images; reserved `min-height` for ads and embeds; skeletons at final size; text containers with `min-height` not `height`; animate with `transform`, not `top`, `left`, `width` or `height`.
- LCP time split guideline: about 40% time to first byte, under 10% resource load delay, about 40% resource load, under 10% render delay. Hero image: never lazy-load, `fetchpriority="high"` on one or two images, preload if referenced only from CSS or JS.
- Images: include intrinsic `width` and `height` plus `max-width: 100%; height: auto`; `loading="lazy"` only below the fold.
- Fonts: WOFF2 only (about 30% smaller than WOFF), subset with `unicode-range`, preload sparingly. `font-display: optional` avoids swap shift; `swap` shows text fastest but can shift. Match the fallback with `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`.

## Sources
- https://web.dev/articles/vitals
- https://web.dev/articles/optimize-inp
- https://web.dev/articles/cls
- https://web.dev/articles/optimize-cls
- https://web.dev/articles/optimize-lcp
- https://web.dev/learn/images/performance-issues
- https://web.dev/articles/font-best-practices

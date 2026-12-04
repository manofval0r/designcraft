# Timing and easing

- Most UI animation sits in 100-400 ms; 500 ms already drags. Toggles about 100 ms, a modal sliding in 200-300 ms, big moves across large screens up to 400 ms.
- Entering is slightly longer than leaving (for example 300 ms in, 200-250 ms out). Atlassian: exits 50-100 ms shorter than the entrance.
- Duration ladder to avoid ad hoc values (Atlassian): 0 (focus), 50 (high-frequency hover), 100 (pressed, quick exits), 150 (small entrances), 200, 250, 400 (page-level), 600 ms (onboarding, full-screen overlays).
- Device scaling (Material 1, legacy): desktop 150-200 ms, mobile about 300 ms, tablet about 30% longer, wearable about 30% shorter.
- CSS keyword curves: ease (0.25, 0.1, 0.25, 1), ease-in (0.42, 0, 1, 1), ease-out (0, 0, 0.58, 1), ease-in-out (0.42, 0, 0.58, 1). `linear()` can overshoot above 1 for spring-like curves in plain CSS.
- Material 1 set: standard (0.4, 0, 0.2, 1), decelerate (0, 0, 0.2, 1), accelerate (0.4, 0, 1, 1), sharp (0.4, 0, 0.6, 1).
- Practitioner stronger curves: ease-out (0.23, 1, 0.32, 1), ease-in-out (0.77, 0, 0.175, 1), drawer (0.32, 0.72, 0, 1). One practitioner's taste, not a standard.
- Press: scale to 0.95-0.98 over about 160 ms. Entrance: from scale 0.9-0.97 plus opacity 0.
- Limit to 1-2 properties per transition.
- Material 3 token values and Apple HIG motion pages could not be read; verify before quoting them.

## Sources
- https://www.nngroup.com/articles/animation-duration/
- https://atlassian.design/foundations/motion/applying-motion
- https://m1.material.io/motion/duration-easing.html
- https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function
- https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
- https://emilkowal.ski/ui/great-animations

# Springs and choreography

- Spring parameters (Motion): stiffness makes motion abrupt, damping is the opposing force (0 oscillates forever), mass makes it sluggish. `bounce` runs -1 to 1; 0 is critically damped. Library defaults: stiffness 1, damping 10, mass 1, bounce 0.25. Setting any physics option overrides duration and bounce.
- Starting points: duration 0.5 s with bounce 0.2, or mass 1, stiffness 100, damping 10. Keep bounce 0.1-0.3 in most UI.
- Springs and transitions should stay interruptible. A spring keeps its velocity when the target changes mid-motion, which feels physical.
- Stagger across list items: 30-80 ms per item. It is decoration and must never block interaction. Cap the total (synthesis): about 6-8 items at 50 ms, then show the rest together.
- Motion must connect to its cause. Popovers scale from their trigger, modals from the centre. Avoid disconnected motion.
- Gesture release: flick or dismiss on velocity, not distance alone (one practitioner uses about 0.11 px/ms; low confidence).
- Crossfade seam trick: a 2 px blur during a state swap hides the join; keep blur under 20 px (low confidence).

## Sources
- https://motion.dev/docs/spring
- https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
- https://emilkowal.ski/ui/great-animations
- https://atlassian.design/foundations/motion/applying-motion
- https://www.nngroup.com/articles/animation-duration/

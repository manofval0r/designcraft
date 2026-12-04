---
name: design-interaction
description: Use when designing how controls respond: button and input states, feedback and loading indicators, forms and validation, error and empty states, gestures, touch targets, progressive disclosure. Do not use for animation timing curves (design-motion) or static layout (design-foundations).
---

# Design interaction

## Procedure
1. **Give every control its states:** default, hover (pointer only), focus-visible, pressed, disabled, loading, selected. Pressed and focus show within about 100-150 ms.
2. **Match feedback to wait time:** under 0.1 s instant; under 1 s no indicator (it flickers); 1-10 s skeleton for page loads or a spinner for one module; over 10 s a progress bar with an estimate and a way to cancel. See `references/feedback-and-states.md`.
3. **Forms:** persistent visible labels (never placeholder-only); validate on blur, not while typing; error text next to the field, specific and blame-free, in text and not colour alone. See `references/forms-and-errors.md`.
4. **Empty states** say what is missing, why, and offer the key action; never show "no results" while loading.
5. **Targets:** 24 px AA floor, 44-48 px for primary touch targets, about 8 px apart.
6. **Focus:** visible ring (2 px, 3:1), never fully hidden behind sticky bars.
7. **Disclosure:** put frequent things first; at most 2 disclosure levels; make the path to advanced options obvious.
8. **Hover effects** only where hover exists: `@media (hover: hover) and (pointer: fine)`.

## Avoid
- Spinners for waits under 1 s; skeletons that do not mirror the real layout.
- Disabled buttons with no explanation; tooltip-only errors.
- Repeating the same form error 3+ times without rewording or redesigning it.
- Gesture-only actions with no visible alternative.

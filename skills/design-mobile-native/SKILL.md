---
name: design-mobile-native
description: Use when designing or reviewing phone app UI so it feels native: touch targets, safe areas and edge-to-edge, tab bars and navigation, back gestures, haptics, keyboards, Dynamic Type, dark mode, modals, native versus custom components, 60/120 fps animation on React Native or Expo. For Expo API detail use the expo skills. Do not use for web-only layout or three.js.
---

# Design mobile-native

Project rules win. If a project forbids something Apple or Google recommends (for example Apple advises following system appearance, a project may add its own theme switch), follow the project and note it.

## Procedure
1. **Targets:** one 48 dp floor for cross-platform hit areas (covers Apple's 44 pt default and WCAG 2.2 AA). Extend with padding or `hitSlop`, not bigger icons. Space controls about 12 pt (bezelled) or 24 pt (unbezelled).
2. **Safe areas:** use `react-native-safe-area-context`. Android 15+ enforces edge-to-edge when targeting SDK 35, so handle system-bar, cutout and gesture insets, and let the last list item clear the bars.
3. **Navigation:** 5 or fewer tabs, single-word labels with icons, never hide or disable a tab. Always give iOS a visible Back button; never rely on swipe only. Do not run logic in Android back callbacks. See `references/navigation-and-gestures.md`.
4. **Type:** body 17 pt on iOS, floor 11 pt; support 200% growth; reflow instead of truncating; cap fixed-height chrome (about 1.2-1.5x, judgement) with `maxFontSizeMultiplier`.
5. **Dark mode:** set Expo `userInterfaceStyle` to `automatic`; use semantic colours; two dark elevations; contrast 4.5:1 minimum.
6. **Haptics:** short, tied to a clear cause, never the only feedback, user-mutable, consistent meaning.
7. **Keyboard:** read IME insets (needs edge-to-edge) and move content with the keyboard.
8. **Modals/sheets:** only for focused tasks, obvious dismiss, confirm before discarding input, never stack.
9. **Animation:** budget 16.67 ms per frame at 60 fps; animate transform and opacity on the UI thread; honour Reduce Motion. See `references/performance-and-motion.md`.

## Avoid
- Custom gesture code where a platform component exists.
- Gestures with no accessible alternative action.
- Thin or ultralight font weights for body text.

# Performance and motion on React Native

- 60 fps leaves 16.67 ms per frame. JS-thread animation freezes when the JS thread is busy; native-driven work and native scrolling continue. Use the native driver or UI-thread libraries and test in release builds.
- Animate transform, opacity and background colour, not width, height, margin, padding, top or left (they force layout each frame). Animate size with `scale`.
- Reanimated guidance: about 100 concurrent animated components on low-end Android and about 500 on iOS; beyond that consider Skia (medium confidence).
- 120 fps on iPhone Pro needs `CADisableMinimumFrameDurationOnPhone` set true; the React Native template enables it from 0.82. The performance page targets Reanimated 4.
- Reduce Motion: Reanimated's `useReducedMotion` reads the setting at app start and does not re-render if it changes later. To react live, also subscribe through `AccessibilityInfo` (synthesis). Motion must never be the only carrier of important information, and animations should be cancellable.
- Safe areas in Expo: `react-native-safe-area-context` (`useSafeAreaInsets`); Expo Router bundles it.

## Sources
- https://reactnative.dev/docs/performance
- https://docs.swmansion.com/react-native-reanimated/docs/guides/performance/
- https://docs.swmansion.com/react-native-reanimated/docs/device/useReducedMotion/
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json
- https://docs.expo.dev/develop/user-interface/safe-areas/

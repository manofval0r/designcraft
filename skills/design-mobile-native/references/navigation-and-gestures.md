# Navigation, gestures, keyboard, type, dark mode

- iOS default control size 44x44 pt (absolute minimum listed 28x28 pt); Android 48x48 dp focusable area. Pad about 12 pt around bezelled controls and 24 pt around unbezelled ones.
- Tab bars: only as many tabs as needed, no overflow into a More tab, keep the bar visible while navigating (hide only under a modal), single-word labels with icon, badges only for critical updates. Expo native tabs: platform tab bar, at most 5 tabs on Android, static and eager, no nesting.
- Android window width classes: compact under 600 dp, medium 600-839, expanded 840-1199, large 1200-1599, extra-large 1600+; compact height under 480 dp. Classes follow the window, so plan for foldables and split screen.
- Edge-to-edge is enforced for SDK 35 on Android 15+. Keep bottom sheets, carousels and swipe rows out of the system gesture insets (read at runtime).
- Android predictive back is on by default. Use AndroidX or Compose back handlers, enable a handler only while it has a job, no business logic in callbacks. iOS: always a visible Back button; the edge swipe supplements it.
- Gestures need an alternative path via accessibility actions (TalkBack, Voice Access, Switch Access) and feedback during the gesture. Prefer platform components, which carry semantics, focus and keyboard for free.
- Haptics: impact (light, medium, heavy, rigid, soft), notification (success, warning, error), selection. iOS Expo haptics do nothing in Low Power Mode, with the Taptic Engine off, or during camera or dictation; on Android use `performAndroidHapticsAsync`.
- Keyboard on Android: edge-to-edge is the prerequisite for IME insets; Compose animates it automatically; Views need `adjustResize` plus `WindowInsetsAnimationCompat` (API 30+).
- Type on iOS: body 17 pt, floor 11 pt, avoid Ultralight, Thin and Light, support at least 200% growth. React Native scales text with the OS by default; cap per element with `maxFontSizeMultiplier` (1 or above).
- Dark mode (Apple): follow the system instead of an app-only toggle, use base and elevated dark backgrounds, semantic colours, check Increase Contrast and Reduce Transparency. Expo: `userInterfaceStyle: automatic`; Android dev builds need `expo-system-ui`. A project may deliberately add a theme switch.
- Modals: focused tasks only, obvious dismiss, confirm before discarding input, never stack, one alert at a time.
- Gaps: Material 3 numbers and Apple margin values were not readable; check them in a browser.

## Sources
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/accessibility.json
- https://developer.android.com/guide/topics/ui/accessibility/apps
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/tab-bars.json
- https://docs.expo.dev/router/advanced/native-tabs/
- https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes
- https://developer.android.com/develop/ui/views/layout/edge-to-edge
- https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/gestures.json
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-haptics.json
- https://docs.expo.dev/versions/latest/sdk/haptics/
- https://developer.android.com/develop/ui/views/layout/sw-keyboard
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/typography.json
- https://reactnative.dev/docs/text
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/dark-mode.json
- https://docs.expo.dev/develop/user-interface/color-themes/
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/modality.json

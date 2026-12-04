# Feedback, states and targets

- Response limits: 0.1 s feels instant; 1 s keeps flow (past it, show the system is working); about 10 s is the attention limit (then percent-done and cancel). For 2-10 s waits a full progress bar can distract; a busy indicator with a small counter is lighter.
- Indicator by expected wait: none under 1 s; skeleton for full pages under 10 s; spinner for a single module over about 2-10 s; progress bar over 10 s with an estimate. Uploads, downloads and conversions always get a progress bar. Skeletons mirror the real layout.
- INP: good at 200 ms or less, poor above 500 ms (75th percentile).
- Button states: pressed within about 100-150 ms so people do not tap twice; keyboard focus ring in the same window; hover is invisible on touch and a 150-200 ms hover delay avoids accidental triggers. Disabled: muted, readable, no reaction. Loading: enabled style plus a spinner beside the label. These timings are one article's recommendations (medium confidence).
- Targets: WCAG 2.5.8 AA is 24x24 CSS px (or a 24 px circle that touches no other target). web.dev recommends about 48x48 px with about 8 px gaps. Apple's older tips page says 44x44 pt. Use 44-48 px for primary touch targets (synthesis).
- Focus: WCAG 2.4.13 (AAA) wants a 2 px perimeter and 3:1; 2.4.11 (AA) forbids a focused element being entirely hidden by author content such as sticky headers.
- Empty states: show status, give learning cues about what fills the space, offer a direct path to the key task.
- Progressive disclosure: frequent items first, strong information scent to advanced options, no more than two levels.
- Fitts and Hick give principles (bigger, nearer targets; fewer, chunked choices) but no usable constants.
- Gesture release on velocity (one practitioner: about 0.11 px/ms) and 1:1 finger tracking: low confidence.

## Sources
- https://www.nngroup.com/articles/response-times-3-important-limits/
- https://www.nngroup.com/articles/skeleton-screens/
- https://web.dev/articles/inp
- https://www.nngroup.com/articles/button-states-communicate-interaction/
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://web.dev/articles/accessible-tap-targets
- https://developer.apple.com/design/tips/
- https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- https://www.nngroup.com/articles/empty-state-interface-design/
- https://www.nngroup.com/articles/progressive-disclosure/
- https://lawsofux.com/fittss-law/
- https://lawsofux.com/hicks-law/

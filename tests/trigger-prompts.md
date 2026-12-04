# Trigger prompts (manual test)

Run with `claude --plugin-dir <path to designcraft>` in a scratch project. For each prompt note which designcraft skills load. Pass bar: at least 90% of positives load the expected skill, and no negative loads any design skill. Status: not yet run (the `claude` CLI was not on PATH when this was written).

## Positive (prompt -> expected skill)
| Prompt | Expected |
|---|---|
| Make this settings page look better | design-router -> design-critique + design-foundations |
| Review my landing page design and rank the fixes | design-critique |
| Pick a type scale for a documentation site | design-typography |
| Why is my body text hard to read on mobile? | design-typography |
| Build a palette from my brand blue with dark mode | design-colour |
| Is #777 on white okay for text? | design-colour (+ design-a11y-perf) |
| This modal animation feels floaty | design-motion |
| Add a spring to the drawer, respecting reduced motion | design-motion |
| Design the error states for a signup form | design-interaction |
| Should this list show a skeleton or a spinner? | design-interaction |
| Give the three.js hero a better look and keep it fast on phones | design-3d-web |
| Should this landing page use a 3D scene at all? | design-3d-web |
| Make this Expo screen feel native on iOS and Android | design-mobile-native |
| Handle the keyboard and safe areas on my chat screen | design-mobile-native |
| Audit this page for WCAG 2.2 AA and layout shift | design-a11y-perf |
| What is the best practice for onboarding carousels? Find sources | design-research |
| Tighten the spacing and hierarchy of this dashboard | design-foundations |

## Negative (expected: no design skill)
- Fix the null pointer in my parser
- Write a SQL migration adding an index
- Why is my Express server returning 500?
- Set up GitHub Actions for tests
- Explain how OAuth refresh tokens work
- Rename this function across the repo
- Draft a changelog from these commits

## Record
Date, plugin version, per-prompt result, misfires, description edits made.

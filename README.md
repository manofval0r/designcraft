# designcraft

A Claude Code plugin that gives Claude design judgement: a router that spots design work and loads only the skills it needs, domain skills with concrete numbers and citations, a critique skill, and a research skill that runs deep research and files cited findings.

## Install
```
claude --plugin-dir /path/to/designcraft
```
(Or add the repo as a plugin marketplace once published.)

## Skills
| Skill | Use it for |
|---|---|
| design-router | Decides which skills a task needs; reads your project's own design rules first |
| design-foundations | Hierarchy, spacing scale, grouping, density, targets |
| design-typography | Scales, measure, line height, fluid type, font loading |
| design-colour | OKLCH palettes, tokens, contrast, dark mode |
| design-motion | Duration, easing, springs, reduced motion, performance |
| design-interaction | States, feedback, forms, errors, empty states |
| design-3d-web | 3D look, budgets, accessibility (API detail: three.js skills) |
| design-mobile-native | Native feel, safe areas, haptics (API detail: Expo skills) |
| design-a11y-perf | WCAG 2.2 checks, Core Web Vitals, layout shift |
| design-critique | Scored review, ranked fixes, AI-look checks, pre-delivery checklist |
| design-research | Cited research on a design question, filed into references |

## Principles
- Your project's CLAUDE.md, tokens and design docs outrank plugin defaults.
- Concrete numbers, each with a source URL at the end of its reference file; our own inference is marked `(synthesis)`.
- Load the narrowest skill; never all of them.

## Development
```
npm test            # validator tests
npm run validate    # checks all 11 skills: names, descriptions, 200-line limit, Sources sections
```
Manual trigger tests: `tests/trigger-prompts.md`. Credits and licences: `SOURCES.md`. Research notes: `research/notes/`.

## Licence
MIT. See `LICENSE`.

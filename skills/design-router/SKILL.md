---
name: design-router
description: Use when a task involves how something looks, feels or moves: building or restyling UI, "make this look better", layout, type, colour, animation, 3D scenes, mobile screens, accessibility, or reviewing a design. Picks which design skills to load. Do not use for backend, data, build tooling or bug fixes with no visual component.
---

# Design router

Decide which design skills a task needs, load only those, and respect the project's own design rules.

## Steps

1. **Read project context first.** Look for `CLAUDE.md`, `AGENTS.md`, design tokens (`tokens.*`, `theme.*`, Tailwind config), and any `design*.md` or style guide. Project rules outrank every default in this plugin. If a plugin default conflicts with a project rule, follow the project and say so in one line. If nothing exists, use neutral defaults and do not invent rules.
2. **Classify the task** with `references/routing-table.md`: build, polish, audit, motion, 3D, mobile, research.
3. **Load 1 to 3 skills**, never all. Vague asks ("make it look better") go to `design-critique` plus `design-foundations`, not everything.
4. **Do the work**, then for any build or restyle task run the `design-critique` checklist before you call it done.

## The skills

| Skill | Load when |
|---|---|
| `design-foundations` | layout, hierarchy, spacing, grids, density |
| `design-typography` | fonts, sizes, line length, pairing |
| `design-colour` | palettes, contrast, dark mode, tokens |
| `design-motion` | transitions, springs, choreography, reduced motion |
| `design-interaction` | states, feedback, forms, gestures, empty/error/loading |
| `design-3d-web` | three.js or WebGL look and budgets (API detail: `threejs-skills-cloudai:*`) |
| `design-mobile-native` | phone UI, safe areas, haptics (Expo detail: `expo:*`) |
| `design-a11y-perf` | WCAG checks, layout shift, animation cost |
| `design-critique` | audits, polish passes, scored review, final checklist |
| `design-research` | the answer needs fresh, cited evidence |

## Rules
- Prefer the narrowest skill. Two skills that both fit: load the one named in the user's words.
- Do not load a skill to "be thorough". Each loaded skill costs context.
- Never override stated project taste (palette, icon style, copy tone) with a plugin default.
- If a claim needs a number you do not have, say so or route to `design-research` instead of guessing.

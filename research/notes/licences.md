# Licences and structure of three design-skill repos (impeccable, ui-ux-pro-max-skill, emilkowalski/skills)

Research date: 2026-12-04. Method: `gh api` against each repo's default branch (`main`) for LICENSE, NOTICE, README, plugin manifests and SKILL.md frontmatter. Everything below is paraphrased; only licence names are quoted. Not legal advice.

Base URLs: [impeccable](https://github.com/pbakaus/impeccable), [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [emilkowalski/skills](https://github.com/emilkowalski/skills).

---

## 1. pbakaus/impeccable

### Takeaway
Apache-2.0 for the repo as a whole, with a small NOTICE of third-party parts (one MPL-2.0 file, two OFL fonts, MIT-derived iOS/Android references). It descends from Anthropic's frontend-design skill, which is itself Apache-2.0. Verbatim reuse is allowed with Apache conditions, but our plugin does not need any of it, so the safest course is to write all text ourselves.

### Cited Findings

**Licence**
- GitHub detects Apache-2.0; the LICENSE file is the standard Apache 2.0 text — [LICENSE](https://github.com/pbakaus/impeccable/blob/main/LICENSE)
- The README's licence section says Apache 2.0 and states the project started from Anthropic's frontend-design skill (linked) — [README](https://github.com/pbakaus/impeccable/blob/main/README.md)
- Anthropic's frontend-design skill ships its own LICENSE.txt, which is the Apache 2.0 text, so the upstream credit sits inside the same licence family — [anthropics/skills frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
- NOTICE.md lists third-party material: (a) `skill/reference/ios.md` and `android.md` are distilled from ehmo's platform-design-skills (MIT; Apple HIG and Material 3 rules) and rewritten; (b) two fonts in the browser extension under SIL OFL 1.1 (Albert Sans, Alumni Sans); (c) DuckDuckGo autoconsent rules shipped unmodified in one extension file, under MPL-2.0, and that whole file (including Impeccable's bridge) is MPL-2.0 while the rest of the repo is Apache-2.0 — [NOTICE.md](https://github.com/pbakaus/impeccable/blob/main/NOTICE.md)
- The skill's own frontmatter carries a licence field of "Apache 2.0" — [skill/SKILL.src.md](https://github.com/pbakaus/impeccable/blob/main/skill/SKILL.src.md)

**Verbatim reuse**
- Apache-2.0 permits copying, modifying and redistributing, provided you: include the licence text, keep copyright/attribution notices, mark files you changed, and carry forward any upstream NOTICE content that applies (Apache 2.0 section 4; standard licence terms). Impeccable's NOTICE.md exists, so a copier would need to carry the relevant entries. The README credit to Anthropic's frontend-design is a courtesy line, not stated as a separate legal condition — [LICENSE](https://github.com/pbakaus/impeccable/blob/main/LICENSE), [README](https://github.com/pbakaus/impeccable/blob/main/README.md)
- Parts that are NOT Apache: the autoconsent file (MPL-2.0), fonts (OFL), and the platform references derived from MIT work (attribution to ehmo needed) — [NOTICE.md](https://github.com/pbakaus/impeccable/blob/main/NOTICE.md)

**Skills and commands (idea coverage)**
It is one skill (`impeccable`) with 24 sub-commands, plus a deterministic detector (62 rules per README) and a design hook — [README](https://github.com/pbakaus/impeccable/blob/main/README.md), [SKILL.src.md](https://github.com/pbakaus/impeccable/blob/main/skill/SKILL.src.md)
- Steer: bolder (amplify safe designs), quieter (tone down), distill (remove what is unneeded), colorize, typeset, layout (spacing/rhythm), animate, delight (personality), overdrive (push past convention)
- Review: critique (scored UX review against usability heuristics, personas, cognitive load), audit (accessibility, performance, theming, responsive; ranked P0 to P3)
- Finish: polish (pre-ship pass), harden (errors, i18n, overflow, edge cases), clarify (UX copy), adapt (screens/devices, with native iOS/Android variants), optimize (loading/rendering), onboard (first run, empty states)
- Iterate: live (pick an element in the browser and cycle variants), generate (variants of a named element)
- Plan/setup: shape (plan UX before code), init (writes PRODUCT.md: audience, purpose, constraints), document (writes DESIGN.md from code), extract (pull repeated patterns into tokens/components), craft (deprecated alias)
- Utilities: pin (make a command its own shortcut), hooks, foundations (roadmap of missing basics), doctor (stale-context check)
- Extra machinery: four "modes" by surface (persuade, operate, read, experience), native platform references for iOS and Android, helper agents (asset producer, documenter, finish reviewer, motion reviewer, manual-edit applier), a CLI detector for CI (SARIF/GitHub annotations), and a Chrome extension overlay — [README](https://github.com/pbakaus/impeccable/blob/main/README.md)

**Manifest and description patterns**
- Claude plugin manifest is minimal: name, one-sentence description that states the counts (1 skill, 24 commands) and names example invocations, version, author, homepage, repository, and a `skills` path. The marketplace file adds category, tags (design, frontend, ui, ux, skills, commands) and a `source` subfolder — [plugin.json](https://github.com/pbakaus/impeccable/blob/main/.claude-plugin/plugin.json), [marketplace.json](https://github.com/pbakaus/impeccable/blob/main/.claude-plugin/marketplace.json)
- The skill description is a single "Use to ..." sentence listing the verbs a user might say (design, redesign, critique, audit, polish, animate) and the surfaces (websites, landing pages, dashboards, app UI, components, native screens, design system). The source file holds a longer variant and a separate shorter `claude-code-description` for Claude, i.e. one source rendered per harness. Frontmatter also sets user-invocable, an argument hint listing sub-commands, and an allowed-tools whitelist limited to its own CLI — [SKILL.src.md](https://github.com/pbakaus/impeccable/blob/main/skill/SKILL.src.md)
- Body pattern: a thin router skill that holds principles, a command table linking to per-command playbooks, and loads one reference file on demand (progressive disclosure). No-argument call shows a menu rather than auto-running. Rule markers in HTML comments tie lines to tests — [SKILL.src.md](https://github.com/pbakaus/impeccable/blob/main/skill/SKILL.src.md)

**Principles covered**
- Context first: a PRODUCT.md (who/what/constraints) and DESIGN.md (visual system) that every command reads
- "The brief wins": honour the user's stated aesthetics even over the tool's own taste; refinement preserves identity, redesign replaces it
- Surface mode decides ambition (persuade vs operate vs read vs experience)
- A "craft floor" checked before UI edits: contrast 4.5:1 body and 3:1 large, shadows with offset and soft blur (no glow halos), spacing rhythm, type measure around 65 to 75 characters, tracking limits, one authored motion moment with exponential ease-out, full state coverage (hover, disabled, loading, error, empty, focus), themed browser surfaces (selection, caret, scrollbars), copy that names actions and recovery — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/skill/reference/craft-floor.md)
- Anti-"AI slop" list: single default sans for everything, purple-blue gradients, nested cards, grey text on coloured grounds, icon tile above every heading, cream page with thin serif and pill buttons — [README](https://github.com/pbakaus/impeccable/blob/main/README.md)
- Verification by looking at the rendered result at shipped sizes; deterministic lint in a hook

### Inferences
- Impeccable is the closest model for our architecture (router skill plus per-topic reference files plus a detector), and the one most worth differentiating from in wording since it is the largest and most prominent.
- Its Apache terms mean a careful copy is legal, but the mixed-licence NOTICE makes whole-file copying messier than it looks.

### Gaps
- I did not open every reference file; coverage per command is from the README and command table, not each playbook.
- The README's Anthropic credit was not found as a formal NOTICE entry (NOTICE.md does not list it); whether the author considers it a legal requirement is unstated.
- The `plugin/` folder's own manifest and `.claude/skills` path in plugin.json were not cross-checked for which copy is canonical.

---

## 2. nextlevelbuilder/ui-ux-pro-max-skill

### Takeaway
MIT, copyright "Next Level Builder" (2024). Permissive: verbatim reuse is allowed if the copyright and permission notice travel with the copied text. One bundled sub-skill (ui-styling) carries its own Apache-2.0 LICENSE.txt, so licences differ per folder, and bundled fonts have OFL files.

### Cited Findings

**Licence**
- GitHub detects MIT; the LICENSE is the standard MIT text with copyright 2024 Next Level Builder — [LICENSE](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/LICENSE)
- README ends with a licence line pointing to MIT; no NOTICE file and no upstream-credit requirement found in the README or tree — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.md)
- `.claude/skills/ui-styling/` contains its own LICENSE.txt that is Apache 2.0 text, while that skill's frontmatter says MIT: an internal inconsistency worth treating cautiously — [ui-styling](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/main/.claude/skills/ui-styling)
- ui-styling ships .ttf font files, each with an OFL text file beside it — [ui-styling folder](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/main/.claude/skills/ui-styling)
- Several sub-skills carry metadata author "claudekit" and licence MIT, suggesting they were imported from another source; the repo does not explain the provenance — [design SKILL.md](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/design/SKILL.md)
- The repo has a Google-font licence catalogue JSON (it tracks licence metadata of fonts it recommends) — [file list](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

**Verbatim reuse**
- MIT: copy, modify, sell, sublicense, provided the copyright notice and permission notice are kept in copies or substantial portions (standard MIT terms) — [LICENSE](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/LICENSE)
- Exception to check per folder: ui-styling (Apache text on disk) and the fonts (OFL).

**Skills and commands (idea coverage)**
Seven skills under `.claude/skills/` — [tree](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- ui-ux-pro-max (the core): a local, searchable dataset driven by a Python search tool. Counts claimed in its frontmatter: about 80 styles (51 active), 194 product palettes with reasoning profiles, 74 font pairings, 141 UX guidelines, 105 icons, 20 animation presets, 25 chart types, 23 stack guides (React, Next, Vue, Svelte, SwiftUI, Flutter, Compose, Tailwind, shadcn, Three.js and others). Workflow: analyse requirements, generate a design system (and persist it as a master file with per-page overrides), export tokens (W3C DTCG JSON or CSS variables), optional "design dials", targeted domain searches, then stack guidelines; ends with a pre-delivery checklist — [SKILL.md](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md)
- design: umbrella for brand identity, logo generation (55 styles via image APIs), corporate identity programmes, slides, banners, icons, social images
- design-system: three-layer token architecture (primitive, semantic, component), component specs, state/variant docs, Tailwind integration, token validators, slide data
- brand: voice, visual identity, messaging, asset organisation, consistency and approval checklists
- banner-design: social/ads/hero/print banners, many styles
- slides: HTML presentations with charts and copywriting formulas
- ui-styling: shadcn/ui, Tailwind, canvas-based visual design

**Manifest and description patterns**
- plugin.json: name, a long description that packs in counts and a keyword list of stacks, an explicit "Use when designing, building, or reviewing UI: ..." clause, version, author, licence field, keywords, and a `skills` path. marketplace.json adds category and `strict: false`, a keywords array — [plugin.json](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude-plugin/plugin.json), [marketplace.json](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude-plugin/marketplace.json)
- Skill descriptions are long keyword lists: "Actions:" verbs, "Platforms:" names, "Styles:" names, so the trigger surface is broad and literal. The core skill also has an explicit "When to apply" and "skip it for backend, API, infrastructure" section, which narrows false triggers — [SKILL.md](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md)
- Arguments hints in frontmatter name the expected input shape.

**Principles covered** (ten-row priority table in the core skill)
1 Accessibility (contrast 4.5:1, labels, keyboard, focus), 2 Touch and interaction (44 px targets, spacing, loading feedback), 3 Performance (modern image formats, lazy loading, reserved space for layout stability), 4 Style selection (match product, consistency, SVG icons not emoji), 5 Layout and responsive (mobile-first, no horizontal scroll, never block zoom), 6 Typography and colour (16 px base, 1.5 line height, semantic colour tokens, no raw hex in components), 7 Animation (timing by context, motion conveys meaning, reduced motion), 8 Forms and feedback (visible labels, errors by the field, progressive disclosure), 9 Navigation (predictable back, limit bottom nav to five, deep links), 10 Charts and data (legends, tooltips, colour-independent meaning) — [SKILL.md](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md)
- README mentions further guideline areas: maps, text overflow, compact labels, cancellable interactions, undo and unsaved-change warnings, IME-safe Enter handling — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.md)

### Inferences
- It is a data-lookup model (CSV databases queried by script) rather than prose guidance; a prose-first plugin like ours differs structurally, so overlap risk is low if we avoid copying its table rows and style names.
- Its priority ordering (accessibility and touch first) is a sensible default, but the ordering itself is an idea, not protected text.

### Gaps
- I did not read the CSV data files, so I cannot say whether data rows derive from third-party sources with their own terms.
- The Apache/MIT mismatch in ui-styling is unexplained in the repo.
- The `quick-reference.md` referenced by the core skill was not opened.

---

## 3. emilkowalski/skills

### Takeaway
MIT, copyright 2026 Emil Kowalski; the plugin manifest also declares MIT. No NOTICE or credit requirement beyond the MIT notice. The content is a personal philosophy, so copying prose would also copy a named person's voice; paraphrase is the right route.

### Cited Findings

**Licence**
- LICENSE is the standard MIT text, copyright 2026 Emil Kowalski — [LICENSE](https://github.com/emilkowalski/skills/blob/main/LICENSE)
- plugin.json declares `"license": "MIT"` — [plugin.json](https://github.com/emilkowalski/skills/blob/main/.claude-plugin/plugin.json)
- The README has no licence section or credit requirement (a text search for licence/credit found nothing) — [README](https://github.com/emilkowalski/skills/blob/main/README.md)
- The apple-design skill says it is distilled from Apple's WWDC design talks and translated for the web; that is a source acknowledgement, not a licence — [README](https://github.com/emilkowalski/skills/blob/main/README.md)

**Verbatim reuse**
- Allowed under MIT with the copyright and permission notice retained. The author frames the skills as a distillation of his professional experience and sells related teaching content, so copying the voice wholesale carries reputational rather than legal risk (inference).

**Skills (idea coverage)** — 20 skills under `skills/` — [README](https://github.com/emilkowalski/skills/blob/main/README.md)
- emil-design-eng: the main philosophy skill; taste, unseen details, animation decision framework (whether to animate, purpose, easing, duration), springs, component rules (press feedback, never grow from zero scale, origin-aware popovers, tooltip delay behaviour, transitions over keyframes for interruptible UI, entry states), transform tricks
- animate / animate-expo: build an animation in the right decision order; the same bar for React Native/Expo (gestures, sheets, haptics, off-JS-thread motion)
- review-animations (with a standards file) / improve-animations (codebase audit with prioritised plans) / find-animation-opportunities / remove-animations: review, audit, add and subtract motion
- choreograph: sequencing and overlap of several moving elements
- animation-performance: staying within frame budget, composite-only properties
- animation-vocabulary: reverse glossary from description to term
- apple-design: response latency, 1:1 direct manipulation, interruptibility, springs, velocity handoff, momentum projection, spatial consistency, rubber-banding, materials and depth, multimodal feedback, reduced motion, typography (optical sizing, tracking, leading), design foundations
- gestures: drag, swipe, sheets that track the finger and stay interruptible
- mobile-native: web-on-phone fixes (sticky hover, tap flash, viewport height bug, input zoom, safe areas, long-press, status bar)
- break-ui: stress a UI with worst-case data (long names, empty, huge counts, non-Latin, emoji)
- fix-layout-shift: record and fix layout shifts on load and after interaction (with a script)
- prototype: several variants behind a switcher
- learn-taste: turn a session's design corrections into rules with reasons in DESIGN.md
- pick-ui-library: curated library choices
- ask-emil: router to the right skill; ask-sonner: help for the author's toast library
- write-swift: present in the tree but not listed in the README
- Two cheatsheets at repo root (UI and performance) — [tree](https://github.com/emilkowalski/skills)

**Manifest and description patterns**
- plugin.json: short name ("emil"), a one-line description naming the domains, author with URL, homepage, repository, licence, keywords, icon. The marketplace file is even smaller. Skills are auto-discovered from a `skills/` folder, with no `skills` path field. Skills are namespaced as `/emil:<skill>` — [plugin.json](https://github.com/emilkowalski/skills/blob/main/.claude-plugin/plugin.json), [marketplace.json](https://github.com/emilkowalski/skills/blob/main/.claude-plugin/marketplace.json), [README](https://github.com/emilkowalski/skills/blob/main/README.md)
- Descriptions follow a two-part pattern: what the skill does, then "Use when ..." with concrete symptoms and situations (e.g. a gesture feels laggy, an animation drops frames), then a pointer to the sibling skill for adjacent needs ("for X use Y"). This prevents overlap between narrow skills — [animate SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/animate/SKILL.md), [animation-performance SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/animation-performance/SKILL.md)
- Action-style or manual-only skills (review-animations, ask-emil, learn-taste, prototype, pick-ui-library) set `disable-model-invocation: true`, so they run only when the user types the command, and have short descriptions. Skills the model should pick up on its own keep rich symptom-based descriptions — frontmatter of each skill
- Each skill opens with an "Initial Response" section that fixes the first reply shape, and the review skill demands a fixed output format — [emil-design-eng SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md)
- Large detail lives in sibling files (RECIPES, CATALOG, STANDARDS, AUDIT, PLAN-TEMPLATE) loaded on demand.

**Principles covered**
- Taste is trained; small invisible details compound
- Motion decision order and the cost of unnecessary motion (subtractive skills)
- Interruptibility, velocity and physical feel; reduced motion
- Perceived performance, frame budget, layout stability
- Mobile-native feel; worst-case data
- Capturing learned preferences back into project files

### Inferences
- The "use when + for X use Y" description pattern and the manual-only flag for action skills are the cleanest triggering patterns of the three and worth adopting.
- This repo is deep on motion and thin on colour, typography systems, layout grids, information architecture, and brand; those are the areas where we add value.

### Gaps
- I read frontmatter and headings only, not full bodies.
- `write-swift`, `.pl` and an `Untitled` file exist in the tree without explanation.
- The date on the LICENSE (2026) is as recorded; I did not verify repo history.

---

## Gaps our plugin should cover

Areas the three repos either skip or cover only lightly, plus areas all three agree matter and a general toolkit should include (written as ideas for our own text):

1. Colour systems beyond palettes: semantic roles, dark-mode derivation, contrast pairing rules, tinted neutrals, colour-blind safety. Impeccable has colour guidance; Emil has almost none; UI-UX-Pro-Max leans on a palette database.
2. Typography as a system: scale construction, pairing logic, measure, fluid sizing, script and multilingual support (non-Latin scripts, diacritics, font fallbacks). None cover non-Latin typography in depth.
3. Layout and spacing grammar: grids, density levels, rhythm, container and breakpoint strategy.
4. Information architecture and navigation: flows, hierarchy, empty/first-run states, progressive disclosure (partly in Impeccable's onboard and UI-UX-Pro-Max's priority 9).
5. Accessibility as a first-class pass: contrast, focus, targets, screen-reader semantics, reduced motion, cognitive load. All three touch it; none is dedicated to it end to end except as a sub-command.
6. Motion with restraint: decision order, durations and easing, interruptibility, reduced motion, plus a subtractive pass. Emil leads here; we should cover it more briefly alongside everything else.
7. Native mobile guidance: touch targets, safe areas, haptics, sheets, platform conventions (iOS HIG and Material), and cross-platform apps, not only web.
8. Content and UX copy: labels, errors that name recovery, microcopy tone, and localisation or bilingual UI.
9. Resilience: worst-case data, long strings, empty and error states, offline, i18n and right-to-left layouts.
10. Performance as design: layout stability, perceived speed, image and font loading.
11. Design context capture: a persistent product brief and design-decisions file that later commands read, plus a way to turn corrections into rules (Impeccable and Emil both do this; keep it).
12. Critique and audit rubrics with ranked severity and a fixed output format.
13. Anti-pattern awareness ("looks generated"): a list of default tells to avoid, with brief-wins override so the user's stated taste is never overruled.
14. Design systems and tokens: layering (primitive, semantic, component), naming, export formats.
15. Data visualisation, forms, and charts: legibility, colour independence, error handling.
16. Cultural and regional context: none of the three address designing for specific regional audiences, low-bandwidth or low-end-device conditions, or local-language needs. This is open space for our plugin.
17. Trigger hygiene: write descriptions as "what it does, use when (symptoms and verbs), for related need use sibling"; mark manual-only commands as non-model-invocable; add a "skip for backend work" clause; load detail files on demand.
18. Licence hygiene for our own plugin: keep a NOTICE of any ideas knowingly drawn from named sources, choose our own licence, and avoid copying counts, tables, or phrasing from the three repos.

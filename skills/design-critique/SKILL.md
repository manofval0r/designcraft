---
name: design-critique
description: Use when reviewing, auditing or polishing a UI or finishing a design build: scored critique, ranked fixes, AI-looking-output checks, pre-delivery checklist. Do not use to design from scratch (use the domain skills) or for code-quality review.
---

# Design critique

Judge a design the way an experienced reviewer does, score it, and return fixes in priority order.

## Procedure
1. **Look at the real thing.** Screenshot or render it at 375, 768, 1024 and 1440 px if you can. Judging from code alone misses most visual faults.
2. **Two passes.** First pass: learn what the screen is for. Second pass: note violations against `references/rubric.md`.
3. **Score** each criterion 0-4 (4 = no issue, 0 = catastrophe). Report one score per criterion; never average them, because an average hides a catastrophe.
4. **Slop check.** Count the tells in `references/rubric.md`. 4 or more means rewrite the area, not nudge it.
5. **Rank fixes** by severity divided by effort. Always put severity-4 and WCAG A/AA failures first.
6. **Report** as: scores table, top 5 fixes (what, where, why, effort), then lower-priority list. Keep each fix concrete: element, current value, target value.

## Pre-delivery checklist (run at the end of any build)
- Text contrast 4.5:1, UI components and large text 3:1.
- Touch/click targets at least 24 px (aim 44 px on touch).
- Visible keyboard focus on every interactive element.
- `prefers-reduced-motion` respected; no motion that carries essential meaning.
- Images and embeds have sizes reserved, no layout shift.
- Empty, loading and error states designed, not default.
- Long names, empty lists and huge numbers tested.
- Reflows at 320 px width without sideways scroll.
- Feedback to any action within about 400 ms.
- Real copy, not placeholder.

## Rules
- Critique what is there; do not redesign unasked.
- Cite the criterion for every finding.
- Project design rules override the rubric where they conflict.

---
name: design-research
description: Use when a design decision needs fresh, cited evidence the other designcraft skills do not cover: a new pattern, a platform change, a threshold you cannot source, or growing a reference file. Runs deep research and files cited findings. Do not use for questions the existing references already answer, or for non-design research.
---

# Design research

Turn an open design question into cited, paraphrased findings and save them where the right skill can load them.

## Procedure
1. **State the question** in one sentence plus its scope (platform, audience, year). Check the matching skill's `references/` first; stop if it is already answered.
2. **Pick sources** from `references/source-list.md`, primary and standards first, practitioner blogs last.
3. **Run the research.** If the `anthropic-skills:deep-research` skill and a subagent tool are available, use it: one researcher per independent sub-topic (3-5), each told to read pages it actually opened, and to write notes in the template in `references/output-template.md`. If no subagent tool exists, use WebSearch and fetch directly and say you did.
4. **Reject weak claims.** Keep a claim only if it has a URL you opened and a number or a clear do/don't. Mark your own inference `(synthesis)`. Single-source or advocacy-only claims are medium or low confidence.
5. **Record gaps.** Pages that return only a title (client-rendered Material 3 or Apple pages), 404s and conflicts go in a Gaps list. Never fill a gap from memory.
6. **File it.** Add rows to the matching skill's reference file (or a new one) in plain paraphrase, and end the file with a `## Sources` section of URLs. Never paste more than a short phrase from a source; check licences before borrowing structure from other plugins.
7. **Report** what was added, what stayed unverified, and which skill should now trigger on it.

## Rules
- Paraphrase everything; no verbatim lifts from other design skills or articles.
- Prefer standards (WCAG, Khronos, platform docs) over opinion; say when only opinion exists.
- Date the research; design guidance goes stale (Material 3, HIG, browser support).

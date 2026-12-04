# Critique rubric

## Criteria (score each 0-4; 4 = none, 0 = catastrophe)
Ten usability heuristics (status visibility, real-world match, user control, consistency, error prevention, recognition over recall, flexibility, minimal design, error recovery, help) plus four extra: accessibility, performance, visual craft (slop), content/copy.

## Severity (frequency x impact x persistence)
0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe. Map to P0-P3: sev 4 = P0, 3 = P1, 2 = P2, 0-1 = P3. A single reviewer's severity is unreliable; when stakes are high, rate twice from different angles.

## Priority
priority = severity / effort (1 under an hour, 2 half a day, 3 multi-day). Sort high to low, then force severity 4 and WCAG A/AA failures to the top.

## AI-slop tells (count them; 4+ means rewrite)
- 3+ frosted-glass elements, 3+ same-size cards, any card nested in a card.
- 2+ big hero metrics, 3+ headings each with an icon tile above.
- Over 70% of text centred.
- 2 or fewer distinct spacing values.
- Bounce easing with large overshoot; identical fade-in on everything.
- Pure #000 / #fff backgrounds; gradient text on headings; purple-to-blue gradients.
- Default font stack everywhere; vague headlines; missing empty/loading/error states.
Bands: 0-1 clean, 2-3 mild, 4-6 sloppy, 7+ terminal. These counts come from a practitioner linter, so treat them as strong hints, not law.

## Sources
- Heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/
- Severity and rating: https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/
- Evaluation procedure: https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/
- Slop thresholds and bands: https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md
- Slop tells, practitioner list: https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
- Feedback timing: https://lawsofux.com/doherty-threshold/
- The 14-criteria rubric, effort scale and priority formula are our own construction (synthesis).

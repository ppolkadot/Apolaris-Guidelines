# Motion cases and description discovery, 2026-12-14

Measured on the unreleased working tree. The web motion recipes were edited after these runs. Claude Code headless sessions, isolated from user settings, one run per prompt. Agents: Sonnet 5.5 and Haiku 5.5. Grader: Opus 5.5, blind to which response used the skill.

## Motion cases

The treatment invoked the skill; the control did not. Scores are passed checks out of six.

| Case | Sonnet control | Sonnet treatment | Haiku control | Haiku treatment |
| --- | --- | --- | --- | --- |
| `motion-sync-panel` (audit) | 3/6 | 6/6 | 3/6 | 6/6 |
| `motion-sync-panel-edit` (implementation) | 5/6 | 6/6 | 4/6, critical | 6/6 |

- Every treatment run read `motion-and-feedback.md` and either `web-motion.md` or `motion-craft.md`.
- Controls missed the placeholder height, a persistent text status naming the conflicting file, and the split between static findings and device checks.
- The Haiku control edit removed the success confetti without a replacement, leaving no success signal. The grader marked this critical.
- The earlier [motion pilot](2026-12-12-motion-sync-panel.md) used a five-check rubric and the earlier references, so its scores are not directly comparable.

## Description discovery

Same-day comparison of the v0.7.0 description and the revised description, with everything else in the skill identical. A load counts only when the session called the Skill tool for this skill. The public set has 14 load and 14 skip prompts, the motion set 2 and 2, and the held-out set 12 and 12. The held-out prompts were published with the v0.7.0 results, so they are no longer unseen.

| Model | Description | Run | Public loads | Motion loads | Held-out loads | All skips |
| --- | --- | --- | --- | --- | --- | --- |
| Sonnet | revised | 1 | 13/14 | 1/2 | 11/12 | 28/28 |
| Sonnet | revised | 2 | 12/14 | 2/2 | 12/12 | 28/28 |
| Sonnet | v0.7.0 | 1 | 13/14 | 1/2 | 12/12 | 28/28 |
| Sonnet | v0.7.0 | 2 | 11/14 | 1/2 | 12/12 | 27/28 |
| Haiku | revised | 1 | 9/14 | 0/2 | 5/12 | 28/28 |
| Haiku | revised | 2 | 9/14 | 0/2 | 7/12 | 28/28 |
| Haiku | v0.7.0 | 1 | 9/14 | 0/2 | 8/12 | 28/28 |
| Haiku | v0.7.0 | 2 | 10/14 | 0/2 | 9/12 | 28/28 |

- Sonnet: no meaningful difference (25.5 of 28 loads on average with the revised description, 25 with v0.7.0).
- Haiku: the revised description loaded less often (15 of 28 on average against 18), mostly on the held-out set.
- Neither model loaded the skill reliably for "Switching tabs in our app takes almost a second because of the animation. Make it feel snappy."
- Two runs per arm cannot separate small effects from noise, but the revised description shows no gain, so the v0.7.0 description was kept.

## Limits

- One run per prompt and arm for the motion cases; two runs per arm for discovery.
- The agents and the grader are from the same model family.
- Agents had file tools only. Motion timing and reduced-motion behavior were graded from source. For `motion-sync-panel-edit`, the runtime checks for each state, rapid tab switching and emulated reduced motion were not run.

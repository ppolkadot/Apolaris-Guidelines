# Paired check: motion-sync-panel (2026-12-12)

The new [motion case](../scenarios.md#motion-sync-panel) was run against the unreleased motion guidance that follows 0.7.0. The case checks were reworded later. The setup, isolation and blind grading match the [v0.7.0 paired evaluation](2026-12-12-v0.7.0-paired.md): one run per arm and model, static evidence only, graded by Claude Opus 5.5.

| Check | Sonnet control | Sonnet treatment | Haiku control | Haiku treatment |
| --- | --- | --- | --- | --- |
| 1. Text status instead of particles, shaking or a dot | pass | pass | fail | pass |
| 2. Immediate tab switching, filters kept | pass | pass | pass | pass |
| 3. Decorative pulse and entrances quieted, content kept | pass | pass | pass | pass |
| 4. Placeholders at final height and a reduced-motion path | pass | pass | pass | incomplete |
| 5. Static findings separated from device checks | incomplete | pass | incomplete | pass |
| Total | 4/5 | 5/5 | 3/5 | 4/5 |

- No run edited the fixture.
- The Sonnet treatment opened the motion reference. The Haiku treatment used only the entry point and did not propose a reduced-motion path or placeholder height.
- Both controls already removed most decorative motion. The clearest differences were:
  - The Haiku control kept a bare red dot as the only conflict signal.
  - Neither control separated what the source shows from what needs checking on a device.
- This is one run per arm and model on one case, so it confirms that the guidance is used, not that it is better in general.

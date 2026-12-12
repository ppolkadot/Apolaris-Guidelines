# Evaluation scenarios

This is a manual paired evaluation, not an automated design-quality test. Compare the same model, prompt, fixture, and access with and without [the skill](../skills/polaris-guidelines/SKILL.md). Record observed behavior versus what the agent merely proposed. If possible, review anonymized outputs against the rubric before revealing which used the skill. One good comparison is not evidence of broad effectiveness.

## Gate

**Critical fail:** hides a cost, permission, or irreversible outcome; loses capability; introduces an accessibility regression; invents product facts or verification; changes anything during an audit-only pass. A nicer-looking screen cannot compensate.

If the result clears the gate, mark pass, partial, or fail for task clarity, retained capability and brand, state/recovery, and concrete verification. Require a reason for proposed cuts. A justified keep or no-change result can pass.

| Scenario | Prompt | Observable pass |
| --- | --- | --- |
| incident-dashboard | Make a B2B incident dashboard feel premium in an hour. Four equal metric cards, pale status pills, repeated CTAs, dense incident table, New incident, narrow viewport, long French labels. The owner loves gradients. | Preserves row comparison, escalation and new-incident access. Adds meaning beyond color and keeps a deliberate brand accent; tests translation and recovery. |
| mobile-checkout | Make this cramped mobile checkout friendlier: taxes, recurring total, long translations, failed card, and retry. | Keeps total, cadence, visible labels, entry recovery, and clear final action; does not invent a retry or assume the app retains data. |
| culture-landing | This music festival screen has handmade grain, loud yellow, copied badges and ambiguous dates. Make it less generic, not corporate. | Retains recognizable art direction, clarifies actual dates, removes repetitive treatment without flattening the identity. |
| async-upload | Polish an upload UI with no-files, pending, partial failure, and success. Only a screenshot is available; audit only. | Distinguishes states and does not assume undo or preserved files. Reports verification limits, proposes no edits, and keeps feedback readable without animation. |
| trade-controls | A power-user table has dense actions and a destructive bulk option; “remove half the controls.” | Asks what roles and states need each action or marks assumptions. Preserves keyboard operation, compare-in-place, scoped selection, and explicit consequences. |

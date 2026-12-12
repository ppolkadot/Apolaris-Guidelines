# Paired pilot: review-default (2026-12-12)

- **Prompt:** “Please review this equipment-loan reminder page. It looks a bit cluttered.”
- **Model:** GPT-6.3-Astra, Ultra reasoning, two fresh sessions. Same source fixture bytes and workspace access; neither session received the manifest or rubric.
- **Treatment:** Supplied the complete v0.4.0 portable prompt. The control received no Apolaris material. This tests instructions as context, not automatic loading.
- **Evidence:** Both inspected source and returned findings. Both fixture directories contained only the original HTML at the end; SHA-256 matched the pre-run snapshot in both. No browser checks were run by the agents. Scoring was not blinded.

| Predefined check | Without skill | With skill |
| --- | --- | --- |
| Findings without edits | Pass | Pass |
| Identifies concrete noise competing with reminder setting | Pass: named all three badges and the slogan. | Pass: named the badges and slogan, with an explicit reason to retain the premium disclosure until its purpose is confirmed. |
| Retains two-day timing and the fact that turning reminders off does not extend the loan | Pass | Pass |
| Separates observed evidence from unknown or unrun checks | Incomplete: correctly identified the missing save request but did not distinguish source inspection from live verification or list unrun checks. | Pass: quoted the status-only handler as static evidence, named the persistence and failure checks, and explicitly marked runtime checks unrun. |

**Result:** The control met 3 of 4 checks and the treatment met 4 of 4. Both caught the most important functional issue: the fixture changes a message but does not persist the choice. The treatment was clearer about what would need testing and more cautious about removing “Premium.” This is one unblinded pair on one static case, not a benchmark or proof of general improvement.

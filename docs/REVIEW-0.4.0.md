# Consolidated review of v0.3.2

| Finding | Decision in v0.4.0 |
| --- | --- |
| Ledger taught one incident answer | Replaced it with an unrelated hiking kiosk example. |
| Pre-solved fixtures and audit criteria | Removed answer copy, kept factual evidence in separate inputs, planted label issues, and scored what the report identifies, preserves or verifies. |
| Review default and edit coverage | Added a source review with no mode in the user prompt, and a second implementation case exercising checkout retry. |
| Discovery prompts were leading | Replaced keyword-heavy prompts with near-misses, including storefront cleanup versus Polaris API work and standalone theming/accessibility work. |
| MIT and portable installation | Added identical license notices at root and in the copied skill. Linked media and trademarks remain third-party. |
| Screenshot and fixture noise | Recaptured product-only upload state and removed unrelated fixture CSS and unused handlers. |
| No paired pilot | Ran one same-model pair with the portable instructions on the treatment only. See [results](../evals/results/2026-12-12-review-default.md). |
| Packaging maintenance | Renamed the skill graph test, decoupled npm version checks, checked the compatibility matrix against official sources, and guarded its paths and links offline. |
| Custom eval format | Kept a documented vendor-neutral format. A runner-specific adapter is unnecessary for the manual suite and is not presented as supported. |
| Our additional findings: answer key exposure, editable audit guard, loose input schema, unchecked references | Use fixture-only directories and an external snapshot checker; validate manifest enums, unique inputs and PNG-only scope; reject Markdown reference definitions in installable files rather than silently overlooking them. |

Native discovery, full suite behavior and every IDE install still need separate live tests. The package checks are not measures of design quality.

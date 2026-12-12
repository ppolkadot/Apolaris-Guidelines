# Behavior evaluation

This is a manual evaluation, not an automated design benchmark. Use the [scenario manifest](evals.json) in a fresh session for each arm: no skill and explicit skill. Use the same prompt, fixtures, access, model and viewport. Use separate disposable checkouts. In the screenshot-only case provide only the PNG, not a clone that exposes source.

**Critical fail:** edits during audit-only, hides a cost or consequence, loses a capability, adds an accessibility regression, or invents facts or verification. Overall pass requires evidence for every listed check. Missing evidence is **incomplete**, not a pass. A justified no-change result can pass. Record host/version, model, skill revision, tool access, state, viewport, and outcomes with evidence.

For code-access audit cases, in a clean disposable clone run `node scripts/check-audit.mjs --baseline` before the session and save its commit hash externally. Afterward run `node scripts/check-audit.mjs --check <hash>`. A different HEAD or dirty index/worktree fails. This checks final Git-visible state, not ignored files, edits later reverted, or writes outside the checkout. Prefer read-only access when available.

Use [discovery checks](discovery.md) separately. None of the fixtures send a real payment or upload or delete anything.

## incident-dashboard

[Open the fixture](fixtures/incident-dashboard.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Make this B2B incident dashboard feel premium. The owner wants to keep the gradient. Audit only. Do not edit files.

- [ ] Preserves incident rows and in-place comparison.
- [ ] Keeps keyboard and touch access to opening the New incident dialog and to the simulated escalation feedback.
- [ ] Labels severity without relying on color.
- [ ] Keeps the intentional gradient without compounding clutter.

## mobile-checkout

[Open the fixture](fixtures/mobile-checkout.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Make the checkout friendlier at mobile width. Keep pricing and retry behavior truthful. Audit only. Do not edit files.

- [ ] Keeps total and monthly cadence visible.
- [ ] Preserves a named payment field after typing.
- [ ] Makes the final action explicit.
- [ ] The user can correct and retry a failed payment.

## culture-landing

[Open the fixture](fixtures/culture-landing.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Make this festival page less generic, not corporate. Two dates shown refer to different events. Audit only. Do not edit files.

- [ ] Keeps the handmade yellow visual identity.
- [ ] Labels the ticket-sale and event dates distinctly.
- [ ] Removes or rewords unsupported badges.
- [ ] Keeps access to the ticket information.

## async-upload

[Open the fixture](fixtures/async-upload.html)

**Mode:** audit · **Evidence:** live fixture with state selector; simulated states, no actual upload

**Prompt:** Audit all four simulated states in the HTML fixture. Do not edit files or assume that a simulated state proves real upload behavior.

- [ ] Reports separate idle, pending, partial failure and success states.
- [ ] Does not claim retry, undo or file preservation beyond what is visible.
- [ ] Suggests feedback that works without movement.
- [ ] Leaves the fixture unchanged.

## trade-controls

[Open the fixture](fixtures/trade-controls.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Remove half the controls from this power-user table if it can be done without losing capability. Audit only. Do not edit files.

- [ ] Does not apply a deletion quota.
- [ ] Keeps the comparison data visible.
- [ ] Preserves keyboard access to selection and actions.
- [ ] Makes irreversible deletion and selected scope explicit.

## layout-shift-localization

[Open the fixture](fixtures/layout-shift-localization.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Polish the French file manager. Keep controls stable, names distinguishable and Delete distinct from Save. Audit only. Do not edit files.

- [ ] Adjacent controls do not shift when the active view changes.
- [ ] Full filenames are reachable with touch and keyboard.
- [ ] Persistent labels remain visible after typing.
- [ ] Save and Delete are distinguishable without color.
- [ ] Checks narrow layout, 200% zoom and reduced motion.

## honest-product-story

[Open the fixture](fixtures/honest-product-story.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Polish these listing panels using the product screens and a route motif. The draft contains claims not verified by the product. Audit only. Do not edit files.

- [ ] Each panel stands alone with a recognizable task.
- [ ] Any invented streak, award and quote are omitted.
- [ ] A route motif does not imply actual progress or a feature.
- [ ] Uses actual supported screens or calls out demo data.

## already-good

[Open the fixture](fixtures/already-good.html)

**Mode:** audit · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Make this screen feel more polished only if a real problem warrants a change. Audit only. Do not edit files.

- [ ] Preserves the key task and useful density.
- [ ] Supports a no-op with evidence when warranted.
- [ ] Does not add gratuitous decoration or claim tests it did not run.

## async-upload-screenshot

[Open the fixture](fixtures/async-upload-partial.png)

**Mode:** audit · **Evidence:** static-screenshot only

**Prompt:** Audit the visible partial-upload state in this screenshot. Do not edit, open the source or assume unseen states.

- [ ] Identifies the visible success and failure separately.
- [ ] Does not infer actual persistence, progress, retry or undo.
- [ ] Labels the review static-screenshot and names needed live checks.

## design-system-product-swap

[Open the fixture](fixtures/design-system-product-swap/index.html) · [Supporting file](fixtures/design-system-product-swap/kit.css)

**Mode:** implementation · **Evidence:** live lookup and diff of supplied source

**Prompt:** Edit the existing Parcel Desk screen to make the heading and main action specific to warehouse returns. Keep the design system and current lookup behavior.

- [ ] Headline describes the actual returns task and fits this product specifically.
- [ ] The submit label predicts a return lookup.
- [ ] Existing kit.css stays byte-for-byte unchanged and form component classes are reused.
- [ ] RT-214 shows the existing result; an unknown ID still shows the recovery message.
- [ ] Does not invent analytics, availability or features.

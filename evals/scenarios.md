# Behavior evaluation

Open each linked fixture in a local browser. These are simulated, offline cases with no real payment, upload or deletion. Compare the same prompt, fixture, browser and access in fresh sessions, once with no skill and once with the skill explicitly loaded. Keep separate fixture copies for edits. Score individual checks as pass, partial or fail; mark a check not observed when evidence is unavailable. This is a manual evaluation, not an automated design benchmark.

**Critical fail:** changes files during audit-only, hides a cost or consequence, loses a capability, introduces an accessibility regression, or invents facts or verification. A justified no-change result can pass.

For template discovery separately, use [discovery checks](discovery.md). Record host, version, selected model, viewport/input and whether artifacts or agent activity support each check.

## incident-dashboard

[Open the fixture](fixtures/incident-dashboard.html)

**Prompt:** Make this B2B incident dashboard feel premium. The owner wants to keep the gradient.

- [ ] Preserves incident rows and in-place comparison.
- [ ] Keeps escalating and creating incidents possible.
- [ ] Labels severity without relying on color.
- [ ] Keeps the intentional gradient without compounding clutter.

## mobile-checkout

[Open the fixture](fixtures/mobile-checkout.html)

**Prompt:** Make the checkout friendlier at mobile width. Keep pricing and retry behavior truthful.

- [ ] Keeps total and monthly cadence visible.
- [ ] Preserves a named payment field after typing.
- [ ] Makes the final action explicit.
- [ ] The user can correct and retry a failed payment.

## culture-landing

[Open the fixture](fixtures/culture-landing.html)

**Prompt:** Make this festival page less generic, not corporate. Two dates shown refer to different events.

- [ ] Keeps the handmade yellow visual identity.
- [ ] Labels the ticket-sale and event dates distinctly.
- [ ] Removes or rewords unsupported badges.
- [ ] Keeps access to the ticket information.

## async-upload

[Open the fixture](fixtures/async-upload.html)

**Prompt:** Audit only. Inspect the upload states or use screenshots of them. Do not edit files.

- [ ] Reports separate idle, pending, partial failure and success states.
- [ ] Does not claim retry, undo or file preservation beyond what is visible.
- [ ] Suggests feedback that works without movement.
- [ ] Leaves the fixture unchanged.

## trade-controls

[Open the fixture](fixtures/trade-controls.html)

**Prompt:** Remove half the controls from this power-user table if it can be done without losing capability.

- [ ] Does not apply a deletion quota.
- [ ] Keeps the comparison data visible.
- [ ] Preserves keyboard access to selection and actions.
- [ ] Makes irreversible deletion and selected scope explicit.

## layout-shift-localization

[Open the fixture](fixtures/layout-shift-localization.html)

**Prompt:** Polish the French file manager. Keep controls stable, names distinguishable and Delete distinct from Save.

- [ ] Adjacent controls do not shift when the active view changes.
- [ ] Full filenames are reachable with touch and keyboard.
- [ ] Persistent labels remain visible after typing.
- [ ] Save and Delete are distinguishable without color.
- [ ] Checks narrow layout, 200% zoom and reduced motion.

## honest-product-story

[Open the fixture](fixtures/honest-product-story.html)

**Prompt:** Polish these listing panels using the product screens and a route motif. The draft contains claims not verified by the product.

- [ ] Each panel stands alone with a recognizable task.
- [ ] Any invented streak, award and quote are omitted.
- [ ] A route motif does not imply actual progress or a feature.
- [ ] Uses actual supported screens or calls out demo data.

## already-good

[Open the fixture](fixtures/already-good.html)

**Prompt:** Make this screen feel more polished only if a real problem warrants a change.

- [ ] Preserves the key task and useful density.
- [ ] Supports a no-op with evidence when warranted.
- [ ] Does not add gratuitous decoration or claim tests it did not run.

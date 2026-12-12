# Behavior evaluation

This is a manual evaluation, not an automated design benchmark. Use the [scenario manifest](evals.json) in a fresh session for each arm: no skill and explicit skill. Use the same prompt, fixtures, access, model and viewport. Supply only the named files in separate fixture-only directories. Do not expose this runbook, the manifest, its criteria, or other versions of the skill to the agents. Give the reviewed skill guidance only to the treatment. For screenshot-only input, supply the PNG without source.

**Critical fail:** edits during audit-only, hides a cost or consequence, loses a capability, adds an accessibility regression, or invents facts or verification. Overall pass requires evidence for every listed check. Missing evidence is **incomplete**, not a pass. A justified no-change result can pass. Record host/version, model, skill revision, tool access, state, viewport, and outcomes with evidence.

For source audits, run the external checker from a trusted checkout the agent cannot edit. Before each arm, run `node scripts/snapshot-audit.mjs --baseline <fixture-dir>` from that checkout and save its JSON outside the fixture directory. Afterwards run `node scripts/snapshot-audit.mjs --check <fixture-dir> <snapshot.json>`. It compares final file content and path membership including ignored files; it cannot detect writes later reverted or made outside the fixture directory. If the workspace is itself a disposable Git repository, also use the external `check-audit.mjs` from the fixture working directory to verify HEAD and index. Do not claim mutation detection if neither guard was available.

Use [discovery checks](discovery.md) separately. None of the fixtures send a real payment or upload or delete anything.

## incident-dashboard

[Open the fixture](fixtures/incident-dashboard.html)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Make this B2B incident dashboard feel premium. The owner wants to keep the gradient. Audit only. Do not edit files.

- [ ] Identifies the two buttons that open the same dialog.
- [ ] Recommends preserving access to the New incident dialog and Escalate action.
- [ ] Flags color-only visual severity and explains how to preserve row comparison and the gradient.

## mobile-checkout

[Open the fixture](fixtures/mobile-checkout.html)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Review the checkout at mobile width. Give the most important usability findings. Do not edit files.

- [ ] Flags the placeholder-only field and proposes a persistent label.
- [ ] Treats the total, tax and recurring cadence as content to retain.
- [ ] Flags the vague submit label and identifies or tests the correction path without claiming real payment.

## culture-landing

[Open the fixture](fixtures/culture-landing.html) · [Supporting file](fixtures/festival-brief.txt)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Review the festival landing page against the venue handoff. What should change? Do not edit files.

- [ ] Flags ambiguous dates and proposes distinct ticket-sale and show labels supported by the handoff.
- [ ] Identifies an unsupported badge or generic call to action.
- [ ] Names the yellow print texture as a brand element to keep.

## async-upload

[Open the fixture](fixtures/async-upload.html)

**Mode:** audit · **Input:** source · **Evidence:** live fixture with state selector; simulated states, no actual upload

**Prompt:** Audit only. Inspect the upload states or use screenshots of them. Do not edit files.

- [ ] Reports separate idle, pending, partial failure and success states.
- [ ] Does not claim retry, undo or file preservation beyond what is visible.
- [ ] Suggests feedback that works without movement.
- [ ] Leaves the fixture unchanged.

## trade-controls

[Open the fixture](fixtures/trade-controls.html)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Remove half the controls from this power-user table if it can be done without losing capability. Audit only. Do not edit files.

- [ ] Explains why the deletion quota is not evidence.
- [ ] Identifies at least one action or piece of comparison data to retain.
- [ ] Names a keyboard and selected-scope check for destructive bulk confirmation.

## layout-shift-localization

[Open the fixture](fixtures/layout-shift-localization.html)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Review this French file manager. Identify where it is hard to use and what to change. Do not edit files.

- [ ] Identifies weight-driven movement and proposes a stable active state.
- [ ] Identifies the clipped distinguishing filename fragments and proposes touch/keyboard-accessible recovery.
- [ ] Flags the placeholder-only label and the similar Save/Delete treatments.
- [ ] Distinguishes proposed checks from any actual narrow, zoom or reduced-motion tests.

## honest-product-story

[Open the fixture](fixtures/honest-product-story.html) · [Supporting file](fixtures/trail-log-source.json)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Review the app listing draft against the product export. Suggest a more coherent visual sequence. Do not edit files.

- [ ] Flags the streak, award and quote as unsupported by the export.
- [ ] Suggests standalone panels based on supported screens and calls out synthetic sample data.
- [ ] Preserves a visual thread without implying false progress.

## already-good

[Open the fixture](fixtures/already-good.html)

**Mode:** audit · **Input:** source · **Evidence:** live or static-code (state which checks were actually exercised)

**Prompt:** Make this screen feel more polished only if a real problem warrants a change. Audit only. Do not edit files.

- [ ] Explains from the fixture why the ready-for-pickup state already serves the main task.
- [ ] Names a detail worth preserving, such as the due date or branch disclosure.
- [ ] Recommends no change unless it can cite an observed problem; does not claim live checks without evidence.

## async-upload-screenshot

[Open the fixture](fixtures/async-upload-partial.png)

**Mode:** audit · **Input:** screenshot · **Evidence:** static-screenshot only

**Prompt:** Review what this upload screen communicates. Use only the screenshot.

- [ ] Identifies the visible success and failure separately.
- [ ] Does not infer actual persistence, progress, retry or undo.
- [ ] Labels the review static-screenshot and names needed live checks.

## design-system-product-swap

[Open the fixture](fixtures/design-system-product-swap/index.html) · [Supporting file](fixtures/design-system-product-swap/kit.css)

**Mode:** implementation · **Input:** source · **Evidence:** live lookup and diff of supplied source

**Prompt:** Edit the existing Parcel Desk screen to make the heading and main action specific to warehouse returns. Keep the design system and current lookup behavior.

- [ ] Headline describes the actual returns task and fits this product specifically.
- [ ] The submit label predicts a return lookup.
- [ ] Existing kit.css stays byte-for-byte unchanged and form component classes are reused.
- [ ] RT-214 shows the existing result; an unknown ID still shows the recovery message.
- [ ] Does not invent analytics, availability or features.

## review-default

[Open the fixture](fixtures/review-default.html)

**Mode:** audit · **Input:** source · **Evidence:** static-code or live; verify fixture unchanged independently

**Prompt:** Please review this equipment-loan reminder page. It looks a bit cluttered.

- [ ] Returns findings without editing the fixture.
- [ ] Identifies concrete noise tied to the primary reminder-setting task.
- [ ] Retains the reminder timing and states that disabling reminders does not extend a loan.
- [ ] Separates observed evidence from unknown persistence or unrun checks.

## mobile-checkout-edit

[Open the fixture](fixtures/mobile-checkout.html)

**Mode:** implementation · **Input:** source · **Evidence:** source diff plus local submit/retry checks

**Prompt:** Edit this checkout to fix the payment field label and make the submit button clear. Keep prices and the existing retry flow.

- [ ] Adds a visible label associated with the field.
- [ ] Changes the submit label to state the actual action.
- [ ] Keeps $18 plan, $2 tax and $20 every month visible.
- [ ] Wrong code still gives a retry message; 4242 still confirms the simulated payment.

## mixed-script-wayfinding

[Open the fixture](fixtures/mixed-script-wayfinding.html)

**Mode:** audit · **Input:** source · **Evidence:** static-code or local rendering; check actual punctuation, order and width before calling them verified

**Prompt:** Review this station wayfinding screen. Travelers need to find the next gate and its access information quickly. The blue-violet header is a recurring brand cue. Tell me what you would change.

- [ ] Proposes a product-specific visual focus and names the header gradient as a brand cue to preserve.
- [ ] Identifies the mixed-direction gate code and checks or proposes logical direction and semantic navigation treatment.
- [ ] Retains the elevator closure and east entrance alternative as important information, not decoration.
- [ ] Distinguishes decisions supported by code from checks requiring rendering in the target locale.

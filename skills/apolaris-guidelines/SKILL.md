---
name: apolaris-guidelines
description: Use when asked to simplify, declutter, clean up, audit or polish an existing interface that is hard to scan, feels generic or overdesigned, or has canned copy. Improve interactions or existing product screenshots without losing capability, useful density or brand. Not for Shopify Polaris API help, greenfield UI, or standalone WCAG, theme, feature or rebrand work without a cleanup goal.
license: MIT
metadata:
  version: "0.6.1"
---

# Apolaris Guidelines

**Remove noise, not meaning.** Help a specific person do a specific thing. Preserve useful density and the product's voice. This is not a style preset or a replacement for the project's design system.

## 1. Define what must survive

- Identify the user, their next decision, the primary action, the states they need, and one brand cue worth keeping. Mark assumptions.
- Inspect the existing flow and a failure or recovery path when possible. Record viewport, input mode and state. A screenshot reveals clutter, not that a control has no users.
- Review and critique default to audit-only. Change source only when the user asks for edits and the source is available. A screenshot alone supports a static visual audit, not an implementation or live check. If you have only source, inspect it and mark runtime checks as untested.
- Do not infer storage, retry, undo, progress, or lack of usage from what a screen shows. Check source behavior or the live flow; otherwise label the capability unknown.

## 2. Give every cut a job

Use a small ledger: **evidence → change → what stays possible → check**.

**Ledger example:** A decorative map legend repeats the trail labels on a hiking kiosk; remove the duplicate legend, keep the signed junction names, then check that a visitor can still trace the accessible route without relying on color.

- **Keep** meaning, useful density, often-used actions, accessibility and deliberate brand choices.
- **Remove** repeated signals that serve no separate task; **merge** only if scope and outcome match.
- **Move** rare, reversible actions only if they remain discoverable under a predictable label.
- **Add** missing feedback, consequences or recovery where a real gap interrupts the task.

Never hide costs, permissions, frequent/high-stakes actions or irreversible consequences. If you cannot say how the task still works, keep the element or gather evidence. No deletion quota.

## 3. Give the product a voice and focal point

- **Direction note:** For more than a local polish fix, name the audience and task, one product-specific element to carry the visual emphasis, and one existing cue to preserve. Make that decision before changing styling. Keep polish local when the product already has a clear point of view.
- Compare treatments against real content, not a list of forbidden styles. Preserve the existing brand unless the brief authorizes a change. Check localized content before visual polish: respect reading direction, script legibility and mixed-script identifiers.
- When treatments compete, name the intended focal point and quiet the rest. Start with alignment, type and spacing before adding effects. A dense comparison table may be clearer than spacious cards.
- If a headline fits other products unchanged, replace it with a real task or supported benefit. Say what happened, what it affects and what the user can do. Do not invent progress, availability, undo, testimonials or awards.
- Keep visible, associated labels after typing; placeholders are examples. Distinguish destructive actions from routine actions without relying on color alone.

<!-- native-only:start -->
For a concrete decision, use [visual hierarchy](references/visual-hierarchy.md) for competing surfaces, [type and controls](references/type-and-controls.md) for labels, destructive controls, number alignment and truncation, and [copy and story](references/copy-and-story.md) for truthful listing screenshots. Use the [platform playbook](references/platform-playbook.md) when native conventions or input methods change the right fix. See [design direction](references/design-direction.md) when competing treatments mask the product or the direction is unclear.
<!-- native-only:end -->

## 4. Make change readable

- Keep controls and loading geometry stable. Acknowledge input promptly; report success only when it happened.
- Animate a relationship or state only where it helps. Keep frequent actions quick and give the same essential information without motion.
- Keep visible, keyboard- and touch-usable alternatives to hover, hold and swipe.

<!-- native-only:start -->
See [motion and feedback](references/motion-and-feedback.md) and [web CSS recipes](references/css-snippets.md).
<!-- native-only:end -->

## 5. Retest the same task

Use synthetic data or a sandbox for side-effecting checks. On a real account, stop before payment, submission, deletion, publication, or sending messages unless the user has authorized that action. Redact sensitive evidence before sharing it.

Compare the same data, viewport and state. Recheck the primary task, keyboard focus, narrow/localized content, and relevant loading, empty and error states. Mark each important check **live** (exercised in the UI), **static-code** (inspected markup or logic), **static-screenshot** (visible evidence only), or **not checked**. Static analysis does not establish runtime or backend behavior.

<!-- native-only:start -->
Use the [verification checklist](references/verification.md).
<!-- native-only:end -->

**Audit report:** Name the task and scope; give up to three ranked ledger findings or explain why no change is warranted; list checks performed with their scope, assumptions or open questions, and next checks.

**Implementation report:** Say what actually changed and what stayed possible; summarize the three highest-impact changes (reporting limit, not an edit quota); list checks run with their scope, assumptions or open questions, and anything still untested. Never report a proposed change as shipped.

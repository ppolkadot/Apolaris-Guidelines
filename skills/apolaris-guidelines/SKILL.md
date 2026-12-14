---
name: apolaris-guidelines
description: Use when an existing web, mobile, desktop or shared component UI is hard to scan, feels AI-generated, or needs to be simplified, decluttered, cleaned up or made to feel more premium without losing useful density, capabilities or brand. Also covers clarifying visual direction, product copy and existing listing screenshots. Not for Shopify Polaris API help, greenfield UI, or standalone accessibility conformance, theme, feature or rebrand work without an interface-cleanup goal.
license: MIT
metadata:
  version: "0.7.0"
---

# Apolaris Guidelines

**Remove noise, not meaning.** Help a specific person do a specific thing. Preserve useful density and the product's voice. This is not a style preset or a replacement for the project's design system.

## 1. Define what must survive

- Before interacting, use synthetic data or a sandbox for side-effecting checks. On a real account, stop before payment, submission, deletion, publication, or sending messages unless the user has explicitly authorized that action. Redact sensitive evidence before sharing it.
- Reviews, critique and requests for suggestions are audit-only. A direct request to change a named interface can authorize relevant source edits. If it is unclear whether the user wants edits, give a read-only proposal first. A screenshot alone supports a static visual audit, not implementation or live verification.
- Identify the user, their next decision, the primary action, the states they need, and a brand cue worth keeping. For changes beyond local polish, write a short direction note naming the product material that should carry the emphasis. Mark assumptions.
- Inspect the existing flow and a failure or recovery path when possible. Record viewport, input mode and state. A screenshot reveals clutter, not that a control has no users.
- Do not infer storage, retry, undo, progress, or lack of usage from what a screen shows. Check source behavior or the live flow; otherwise label the capability unknown.

<!-- native-only:start -->
See the [platform playbook](references/platform-playbook.md) for native conventions and input methods, and [design direction](references/design-direction.md) to scope broader changes.
<!-- native-only:end -->

## 2. Give every cut a job

Use a small ledger: **evidence → change → what stays possible → check**.

**Ledger example:** A decorative map legend repeats the trail labels on a hiking kiosk; remove the duplicate legend, keep the signed junction names, then check that a visitor can still trace the accessible route without relying on color.

- **Keep** meaning, useful density, often-used actions, accessibility and deliberate brand choices.
- **Remove** repeated signals that serve no separate task; **merge** only if scope and outcome match.
- **Move** rare, reversible actions only if they remain discoverable under a predictable label.
- **Add** missing feedback, consequences or recovery where a real gap interrupts the task.

Never hide costs, permissions, frequent/high-stakes actions or irreversible consequences. If you cannot say how the task still works, keep the element or gather evidence. No deletion quota.

## 3. Make the hierarchy and copy specific

- Compare treatments against real content, not a list of forbidden styles. Preserve the existing brand unless the brief authorizes a change.
- Check localized content before visual polish: use the right reading direction, keep mixed-script IDs legible, and check real line breaks and font fallback for the target script.
- Keep meaningful numeric precision and label units and comparison baselines.
- When treatments compete, name the intended focal point and quiet the rest. Start with alignment, type and spacing before adding effects. A dense comparison table may be clearer than spacious cards.
- If a headline fits other products unchanged, replace it with a real task or supported benefit. Say what happened, what it affects and what the user can do. Do not invent progress, availability, undo, testimonials or awards.
- Keep visible, associated labels after typing; placeholders are examples. Distinguish destructive actions from routine actions without relying on color alone.

<!-- native-only:start -->
For a concrete decision, use [visual hierarchy](references/visual-hierarchy.md) for competing surfaces, [type and controls](references/type-and-controls.md) for labels, destructive controls, menu size, number alignment and truncation, and [copy and story](references/copy-and-story.md) for truthful listing screenshots. See [localization and numbers](references/localization.md) for RTL, CJK and comparisons.
<!-- native-only:end -->

## 4. Make change readable

- Keep controls and loading geometry stable. Acknowledge input promptly; report success only when it happened.
- Animate a relationship or state only where it helps. Keep frequent actions quick, never make people wait for a transition, and give the same essential information without motion. Remove decorative motion that competes with the task, and honor the system's reduced-motion setting.
- Keep visible, keyboard- and touch-usable alternatives to hover, hold and swipe.

<!-- native-only:start -->
When the interface animates or feels slow, read [motion and feedback](references/motion-and-feedback.md) first. Read [motion craft](references/motion-craft.md) before tuning timing or platform code, and the [web motion recipes](references/web-motion.md) before editing web motion. For stable layout CSS, see the [web CSS recipes](references/css-snippets.md).
<!-- native-only:end -->

## 5. Retest the same task

Keep checks within the live-account boundary in step 1.

Compare the same data, viewport and state. Recheck the primary task, keyboard focus, narrow/localized content, and relevant loading, empty and error states. Mark each important check **live** (exercised in the UI), **static-code** (inspected markup or logic), **static-screenshot** (visible evidence only), or **not checked**. Static analysis does not establish runtime or backend behavior.

<!-- native-only:start -->
Use the [verification checklist](references/verification.md).
<!-- native-only:end -->

**Audit report:** Name the task and scope; summarize up to three highest-impact ledger findings, then list any remaining actionable findings or explain why no change is warranted; list checks performed with their scope, assumptions or open questions, and next checks.

**Implementation report:** Say what actually changed and what stayed possible; summarize the three highest-impact changes (reporting limit, not an edit quota); list checks run with their scope, assumptions or open questions, and anything still untested. Never report a proposed change as shipped.

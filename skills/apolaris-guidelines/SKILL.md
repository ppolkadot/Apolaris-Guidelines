---
name: apolaris-guidelines
description: Use when refining an existing interface to feel clearer, friendlier, more premium, or less generic and AI-generated. Audit or remove UI bloat, polish interactions, rewrite canned copy, or improve an existing product's listing screenshots. Account for what each cut did so capability and brand survive. Not for Shopify Polaris or new interfaces from scratch.
metadata:
  version: "0.3.0"
---

# Apolaris Guidelines

**Remove noise, not meaning.** Help a specific person do a specific thing. Preserve useful density and the product's voice. This is not a style preset or a replacement for the project's design system.

## 1. Define what must survive

- Identify the user, their next decision, the primary action, the states they need, and one brand cue worth keeping. Mark assumptions.
- Inspect the existing flow and a failure or recovery path when possible. Record viewport, input mode and state. A screenshot reveals clutter, not that a control has no users.
- Audit-only means no edits. If asked to implement, reuse existing components and work within the scope the user authorized.

## 2. Give every cut a job

Use a small ledger: **evidence → change → what stays possible → check**.

**Ledger example:** A second “New incident” below the metrics competes with the identical header action → remove the duplicate → operators still create incidents from the header, including on narrow screens → open the form with keyboard and touch at both widths.

- **Keep** meaning, useful density, often-used actions, accessibility and deliberate brand choices.
- **Remove** repeated signals that serve no separate task; **merge** only if scope and outcome match.
- **Move** rare, reversible actions only if they remain discoverable under a predictable label.
- **Add** missing feedback, consequences or recovery where a real gap interrupts the task.

Never hide costs, permissions, frequent/high-stakes actions or irreversible consequences. If you cannot say how the task still works, keep the element or gather evidence. No deletion quota.

## 3. Give the product a voice and focal point

- When treatments compete, name the intended focal point and quiet the rest. Start with alignment, type and spacing before adding effects. A dense comparison table may be clearer than spacious cards.
- If a headline fits other products unchanged, replace it with a real task or supported benefit. Say what happened, what it affects and what the user can do. Do not invent progress, availability, undo, testimonials or awards.
- For a concrete decision, see [visual hierarchy](references/visual-hierarchy.md), [type and controls](references/type-and-controls.md), or [copy and story](references/copy-and-story.md).

## 4. Make change readable

- Keep controls and loading geometry stable. Acknowledge input promptly; report success only when it happened.
- Animate a relationship or state only where it helps. Keep frequent actions quick and give the same essential information without motion.
- Keep visible, keyboard- and touch-usable alternatives to hover, hold and swipe. See [motion and feedback](references/motion-and-feedback.md); for measured web fixes, see [CSS recipes](references/css-snippets.md).

## 5. Retest the same task

Compare the same data, viewport and state. Recheck the primary task, keyboard focus, narrow/localized content, and relevant loading, empty and error states. Use the [verification checklist](references/verification.md). Say when review was static and what remains untested.

**Audit report:** Name the task and scope; give up to three ranked ledger findings or explain why no change is warranted; list checks performed, evidence limits and next checks.

**Implementation report:** Say what actually changed and what stayed possible; summarize the three highest-impact changes (reporting limit, not an edit quota); list checks run and anything still untested. Never report a proposed change as shipped.

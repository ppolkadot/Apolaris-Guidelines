---
name: polaris-guidelines
description: Use when reviewing or refining an interface that feels bloated, generic, AI-generated, overdesigned, hard to scan, or full of canned copy, unnecessary decoration, or unclear state changes.
---

# Polaris Guidelines

**Remove noise, not meaning.** A human interface helps a specific person do a specific thing, sounds like the product, and preserves useful density and character. This is not a style preset.

## 1. Define what must survive

- Identify the user, their next decision, the main action, and the states they need to understand. Write down one recognizable brand detail to preserve. If the design brief is thin, infer provisionally from the existing product and state the assumption.
- Inspect the real flow when possible: normal use and one failure or recovery path. Record representative screen, state, viewport, and input modality. A screenshot can establish visual clutter, not that a control has no users.
- Honor audit-only requests. Report findings and proposed changes without editing. In implementation mode, keep the existing design system and components unless the task actually requires replacing them.

## 2. Give every cut a job

Make a small ledger: **evidence → change → what stays possible → check**. Prefer the smallest change that removes the observed friction.

| Choose | When |
| --- | --- |
| **Keep** | It carries brand identity, often-used actions, meaning, accessibility, or useful density. |
| **Remove** | It repeats an existing signal or decorates without helping the task or the brand. |
| **Merge** | Items share scope and outcome; a shared label still makes the result predictable. |
| **Move** | The action is rare, reversible, and still discoverable under a clear label. |
| **Add** | Feedback, consequences, validation, or a recovery path are missing. |

Never hide costs, permissions, irreversible consequences, or frequent/high-stakes actions to make a screen look cleaner. If you cannot say who relied on an element or how their task still works, keep it or gather evidence. A dense comparison table can be cleaner than a deck of spacious cards.

## 3. Give the product a voice and a focal point

- **Product-swap test:** if the same headline fits another product without changing a word, replace it with a real task, benefit supported by evidence, or a clear label. Start with the user's nouns and actions. Use the product's language and tone.
- For a status, say what happened, what is affected, and what the person can do next. Mention saved data, progress, retries, timing, or undo only if supported. Remove unsupported metrics, testimonials, badges, or claims rather than substituting new ones.
- Establish hierarchy with grouped alignment, type, and spacing first. Use color, containers, and motion to reinforce it. Under a crowded design, ask which three treatments all compete for the same attention and which one should win.
- Preserve deliberate expressive choices. A gradient can carry a brand; a grid can aid comparison. Use references for specific decisions, not for copying a whole look. Prefer actual product data, key decisions, and realistic empty states to mock hero dashboards or filler.

## 4. Make change readable

Keep controls stable across state changes; don’t make people wait for motion on frequent actions. Animate a relationship or state, not every element. Use stable loading geometry, visible non-motion feedback, and a reduced-motion equivalent. Preserve keyboard and touch alternatives to hover, swipe, hold, and selection-based actions. Reuse component states rather than introducing an effect system for one screen.

## 5. Verify the same task before and after

Compare the same data, state, and viewport. Check that the user can find the primary action, interpret status without color alone, finish the task, and recover from failure. Exercise keyboard order and visible focus, narrow widths and long localized copy, and relevant empty/loading/error states. Check zoom or reduced motion if the change can affect them. If you cannot run the UI, label the review static and say what still needs a live check. No deletion quota: no change is valid if the task already works.

**Report:** one sentence on what improved; up to three high-value changes; what was preserved; what was verified or remains untested. For audits, use the ledger and rank by impact.

Read the [field guide](references/field-guide.md) for specific visual traps, motion examples, and a browser review checklist. Read [practical polish patterns](references/polish-patterns.md) for typography, hit targets, interaction pacing, or product storytelling.

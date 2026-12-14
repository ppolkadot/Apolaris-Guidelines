# Apolaris Guidelines

**An Agent Skill for making existing interfaces easier to use.**

Give Apolaris a screen or flow that feels cluttered, slow, or generic. It identifies the changes that would help most and shows how to check that people can still complete the task. A dense dashboard can stay dense if every column helps someone make a decision.

## Quick start

Run this in your project to install Apolaris for Codex. You’ll need Node.js with npm, Git, and network access.

```sh
npx --yes skills add ppolkadot/Apolaris-Guidelines --skill apolaris-guidelines --agent codex --copy --yes
```

Open a fresh Codex session, invoke `$apolaris-guidelines`, and give it a screen or source file and a constraint.

> Review this order dashboard. Make it easier to scan while keeping bulk actions and useful columns. Tell me what you’d change and how you’d check it.

Use the [installation guide](INSTALL.md) for the offline scripts and [other supported hosts](COMPATIBILITY.md). In a chat app without skill loading, paste the [portable prompt](PORTABLE-PROMPT.md) alongside your screen or source.

## What an audit looks like

This illustrative finding uses the [sync panel fixture](evals/fixtures/motion-sync-panel.html).

| What the review finds | Proposed change | What stays available | How to check |
| --- | --- | --- | --- |
| Filter changes wait for an animation, and rapid clicks queue more updates. | Show the matching folders immediately and remove the delayed updates. | All, Shared, and Offline filters, folder counts, and sync status. | Switch tabs in quick succession and check that the visible rows always match the active tab. |

Reviews are read-only. Ask directly for edits and name what must stay if you want changes applied. A screenshot supports a visual audit. Keyboard behavior, persistence, and hidden states need source or runtime evidence.

## Where it fits

Use Apolaris on existing web, mobile, and desktop interfaces, shared components, and product listings. It can help clarify hierarchy and copy, tighten loading and error feedback, or reduce distracting motion while preserving useful density and the product’s voice.

## Explore the project

- **Guidance** · [Skill instructions](skills/apolaris-guidelines/SKILL.md), [platform playbook](skills/apolaris-guidelines/references/platform-playbook.md), and [design direction](skills/apolaris-guidelines/references/design-direction.md).
- **Evaluation** · [Scenarios](evals/scenarios.md), [v0.7.0 paired runs](evals/results/2026-12-12-v0.7.0-paired.md), [v0.7.0 discovery](evals/results/2026-12-12-v0.7.0-discovery.md), and [pre-0.8.0 motion and discovery](evals/results/2026-12-14-motion-and-discovery.md). The v0.7.0 runs used two Claude Code models and one run per prompt. The [v0.4.0 pilot](evals/results/2026-12-12-review-default.md) is also available.
- **Changes** · [Changelog](CHANGELOG.md).

No dependencies, accounts, or background processes are installed by the skill. To check the repository itself, run `npm test` with Node.js and Git.

[MIT license](LICENSE). Linked third-party material keeps its own terms.

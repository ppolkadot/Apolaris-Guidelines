# Apolaris Guidelines

**Clean up the interface. Keep what makes it work.**

Apolaris is an Agent Skill for existing interfaces that have gotten noisy, hard to scan, or generic. Give it a screen or a flow and it will explain what to keep, what to change, and how to check that the people using it didn't lose anything.

A busy dashboard doesn't always need fewer controls. It might need fewer things calling for attention. A checkout can lose the marketing copy without losing the recurring price. That's the distinction this skill is for.

## Try it

1. Follow the [installation guide](INSTALL.md) for Claude Code, Codex, or another [supported host](COMPATIBILITY.md).
2. Open the project and select **Apolaris Guidelines**.
3. Give it a real screen and a constraint:

> Review the order dashboard. Make it easier to scan without hiding the bulk actions or useful columns. Tell me what you'd change and how you'd check it.

That gets you an audit, not edits. If you want changes applied, say so and tell it which components or parts of the flow must stay. If your chat app doesn't load skills, paste the [portable prompt](PORTABLE-PROMPT.md) with the screen or source instead.

## Where it fits

Use it on an existing web app, mobile flow, desktop tool, internal dashboard, storefront, design system, or product listing. It works from the interface and platform conventions, not from a preferred framework or aesthetic. Screenshot-only reviews are useful for visible problems; they can't verify saved data, keyboard behavior, or hidden states.

For a new product from scratch, a full rebrand, or a formal accessibility conformance audit, use a tool designed for that job.

## What's inside

- [The skill](skills/apolaris-guidelines/SKILL.md) with [platform notes](skills/apolaris-guidelines/references/platform-playbook.md) and a [design direction guide](skills/apolaris-guidelines/references/design-direction.md).
- [Evaluation cases](evals/scenarios.md) with measured v0.7.0 results: [paired runs with and without the skill](evals/results/2026-12-12-v0.7.0-paired.md) and [skill discovery](evals/results/2026-12-12-v0.7.0-discovery.md). Both used Claude Code with two models and one run per prompt; they are not a cross-tool benchmark. Motion cases and a description comparison were measured again [before 0.8.0](evals/results/2026-12-14-motion-and-discovery.md). The earlier [v0.4.0 pilot](evals/results/2026-12-12-review-default.md) is kept for reference.
- [Changelog](CHANGELOG.md)

No dependencies, accounts, or background processes are installed by the skill. To check the repository itself, run `npm test` with Node.js and Git.

[MIT license](LICENSE). Linked third-party material keeps its own terms.

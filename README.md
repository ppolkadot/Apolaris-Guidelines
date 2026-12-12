# Apolaris Guidelines

Remove noise, not meaning. An agent skill for improving existing interfaces without flattening the product's voice, hiding important information, or breaking the flow.

## Start here

1. Copy the whole [skill folder](skills/apolaris-guidelines) to a supported project folder from the [compatibility guide](COMPATIBILITY.md).
2. Select **Apolaris Guidelines** in your agent, or invoke it by name using that agent's skill picker.
3. Give it a screen or flow and say whether to **audit only** or **implement**.

Example: “Audit the checkout at mobile and desktop widths. Keep the brand and current flow. Don’t edit files. Show the most important changes and how you’d verify them.”

No native skill loader? Paste the [portable prompt](PORTABLE-PROMPT.md) into your chat, app instructions, or API context. This changes the guidance, not the model’s tools or permissions.

## What’s included

- [Skill](skills/apolaris-guidelines/SKILL.md): a decision workflow with task-specific references.
- [Evaluation fixtures](evals/scenarios.md): reproducible, offline browser cases with an observation checklist.
- [Discovery checks](evals/discovery.md): prompts to test whether the agent loads the skill on the right tasks.
- [Changelog](CHANGELOG.md)

Run `npm test` from the repository root (Node 20+; no dependency install). These checks validate package self-containment and evaluation files, not agent behavior. See the [evaluation runbook](evals/scenarios.md) for paired manual runs.

## License

The project and installable skill are [MIT licensed](LICENSE). The license does not grant rights in linked third-party media or trademarks.

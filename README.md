# Polaris Guidelines

An agent skill for cutting UI bloat without flattening the product's personality. It is for existing interfaces that look generic, repeat themselves, or get in the way of the next action.

The rule that matters: before removing anything, name what it did and show how the user can still do it. Polaris prefers a good dense table to five decorative cards, and leaves deliberate brand choices alone.

## Use in Codex

1. Clone or download this repository.
2. Copy the entire [`skills/polaris-guidelines`](skills/polaris-guidelines) folder into your project's `.agents/skills/`.
3. In a Codex session opened on that project, invoke `$polaris-guidelines` and identify the screen or flow to review.

Example: **`$polaris-guidelines` Audit the checkout at mobile and desktop widths. Keep the brand and current flow. Do not edit files. Show the three changes with the most impact and how you would verify them.**

For other Agent Skills-compatible clients, put that same folder in the client's skill directory. This package doesn't install dependencies, change preferences, publish a site, or run on its own.

## What you get

- [SKILL.md](skills/polaris-guidelines/SKILL.md): the decision workflow for audit and implementation.
- [Field guide](skills/polaris-guidelines/references/field-guide.md): examples, craft notes, browser checks.
- [Evaluation scenarios](evals/scenarios.md): repeatable prompts and observable pass/fail criteria.
- Packaging checks: from the repository root, run `node --test tests/packaging.test.mjs` with Node 20+.

The first version is v0.1.0. Packaging checks verify the repo structure and local links; they do not score the quality of an actual UI.

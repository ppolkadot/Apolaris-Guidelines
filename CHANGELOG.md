# Changelog

## Unreleased

- Added a Windows PowerShell and macOS/Linux installer with project and personal installs, release pins, and backups on update or uninstall.
- Expanded motion guidance: choose motion by the signal it explains, with a path that works without motion; match feedback to the length of the wait; remove decorative motion, including motion common in generated interfaces; and honor the reduced-motion setting on each platform.
- Added motion craft: timing, easing, interruption, choreography, spatial continuity, performance, the code that reads the reduced-motion setting on each platform, and how to test motion.
- Added web motion recipes: reveals, loading placeholders, row and dialog entry and exit, a delayed pending indicator, view transitions that settle once the update has run and pass its errors to the caller, scroll-linked effects, pausing offscreen loops, and retrofitting existing motion. The existing reduced-motion override moved into the recipes.
- Added motion audit and edit evaluation cases and motion discovery prompts, and reworded two checks the v0.7.0 grading flagged.
- Moved choice and input guidance to type and controls.
- Added measured results: paired and discovery runs for v0.7.0, and motion cases plus a description comparison before this release. The v0.7.0 description was kept because the revised one showed no gain.

## 0.7.0

- Clarify when to edit, what to preserve, and where to stop on live accounts.
- Improve offline evaluation cases and discovery prompts. Write Unicode-safe snapshot baselines directly from the CLI.
- Check released version pins and documentation links, run the tests from a source ZIP, and clean up temporary install clones.

## 0.6.1

- Packaging and documentation release; no changes to the review workflow.
- Git tags from v0.1.0 through v0.6.1 were repointed on 2026-12-12. Old clones may contain different snapshots and commit IDs. Future fixes will use new tags rather than moving existing ones.

## 0.6.0

- Added a product-led direction note and guidance for sizing polish to actual evidence.
- Added practical RTL and mixed-script checks and guidance for non-Latin typography.
- Added a mixed-script wayfinding evaluation case.

## 0.5.0

- Added a quick start and standalone installation guide for supported hosts.
- Extended review checks for native mobile, desktop, design systems and data-heavy tools.
- Added safe verification boundaries for live accounts and sensitive evidence.

## 0.4.0

- Licensed the project and standalone skill under MIT.
- Improved discovery boundaries and converted audit scoring to observable behaviors.
- Added implicit-audit and checkout implementation cases; cleaned the synthetic fixtures.
- Isolated evaluation inputs, validated manifests and added external fixture snapshots.
- Recorded a paired static-code pilot; it does not measure automatic discovery.

## 0.3.2

- Made the fixture check tolerate Windows CRLF checkouts.

## 0.3.1

- Clarified audit scope, evidence levels, visible labels and destructive actions.
- Added a design-system and product-copy fixture plus screenshot-only evidence.
- Added structured eval manifests, a Git audit gate and package self-containment checks.

## 0.3.0

- Renamed the project and skill to Apolaris Guidelines.
- Added documented integrations and a standalone prompt.
- Clarified when to select the skill and how audit and implementation reports differ.
- Split the reference material by task.
- Added web CSS recipes, eight offline fixtures, and manual discovery checks.

## 0.2.0

Added a polish reference and two manual evaluation scenarios.

## 0.1.0

Introduced the original UI review skill and decision ledger.

# Design direction without a redesign by default

Use this when a screen needs a point of view, not just spacing or label fixes.

## Choose the amount of change

| Evidence | Act on it |
| --- | --- |
| The task reads clearly and the visual language already fits | Keep it. Name what works and stop unless a real issue warrants work. |
| A few patterns weaken the design | Tighten those patterns where they occur; leave the layout, interaction and brand system alone. When the same defect repeats, consider fixing the shared pattern and check another consumer before broadening the change. |
| Multiple layers compete and the product itself is hard to recognize | Propose a short direction before editing. Confirm a new look if it changes the agreed brand or scope. |

## Write a direction note

Name the user's decision, the product material that actually helps make it, and the existing cue worth keeping. Decide which supporting surfaces should recede. For a train-dispatch screen, the live timetable may deserve the strongest hierarchy while the toolbar stays understated; this doesn't require making track closures or emergency actions quieter. On a portfolio, an original photograph can carry the expression. Don't add an ornamental hero to an interface whose job is quick comparison.

In numerical interfaces, give any change a known comparison period and baseline. Preserve meaningful precision and distinguish percentage points from relative change. Visually quiet controls still need separate focus, selected, current and disabled states.

Work by cause, not by a fixed checklist. First fix blockers such as unstable layout and broken reading direction. Then settle hierarchy and copy against real content, apply project tokens and component states, and only then consider optional media or motion. Skip passes that don't solve an observed problem. Preserve the same task, data, settings and failure path when comparing before and after. Apply [safe verification](verification.md).

Prefer existing product views, real permissioned material, or clearly labeled synthetic examples. Don't infer product features from a mockup. A URL alone supports inspection, not a silent site copy or deployment. A screenshot is static evidence, not executable source. Adding services, generated assets, or a recording is a separate, optional task; the skill does not fetch, upload, generate, or publish media by default.

## Direction and script come first

For RTL interfaces, start from the platform's reading direction, not a visual flip of the whole page. In web projects, set the appropriate `lang` and `dir` and prefer logical layout properties. Mirror navigation symbols only when their meaning depends on direction. Preserve brand marks and symbols that don't encode reading order. Isolate mixed-direction text such as a Latin gate code within an Arabic label, then verify the punctuation and reading order in real content.

For Chinese, Japanese, Korean and other non-Latin scripts, check the actual locale's glyphs, line breaks, fallback fonts, and line height before applying Latin typography choices. Verify a narrow layout with translated labels and mixed numerals or identifiers. Use native equivalents on mobile or desktop rather than importing web CSS assumptions.


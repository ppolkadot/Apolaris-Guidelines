# Field guide

Use this only when the entry point is not enough to decide a concrete UI change.

## When a pattern feels like a template

- **Headings:** a tiny eyebrow, a pill, a repeated italic word, or a numbered section can add context once. They become noise when every section has the same wrapper. Number sequences, not arbitrary sections. Use shared alignment edges to reveal grouping.
- **Surfaces:** try less nesting before changing the palette. Spacing, headers, and dividers can replace redundant cards. Keep containers that show real independent state or make selection and comparison clearer.
- **Color and type:** assign accent color a job (brand, focus, or data distinction). Keep semantic colors distinct and pair them with labels, shapes, or text. Hue consistency, eased gradients, tinted shadows, and hanging punctuation are optional craft moves, not prerequisites. If slashed zero helps dense IDs or code, test the font and locale first.
- **Copy:** punctuation patterns, repeated sentence fragments, and generic adjectives can flatten the brand. Replace them with useful specifics, never an invented claim. Warn in words, not just in red. Use descriptive action labels; keep them compact without truncating essential meaning or shrinking text to fit.
- **Icons and effects:** an arrow can indicate navigation, a dot can communicate real status, and dithering can be a brand texture. Remove repeated arrows, sparkles, shimmer, gradients, left borders, and scroll entrances when they don't earn the attention. Repeated decoration isn't proof that AI made a design.

## Motion with a reason

| Signal | Candidate | Make it work without motion |
| --- | --- | --- |
| Content is pending | A skeleton that reserves final dimensions | Show a readable status; preserve geometry. |
| A step succeeded or failed | A brief status swap, progress change, or check | Keep a status message; use inline errors with instructions. |
| An action belongs to a selection | Toolbar anchored to selected text; stack and count for grouped items | Keep actions reachable without hover or gestures. |
| The last item is gone | Transition into the empty state | State why it is empty and offer the next relevant action. |
| The interface should feel expressive | One restrained reveal, a theme transition, or a brand-specific celebration | Respect reduced motion and never hide the outcome behind the effect. |

Use the platform's standard scroll and focus behavior by default. A swipe or hold must not be the only path. Avoid using shaking or particles alone to show an error or success. For overlapping objects, test fading the group instead of each layer separately. Measure visual smoothness on representative hardware rather than treating a frame-rate number as a guarantee.

## Browser review

1. Capture a baseline with real or representative data. Compare the same state after edits; do not substitute a cleaner mock.
2. Probe first use, no results, loading, retry, failed validation, long labels, unknown values, and destructive actions if relevant. Check the action during slow loading as well as after it.
3. Try keyboard navigation and focus return, a narrow viewport, long localized text, and zoom. Avoid page-level horizontal scroll. A scoped scrollable table can be better than hiding columns users compare. For full-height mobile views, choose stable or dynamic viewport units based on how the layout should react to the browser chrome.
4. Check non-motion cues and reduced motion if animating; keep the brand treatment subordinate to the primary task. For public pages, verify title and share-preview metadata when in scope.


# Verification

1. Capture matching before/after screens with representative data. Compare the same state and viewport rather than substituting a cleaner mock.
2. Run the primary task and a recovery path with synthetic data or in a sandbox. On a live account, stop before side effects you are not authorized to perform. Check initial, empty, pending, error and partial-success states when relevant; check visible costs and consequences before committing any action.
3. Check keyboard order, focus visibility and return, touch, narrow layouts, long localized text and [text resizing](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html). Scoped table scrolling can preserve useful columns better than hiding them.
4. Check meaning without color or motion and test reduced-motion behavior when changing animation. Slow animations down and interrupt them halfway; each must still reach its final state. See [W3C's animation guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) for nonessential motion.
5. Mark static findings as static. Name the browser, viewport, data and states exercised for live checks. Report unsupported checks as untested, not passed.

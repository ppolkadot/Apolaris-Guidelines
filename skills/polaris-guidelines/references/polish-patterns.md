# Practical polish patterns

Use this reference after identifying a friction point. The examples are options to test, not requirements for every interface.

## Read, scan, and act

- For long reading blocks, use the language's reading-start edge and a comfortable measure. Reserve emphasis for the information that needs it. Use spacing above a heading to mark a new group; keep the heading with what follows. Sentence case is a sensible default when it fits the product and language.
- Keep a visible, associated label even when a field has content. Use placeholders for examples, not essential instructions. Use verbs that predict what happens. Separate destructive and routine actions visually and in keyboard order; keep consequences explicit rather than hiding the action.
- Give controls enough hit area and spacing without overlapping neighboring controls. Button padding follows the label, device, and hierarchy. A naturally wrapping label beats clipping it or shrinking the type. On web, use the [WCAG 2.2 target-size criterion](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and the target platform's guidance; aim beyond the minimum when space allows.
- For numbers users compare, align comparable units and use tabular figures where the font and script support them. Test minus signs, amounts with long currency formats, and unknown values; missing data is not zero.
- A restrained hue ramp, subtle tint, or layered shadow is useful only if it improves a real boundary or depth cue. Verify contrast across themes and focus/hover/disabled states; use neutral text if a tint makes it harder to read.

## Keep typography stable when its state changes

- If a heavier active tab shifts neighboring targets, use a stable weight and a separate indicator or reserve room for the widest intended state. If using a separate sizing label, keep it out of the accessibility tree and test wrap, zoom, and translations.
- Let link underlines clear descenders without making links hard to spot. Apply font-dependent optical trimming only as an enhancement; keep the ordinary line-height and padding fallback. Check accents, non-Latin scripts, superscripts, and zoom. Fluid headings need readable, scalable bounds, not viewport-only sizing.
- Use the actual language tag for automatic hyphenation and locale-appropriate punctuation. Use typography choices on prose, not a blanket transform over code, exact filenames, identifiers, or pasted values.
- For long filenames, preserve the extension if it helps identify type and keep the whole name available to sighted and assistive users through keyboard- and touch-usable reveal or copy. An ellipsis is not a substitute for access to the full name. Clamp optional teasers only when the full text remains reachable; never clamp warnings, prices, input labels, or unique labels the user needs.

## Make feedback immediate; keep frequent actions quiet

- Separate **input acknowledgment** (show that the click or keystroke landed) from **completion** (show that the real operation happened). For a slow or unknown task, communicate its actual state and supported recovery; never simulate progress.
- Stage one focal change, use believable acceleration or settling only if it communicates continuity, and keep repeated interactions close to instant. Reserve a flourish for infrequent moments where it reinforces a real result. Every essential cue must work without movement. Tune and verify on the actual device, including reduced motion.
- Treat short timing numbers, choice counts, and memory-capacity slogans as prompts to test, not pass/fail rules. Reduce competing choices without burying expert actions. Start from the platform convention and depart only to improve a demonstrated task. Accept unambiguous input variants; do not silently reinterpret ambiguous data or weaken validation.

## Tell a true product story

For onboarding, feature tours, and listing pages, choose a believable task the user recognizes. Show an actual product state and what the person can do next. A visual thread across screenshots can give the story continuity; it must not imply real progress or urgency where none exists. Use authentic user language without inventing a quotation or testimonial. Independently verify awards, dates, and metrics before using them. Visual polish is not evidence of reliability.


See W3C's guidance on [text resizing](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) when evaluating changes.

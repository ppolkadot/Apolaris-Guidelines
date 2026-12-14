# Motion and feedback

## Feedback comes first

- Distinguish input acknowledgment from completion. For unknown progress, describe the real state instead of making up a percentage. For partial failure, say what succeeded and how to recover if recovery exists.
- Check each action while it is still loading, not only after it finishes. A celebration must not delay the next action.
- Match feedback to the wait. Under about 0.1 s, the result itself is the feedback. Up to about 1 s, acknowledge the input and keep the layout still. Beyond about 1 s, show that work is in progress. Beyond about 10 s, show determinate progress when it is known, let people keep working, and offer a safe way to cancel.
- Delay a pending indicator briefly so fast responses never flash one. Once it shows, keep it long enough to read instead of flickering.

## Choose motion by the signal

Animate a state change only when it helps people follow what happened. Start from the signal, pick the smallest candidate, and give every signal a path that works with no motion at all.

| Signal | Candidate | Works without motion |
| --- | --- | --- |
| Content is pending | A placeholder that keeps the final dimensions, with a soft shimmer only while loading is real | A readable pending label; the layout does not move when content arrives |
| A step succeeded or failed | A brief status swap, progress change or check mark | The status message stays; errors are inline and say what to do next |
| An action belongs to a selection | A toolbar anchored to the selection; a stack with a count for grouped items | Actions are reachable by keyboard and touch, without hover, drag or hold |
| Items were added, removed or reordered | Items move to their new place; removing the last item transitions into the empty state | Order and counts are correct at once; the empty state says why and offers the next action |
| The interface should feel expressive | One restrained reveal, a theme transition or a brand-specific celebration for a rare, real result | The outcome is visible immediately and nothing waits on the effect |

## Pacing and feel

- Stage one focal transition at a time and keep the surrounding content still.
- Keep frequent, repeated actions such as tabs, filters, toggles and typing immediate or close to it. Reserve longer or expressive motion for infrequent moments that reinforce a real result.
- Use believable acceleration or settling only when it communicates continuity, such as an object travelling from one place to another. Avoid overshoot on opacity and on text people are reading.
- For overlapping objects, fade the group together instead of each layer, so layers don't show through each other mid-transition.
- Treat duration figures and frame-rate numbers as prompts to test, not pass/fail rules. Tune and judge smoothness on representative hardware.

For timing, easing, interruption, performance and platform APIs, see [motion craft](motion-craft.md). For web code, see the [web motion recipes](web-motion.md).

## Remove motion that doesn't earn attention

- Repeated scroll entrances, looping pulses, sparkles and shimmer on loaded content compete with the task. Remove or quiet them before adding new motion.
- Don't rely on shaking, particles or a color flash alone to report an error or success.
- Question motion common in generated interfaces: numbers that count up instead of showing the value, typewriter headlines, animated gradient or blob backgrounds, hover lift on cards that are not interactive, and carousels or logo marquees that advance on their own.
- Use the platform's standard scroll and focus behavior. Don't hijack scrolling or move focus as decoration.
- Nonessential motion that starts automatically, lasts more than five seconds and runs next to other content needs a visible way to pause, stop or hide it. Nothing should flash more than three times per second.

## Reduced motion

- Honor the system setting. The [platform playbook](platform-playbook.md) names it on each platform, and [motion craft](motion-craft.md#reduced-motion-in-code) lists the code that reads it.
- Under it, drop spatial movement, scaling, parallax and loops; an instant change or a short fade can replace them. Keep color and state changes.
- Large movement causes the most discomfort: zooming, spinning, parallax, full-screen slides and objects moving in several directions at once. Question these first, even with the setting off.
- Every element must still reach its final state: content is never left hidden and focus stays visible. If code waits for an animation to end before hiding or removing something, make sure it continues when no animation runs.

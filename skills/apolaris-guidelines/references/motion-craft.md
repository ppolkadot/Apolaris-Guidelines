# Motion craft

Use after [choosing motion by the signal](motion-and-feedback.md#choose-motion-by-the-signal). Prioritize product motion tokens and platform transitions. Test these figures as starting points.

## Timing

- Start press, toggle or color feedback around 100–200 ms. Allow 200–400 ms for entrances, exits and movement.
- Base duration on distance and surface size. Keep importance out of duration. A full-screen sheet takes longer than a chip.
- Shorten exits relative to entrances. Leaving content no longer needs attention.
- On paths people repeat, apply the result at once and keep any settling motion under about 200 ms. Reserve durations near 500 ms for large surfaces and rare moments.
- Define reusable duration and easing tokens, such as short, medium and long.

## Easing

- Enter with deceleration (ease-out): the element arrives quickly and settles.
- Leave with acceleration (ease-in): the element gathers speed as it goes.
- Move within the view with ease-in-out.
- Use linear timing only for continuous motion, such as a spinner, a progress fill or a scroll-linked effect.
- For direct manipulation such as dragging, swiping or flinging a sheet, a spring that carries the gesture's velocity feels more natural than a fixed curve. Keep bounce rare and small, and never apply it to opacity or to text people read.

## Interruption and input

- Never block input while something animates, and never make people wait for a transition before they can act.
- When the target changes mid-transition, continue from the current position toward the new target. Don't snap back to the start or queue animations. On the web, transitions retarget this way but keyframe animations restart, so prefer transitions for state that toggles.
- Gestures follow the finger directly and can be cancelled until release. On release, decide from distance and velocity whether to complete or return.

## Choreography

- When related items appear together, offset each one slightly and cap the total, so the last item arrives within a few hundred milliseconds. Never stagger content people revisit often, such as daily lists or search results.
- Move a container and its content as one unit. Animate children separately only when their order explains something.

## Space and continuity

- Grow a menu, popover or sheet from the control that opened it, and return it there when it closes.
- Leave the way you came: a sheet that slid up slides back down, and a detail view opened from a card closes back into it.
- When navigation moves, match its direction: deeper goes one way, back mirrors it, and right-to-left layouts flip horizontal movement. Prefer the platform's own navigation transition; on the web, a crossfade usually suffices.
- When the same object appears in two places, such as a thumbnail and its detail view, move that one object between them instead of crossfading two copies.
- Move focus into new content, such as a dialog's first control or a heading made focusable with `tabindex="-1"`, and return it to the trigger on close. Leaving content stops being interactive and leaves the accessibility tree once it is gone. Announce a state change once, not on each frame.

## Performance

- Animate transforms and opacity. Animating width, height, position offsets, margins, shadows or filters on large areas forces layout or paint on every frame. To animate a shadow, fade in a layer that already carries the final shadow.
- Use `will-change`, or a platform equivalent, on a few elements and only around the animation.
- Pause loops that are offscreen or in a hidden tab or window. Stop decorative loops after a few cycles.
- Keep heavy work off the interaction path: run it before or after a transition, not during it.
- Don't hide the main content or the largest image behind an entrance animation on load: it delays the moment people can read it.

## Reduced motion in code

Read the setting where the motion is decided, and react when it changes while the app runs.

- Web: `matchMedia("(prefers-reduced-motion: reduce)")` and its `change` event. In CSS, opt in to motion under `(prefers-reduced-motion: no-preference)`.
- SwiftUI: `@Environment(\.accessibilityReduceMotion)`. UIKit: `UIAccessibility.isReduceMotionEnabled` and `reduceMotionStatusDidChangeNotification`. AppKit: `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion`, with `accessibilityDisplayOptionsDidChangeNotification` observed on `NSWorkspace.shared.notificationCenter`.
- Android: framework animators follow the system animator duration scale. Check `ValueAnimator.areAnimatorsEnabled()` before running a custom loop; on API 33+, `ValueAnimator.registerDurationScaleChangeListener` reports changes.
- Windows: Read `UISettings.AnimationsEnabled`. Listen for `AnimationsEnabledChanged` on Windows 10 version 2004 (build 19041) or later. On older versions, read `SPI_GETCLIENTAREAANIMATION` through `SystemParametersInfo` and recheck on `WM_SETTINGCHANGE`.
- Flutter: Use `MediaQuery.reduceMotionOf(context)` for reduced motion. `MediaQuery.disableAnimationsOf(context)` reflects Android's Remove animations setting. iOS leaves that flag unset. On older SDKs without `reduceMotionOf`, read `PlatformDispatcher.instance.accessibilityFeatures.reduceMotion` and update in `didChangeAccessibilityFeatures`.
- React Native: `AccessibilityInfo.isReduceMotionEnabled()` and its `reduceMotionChanged` event.

Reduced motion still needs feedback: keep an indeterminate indicator visible, slowed down or static with a label.

## Test motion

- Slow animations down and inspect them: the animations panel in browser developer tools, Animator duration scale in Android developer options, or Slow Animations in the iOS Simulator's Debug menu.
- Interrupt every transition: repeat the trigger quickly, reverse it halfway, navigate away mid-flight and drive it by keyboard.
- Turn the reduced-motion setting on, or emulate `prefers-reduced-motion` in browser developer tools, and repeat the same flows. Change it during a transition too. Each flow must reach its final state.
- Record on low-end hardware or with CPU throttling, and check for dropped frames and layout shift.

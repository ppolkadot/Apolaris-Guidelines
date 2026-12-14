# Web motion recipes

Use for demonstrated web problems. Pick motion from the [signal table](motion-and-feedback.md#choose-motion-by-the-signal) and timing from [motion craft](motion-craft.md). Default to static and opt in to movement. Under reduced motion, brief fades and color changes may stay; movement, scaling and loops may not. Animate `opacity` and transforms like `translate` and `scale` without changing layout. Browsers without support apply changes immediately.

~~~css
/* Reveal for inserted or newly shown content, not content present at page load. */
.reveal {
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity .3s ease-out, translate .3s ease-out;
    @starting-style { opacity: 0; translate: 0 .75rem; }
  }
}

/* Pending: style the real elements in place and reserve their lines.
   The sweep repaints each frame: keep it to small areas, only while loading. */
.skeleton[aria-busy="true"] :is(h2, p, button) {
  color: transparent;
  border-color: transparent;
  background-color: var(--skeleton-tone, rgb(128 128 128 / .2));
  @media (prefers-reduced-motion: no-preference) {
    background-image: linear-gradient(110deg, transparent 40%, var(--skeleton-highlight, rgb(255 255 255 / .4)) 50%, transparent 60%);
    background-size: 200% 100%;
    background-attachment: fixed;
    background-repeat: no-repeat;
    animation: skeleton-sweep 1.8s linear 2 forwards;
  }
  @media (forced-colors: active) { forced-color-adjust: none; background: GrayText; animation: none; }
}
.skeleton[aria-busy="true"] :is(h2, p) { display: block; min-block-size: calc(var(--lines, 1) * 1lh); }
.skeleton[aria-busy="true"] p { --lines: 3; }
@keyframes skeleton-sweep { from { background-position: 100% 0; } to { background-position: -100% 0; } }

/* Entering or leaving: a short fade; display waits for the exit to finish. */
.row {
  transition: display .2s, opacity .2s ease-out;
  transition-behavior: allow-discrete;
  @starting-style { opacity: 0; }
  &[hidden] { display: none; opacity: 0; }
}

/* Dialog or popover: fade in; fade out only where it can stay in the top layer. */
.sheet {
  opacity: 0;
  transition: opacity .2s ease-out;
  &::backdrop { background-color: transparent; transition: background-color .2s ease-out; }
  @supports (overlay: auto) {
    transition: opacity .2s ease-out, display .2s, overlay .2s;
    transition-behavior: allow-discrete;
    &::backdrop { transition: background-color .2s ease-out, display .2s, overlay .2s; transition-behavior: allow-discrete; }
  }
}
.sheet:is([open], :popover-open) {
  opacity: 1;
  @starting-style { opacity: 0; }
  &::backdrop { background-color: var(--backdrop, rgb(0 0 0 / .4)); @starting-style { background-color: transparent; } }
}

/* Pending indicator: appears only once the wait is noticeable. */
.pending-indicator { animation: appear-late 0s .4s backwards; }
@keyframes appear-late { from { visibility: hidden; } }
~~~

Set `aria-busy="true"`, `inert` and `aria-hidden="true"` on the loading container. Set `--lines` to the usual final line count to preserve height. The sweep ends on the static tone. Announce through an existing `role="status"` element. `aria-busy` alone announces nothing. The delayed indicator is visual only. Once shown, keep it visible for at least 300 ms to avoid flicker.

A leaving row stays rendered during the fade. Before setting `hidden`, move focus to a neighbor or the empty state's action and set `inert`. Firefox, lacking `display` transitions, hides it at once. Tag each exit with a fresh token. When showing the row again, invalidate the token and clear `inert`. Before removal, wait for its own transitions (`row.getAnimations().filter((a) => a instanceof CSSTransition)`) using `Promise.allSettled` raced against a timeout. Remove only if still hidden and the token is current. Without `overlay` support, dialogs and popovers close immediately. Never delay closing for the effect. To scale them too, add `scale` only under `(prefers-reduced-motion: no-preference)` and repeat the full transition list there.

For an indeterminate wait, use native `<progress>` with no `value` and an accessible name. Under reduced motion, slow custom spinners or show a static label.

~~~js
// Scope list edits to the component. Reserve document scope for rare page-wide changes.
// The update runs after capture. Await before reading the DOM. Update errors reach the caller.
function withTransition(update, scope = document) {
  const motionOK = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!motionOK || !("startViewTransition" in scope)) return (async () => { await update(); })();
  const transition = scope.startViewTransition(update);
  transition.ready.catch(() => {});
  transition.finished.catch(() => {});
  return transition.updateCallbackDone;
}
~~~

Document scope blocks pointer input until the transition ends. Use it only for rare page-wide changes like theme switches. For frequent reorders or removals, pass the component root, use the CSS row exit for removal, or update instantly. Element scope keeps the surrounding page interactive. Only Chromium supports it so far. Elsewhere, updates are instant. With `view-transition-name: match-element`, move existing nodes to preserve identity.

## Navigation

Keep single-page route changes instant or use `withTransition` for its default crossfade. Avoid full-page slides. For multi-page sites, opt both pages in with `@view-transition { navigation: auto; }` inside the no-preference query.

## Scroll and background work

Remove parallax and scroll-linked reveals first. They can trigger vestibular symptoms and are usually decorative. Keep informative effects like reading progress. Declare `animation-timeline: scroll()` after the `animation` shorthand inside `@supports (animation-timeline: scroll())` and the no-preference query. Skip script fallbacks for decoration.

Pause unseen canvas, video and script-driven loops. Combine `IntersectionObserver` and `visibilitychange` in one run-or-pause decision. With `content-visibility: auto`, `contentvisibilityautostatechange` (`event.skipped`) works too.

## Retrofit existing motion

Move decorative animation into a no-preference block, or override existing CSS after its rules and restore the final state:

~~~css
@media (prefers-reduced-motion: reduce) {
  .decorative-reveal { animation: none; transition: none; transform: none; translate: none; opacity: 1; }
}
/* Existing smooth scrolling: keep it only when motion is welcome. */
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
~~~

Replace `transition: all` with changing properties. Under reduced motion, skip video and animated image autoplay. Show a play control or serve a still with `<picture><source media="(prefers-reduced-motion: reduce)" srcset="still.png"><img src="animated.gif" alt="…"></picture>`.

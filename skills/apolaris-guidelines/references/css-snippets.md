# Web CSS recipes

Use only for a demonstrated problem on a web surface. Keep native semantics (including proper tabs and focus behavior) and test missing feature support before calling something fixed.

~~~css
/* Comparison columns: use only on comparable numbers, with a supporting font. */
.amount { font-variant-numeric: tabular-nums; text-align: end; }

/* Constant size active tab: signal selection with an indicator, not bolding. */
[role="tab"] { border-block-end: .15em solid transparent; font-weight: 600; }
[role="tab"][aria-selected="true"] { border-block-end-color: currentColor; }

/* Prose only: put the true lang on the document or localized fragment. */
.reading-copy { hyphens: auto; }
.reading-copy a { text-underline-offset: .16em; }

/* Stable minimum vs. an intentional response to dynamic browser chrome. */
.full-view { min-block-size: 100vh; min-block-size: 100svh; }
.dynamic-panel { max-block-size: 100vh; max-block-size: 100dvh; overflow: auto; }

/* Classic scrollbars: avoid a horizontal jump in the affected scroller. */
.results { overflow: auto; scrollbar-gutter: stable; }

/* Scope motion reduction to decoration; preserve focus and readable status. */
@media (prefers-reduced-motion: reduce) {
  .decorative-reveal { animation: none; transition: none; transform: none; opacity: 1; }
}
~~~

If active tabs must become bold, a hidden sizing label can reserve room for the heavy state. Prefer a real second span with `aria-hidden="true"` over `::after { content: attr(...) }`, whose text may be exposed by assistive technology. Derive both spans from the same locale string and test name, keyboard, wrapping and zoom.

~~~html
<button type="button" class="tab-label"><span>Historique</span><span aria-hidden="true" class="tab-sizer">Historique</span></button>
~~~

~~~css
.tab-label { display: inline-grid; }
.tab-label > span { grid-area: 1 / 1; }
.tab-sizer { visibility: hidden; font-weight: 700; }
~~~

Test mobile browser chrome and the virtual keyboard separately: `dvh` does not guarantee the keyboard outcome you want. Hyphenation depends on browser dictionaries. Stable scrollbar gutters concern classic scrollbars, not overlays.

For optical alignment on tested display headings, opt in only when both properties are supported. Keep normal heading metrics elsewhere; check accents and script/font fallback before shipping.

~~~css
@supports (text-box-trim: trim-both) and (text-box-edge: cap alphabetic) {
  .display-heading { text-box-trim: trim-both; text-box-edge: cap alphabetic; }
}
~~~

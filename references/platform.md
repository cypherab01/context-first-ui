# Platform notes

Things about CSS and browsers that decide whether a good design survives. Support as listed by MDN in December 2026; "newer" means give it a safe fallback.

## Text and fonts
- Fluid size always includes rem: `clamp(1.75rem, 1.2rem + 2.4vw, 3rem)`. `vw` alone ignores the reader's zoom.
- Widths of text in `ch` or `rem`. Page margins and gaps between boxes in `px`, or capped (`min(1.5rem, 5vw)`): when someone doubles their text size, the letters need the room, not the gaps.
- Two font files or so, woff2, only the scripts and weights used. A variable font pays off from three weights on.
- `font-display: swap` for headings, `optional` or `swap` for body; tune the fallback with `size-adjust` so nothing jumps. End each stack with a generic of the same kind.
- `text-wrap: balance` for headings, `pretty` for paragraphs: they fail safe.

## Layout
- Small screen first, breakpoints where the content breaks, not per device. Components use `@container`, the page frame uses `@media`.
- Logical properties (`margin-inline`, `padding-block`, `text-align: start`), so right-to-left works.
- Full-height screens: `100svh`; `100vh` hides the bottom button behind the browser bar on phones.
- Fixed bottom bars: `padding-bottom: env(safe-area-inset-bottom)`. One sticky thing per edge (a slip or basket opens over the bottom bar, not on top of it), thin, and not on short screens (`@media (min-height: 30rem)`).
- `scroll-padding` for sticky headers, `scroll-margin-top` for anchors.
- `subgrid` lines up rows inside neighboring cards.
- Long feeds: `content-visibility: auto` with `contain-intrinsic-size`.

## Color and themes
- Tokens in `oklch()`; hover and tints with `color-mix(in oklab, var(--x) 88%, black)`. Still measure the contrast.
- `color-scheme: light dark` on `:root`, or native fields and scrollbars stay light in the dark theme.
- High-contrast mode removes shadows and backgrounds: selected and focused states need a real `border` or `outline`.

## Interaction
- `<dialog>` with `showModal()`: top layer, inert page, Escape and focus come free. Add a visible close, a label and scroll lock.
- `popover` for menus and hints that do not block; it adds no role. Anchor positioning is newer.
- `:focus-visible` for the ring, `:user-invalid` instead of `:invalid`, which shouts before anyone typed.
- `field-sizing: content` for growing text areas is newer; set `rows` too.
- Motion inside `@media (prefers-reduced-motion: no-preference)`; animate `transform` and `opacity` only.

## Speed is part of the design
Good means: largest element in 2.5 s, reaction to a tap in 200 ms, almost no jumping (0.1), for three quarters of visits.

- Decide what the largest thing on the first screen is and make it cheap. Text beats a photo. If it is a photo: an `<img>` in the HTML with `fetchpriority="high"`, never lazy, not a CSS background, no carousel.
- Do not hide content for an entrance effect or splash screen.
- Every image, map, ad and embed has its space reserved. Nothing is inserted above what someone is reading; live lists offer "12 new" instead.
- Skeletons have the final height.
- On a tap change something at once, do the heavy work after.
- Render the first screen as HTML, not as an empty shell waiting for scripts.
- A cookie notice is small, at the bottom, and "Reject" is as easy as "Accept". No non-essential tracking, no notice needed.

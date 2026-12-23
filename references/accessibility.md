# Accessibility

Target: WCAG 2.2 level AA. In many countries it is law for public bodies, and in the EU also for shops, banking, transport and more. Beyond law: what helps someone with low vision helps everyone in sunlight.

Fix confusing screens first. Correct code on an unclear page still fails.

## Structure
- `lang` on `<html>`, and on passages in another language. A title that names page and site.
- Landmarks: `header`, `nav`, one `main`, `footer`. A "Skip to content" link first.
- One `h1`, levels without jumps. Size is CSS, level is structure.
- Real elements: `button`, `a href`, `ul`, `table` with `th scope` and `caption`, `fieldset` with `legend`, `dialog`, `details`. ARIA only where HTML has nothing.
- DOM order equals reading order equals visual order.

## Seeing
- Contrast numbers: `visual.md`, section 5.
- Disabled text is exempt, but if people need to read it, make it readable.
- Works at 200% zoom and at 320px width without scrolling in two directions (tables, maps and code may scroll in their own box).
- Survives larger text spacing: line height 1.5, paragraph 2, letter 0.12em, word 0.16em. No fixed heights on text boxes.
- Never disable zoom. `rem` for text.
- Respect `prefers-reduced-motion`, `prefers-contrast` and `forced-colors` (keep real borders; backgrounds vanish).

## Operating
- Everything by keyboard, in a sensible order, with no trap. Arrow keys inside tabs, menus, radio groups.
- Focus always visible: `:focus-visible { outline: 3px solid; outline-offset: 2px }` in a color with 3:1. Never hidden behind a sticky bar: `scroll-padding`. For old browsers, style `:focus` too, and never build a control whose native version is hidden unless its replacement also shows without modern CSS.
- Act on release, so a press can be cancelled.
- What appears on hover also appears on keyboard focus, closes with Escape, stays open while the pointer moves onto it, and never closes on a timer.
- On pages with light, dark and colored areas use one two-color ring: `outline` in one, `box-shadow` in the other. Never `box-shadow` alone; high-contrast mode removes it.
- Time limits can be switched off, extended or are ten times longer; warn before they end.
- Anything that moves by itself for more than 5 seconds has a Pause button; content that updates by itself (feeds, boards) has one from the start. Prices next to a commitment are the exception: there, mark each change and ask before accepting it. Nothing flashes more than three times a second.

## Forms
- `<label for>` on each field. Hint and error joined with `aria-describedby`; `aria-invalid="true"` on the wrong ones.
- `autocomplete` values on personal fields. Do not ask again for what was already given in the same process.
- Login without a memory or puzzle test.
- Help is in the same place on each page.

## Being told
- Icon buttons have a name. The visible label is part of the accessible name.
- `alt`: what the image tells here; `alt=""` for decoration; for charts the finding, with the data in a table.
- Status without focus change: `role="status"` for ordinary messages, `role="alert"` for problems. The live element exists before the text arrives. One announcement for many quick changes; never announce a price feed tick by tick.
- After a page change in a single-page app: move focus to the new heading and update the title.
- Captions and audio description for video, text for audio.

## Custom widgets
Follow the pattern in the ARIA Authoring Practices completely or use the native one. Half a combobox is worse than a select.

## Check
- `scripts/inspect-page.mjs` finds text contrast at rest, names, labels, targets, missing focus change, sideways scrolling, text at 200%, headings. A clean run is a start, not a pass.
- By hand: contrast of field borders, icons, hover states and the focus ring; whether anything was dropped at narrow width; tab through; turn off color; turn off CSS and read; listen to the main path once with a screen reader if one is available.
- Say what was not tested.

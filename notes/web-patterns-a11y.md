# Web patterns and accessibility notes

Private notes that feed a UI design skill for AI coding agents. They fill the gap left by the books
(mostly 2006-2023): accessibility requirements, public-service form patterns, a pattern catalogue, and the
current web platform. Everything is paraphrased from the cited page. Sources were fetched on 2026-12-23.

How to read a rule: `[ID] RULE` is imperative and testable. `WHY`, `HOW`, `WHEN NOT` and `TEST` follow where
they add something. `{...}` holds the WCAG criterion and level, then topic tags. `UNVERIFIED` marks anything
stated from general knowledge and not checked against a source. `NOTE:` marks my own comment or a judgement
call. Hex contrast ratios marked "computed" were calculated with the WCAG formula, not quoted.

URL shorthand used below:
- `U/` = https://www.w3.org/WAI/WCAG22/Understanding/
- `T/` = https://www.w3.org/WAI/WCAG22/Techniques/
- `TR#` = https://www.w3.org/TR/WCAG22/#
- `APG/` = https://www.w3.org/WAI/ARIA/apg/patterns/
- `GP/` = https://design-system.service.gov.uk/patterns/
- `GC/` = https://design-system.service.gov.uk/components/
- `MDN/` = https://developer.mozilla.org/en-US/docs/Web/
- `WD/` = https://web.dev/articles/

---

# 1. WCAG 2.2 AA for building interfaces

Level matters. AA is the usual legal and contractual target. Three items people often quote as AA are really
AAA: Focus Appearance (2.4.13), Target Size Enhanced 44px (2.5.5) and Animation from Interactions (2.3.3).
They are good house rules and are tagged `AAA, adopt anyway` here. Do not report them as AA failures.

New in 2.2 at A or AA: 2.4.11 Focus Not Obscured, 2.5.7 Dragging, 2.5.8 Target Size Minimum, 3.2.6 Consistent
Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication. 4.1.1 Parsing was removed. (TR#)

## 1.0 Which standard applies (check current law before relying on this; not legal advice)

- [A11Y-001] RULE: Target WCAG 2.2 AA by default. WHY: it contains 2.1 AA (apart from the removed 4.1.1), so it
  covers the regimes below. {process, accessibility} (NOTE: my synthesis)
- [A11Y-002] UK public sector sites and apps, including intranets and extranets: WCAG 2.2 AA plus a published
  accessibility statement. HOW: put an "Accessibility statement" link in the footer from day one.
  https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps {process}
- [A11Y-003] EU consumer services (e-commerce, consumer banking, e-books, passenger transport and others) fall
  under the European Accessibility Act for services provided after 28 June 2025. Service-providing
  microenterprises (under 10 staff, and turnover or balance sheet at or under EUR 2 million) are exempt. Some
  transitional allowances run to 28 June 2030. https://eur-lex.europa.eu/eli/dir/2019/882/oj {process}
- [A11Y-004] US state and local government web content and apps (ADA Title II rule): WCAG 2.1 AA. An interim final
  rule published 20 April 2026 moved the dates to 26 April 2027 (population 50,000 or more) and 26 April 2028
  (smaller entities and special districts). Older articles still quote 2026 and 2027.
  https://www.ada.gov/resources/2024-03-08-web-rule/ {process}
- [A11Y-005] US federal ICT (Section 508): the 2017 refresh is aligned with WCAG 2.0.
  https://www.section508.gov/manage/laws-and-policies/ {process}
- [A11Y-006] Indian government sites follow GIGW 3.0, with STQC certification.
  https://guidelines.india.gov.in/ The site's landing page does not state a WCAG level; that GIGW 3.0 maps to
  WCAG 2.1 AA is UNVERIFIED. {process}

## 1.1 Contrast and colour

- [A11Y-010] RULE: Body text and images of text reach at least 4.5:1 against their background. HOW: `#767676` on
  white is about the lightest passing grey (computed 4.54); `#777` fails (computed 4.48). TEST: compute from CSS
  colours, never from a screenshot, and never round up: 4.499 fails. WHEN NOT: inactive controls, pure
  decoration, logotypes. (U/contrast-minimum.html) {1.4.3 AA; color, type}
- [A11Y-011] RULE: Use the 3:1 allowance only for text at 24px and up, or bold text at about 18.5px and up.
  WHY: "large" is defined as 18pt, or 14pt bold. HOW: with thin or unusual faces, beat the minimum, because
  anti-aliasing renders them fainter than the CSS colour. (U/contrast-minimum.html) {1.4.3 AA; color, type}
- [A11Y-012] RULE: Apply the text ratio to placeholder text and to text in hover and focus states. TEST: check
  every state, not just the resting one. (U/contrast-minimum.html) {1.4.3 AA; color, form, state}
- [A11Y-013] RULE: Brand colours get no exemption. Only the logo itself does. HOW: if a brand hue fails, keep it
  for large shapes and make a darker or lighter step for text. (U/contrast-minimum.html; the HOW is NOTE:)
  {1.4.3 AA; color, system}
- [A11Y-014] RULE: Anything visual that is needed to recognise a control or its state reaches 3:1 against the
  colours next to it: input borders, checkbox ticks, radio dots, toggle thumbs, icon-only buttons, selected-tab
  markers. HOW: on white, `#949494` just passes (computed 3.03) and `#959595` fails (computed 2.995). The pale
  input borders common in UI kits fail: `#d1d5db` is 1.47 and `#e5e7eb` is 1.24 (computed).
  (U/non-text-contrast.html) {1.4.11 AA; color, form, component}
- [A11Y-015] RULE: A control whose text or icon already identifies it does not need a visible boundary. If the
  boundary is the only cue, as with an empty text field, the boundary needs 3:1. Adding a boundary anyway
  helps people with cognitive disabilities. (U/non-text-contrast.html) {1.4.11 AA; component}
- [A11Y-016] RULE: In charts and diagrams, each part needed to understand the graphic reaches 3:1 against what it
  touches. HOW: thicken thin lines; if two series colours sit side by side, separate them with a gap or a
  contrasting stroke. (U/non-text-contrast.html; the gap tip is NOTE:) {1.4.11 AA; color, image}
- [A11Y-017] RULE: Never let hue alone carry meaning (error, required, status, series, selected). HOW: add text,
  an icon, a shape or a pattern. A lightness difference of 3:1 counts as a second cue, but not where the user
  must know which colour it is, as with red for bad and green for good. (U/use-of-color.html)
  {1.4.1 A; color, state}
- [A11Y-018] RULE: Underline links inside running text. If you drop the underline, the link colour needs 3:1
  against the surrounding text as well as 4.5:1 against the background. HOW: `#3366cc` against black text on
  white passes both (computed 3.91 and 5.37). (T/general/G183) {1.4.1 A; type, color}
- [A11Y-019] RULE: Use real text, not pictures of text. (TR#images-of-text) {1.4.5 AA; type, image}
- [A11Y-020] RULE: Test hover styling too. Hover need not contrast with the resting state, but it must not drop
  the control or its focus or selected marker below the ratios. (U/non-text-contrast.html) {1.4.11 AA; state}

## 1.2 Keyboard and focus

- [A11Y-030] RULE: Every function works from the keyboard with no timing demands. TEST: unplug the mouse and
  finish the main task. WHEN NOT: input that truly depends on the path of movement, such as freehand drawing.
  (TR#keyboard) {2.1.1 A; component}
- [A11Y-031] RULE: Focus can always leave a component with Tab, arrows or Esc. If another key is needed, say so
  beforehand. Watch embedded editors, maps and players. (TR#no-keyboard-trap) {2.1.2 A; component}
- [A11Y-032] RULE: Never remove the outline without a replacement, and keep focus visible as long as it lasts (no
  fading out). (U/focus-visible.html) {2.4.7 AA; state}
- [A11Y-033] RULE: The focus indicator itself reaches 3:1 against the background it is drawn on. A yellow ring on
  white fails; the same ring inside a blue button can pass. (U/non-text-contrast.html) {1.4.11 AA; state, color}
- [A11Y-034] RULE: Make the indicator at least as large as a 2px-thick perimeter of the control, with a 3:1 change
  between focused and unfocused pixels. HOW: `outline: 2px solid; outline-offset: 2px`. An inset ring needs 3px
  or more. (U/focus-appearance.html) {2.4.13 AAA, adopt anyway; state}
- [A11Y-035] RULE: On mixed backgrounds use one two-colour ring for the whole site. HOW: `outline` in the first
  colour plus `box-shadow` in the second, with at least 9:1 between the two; one of them will then reach 3:1 on
  any solid background. Do not rely on `box-shadow` alone, because forced-colors mode usually removes it.
  (T/css/C40) {2.4.7 AA, 1.4.11 AA; state, system}
- [A11Y-036] RULE: A focused control is never fully hidden behind a sticky header, sticky footer, cookie bar or
  chat widget. HOW: `scroll-padding-block` on the scroll container equal to the bar height plus breathing room;
  un-stick bars on short viewports; or make the banner modal. TEST: Tab and Shift+Tab through the whole page at
  desktop size and at 400% zoom. (U/focus-not-obscured-minimum.html, T/css/C43) {2.4.11 AA; layout, navigation}
- [A11Y-037] RULE: Aim for no part of the focused control being covered. (TR#focus-not-obscured-enhanced)
  {2.4.12 AAA, adopt anyway; layout}
- [A11Y-038] RULE: Focus order follows meaning. Keep DOM order equal to visual order; do not use positive
  `tabindex`, and be careful with `order`, `row-reverse` and grid placement. (TR#focus-order, APG/dialog-modal/;
  the CSS list is NOTE:) {2.4.3 A; layout}
- [A11Y-039] RULE: Give every page a skip link as the first focusable item, visible on focus. (TR#bypass-blocks,
  GC/skip-link/) {2.4.1 A; navigation}
- [A11Y-040] RULE: Receiving focus never opens, submits or navigates. Changing a select, radio or checkbox never
  does so either, unless the user was told first. HOW: put a button beside a "jump to" select.
  (TR#on-focus, U/on-input.html) {3.2.1 A, 3.2.2 A; form, navigation}
- [A11Y-041] RULE: Single-character shortcuts can be turned off or remapped, or only work while their component has
  focus. WHY: speech input and slipped keys can trigger them by accident.
  (U/character-key-shortcuts.html) {2.1.4 A; component}

## 1.3 Pointer and touch targets

- [A11Y-050] RULE: Each pointer target contains a 24 by 24 CSS px square. TEST: measure the clickable box, padding
  included. Corner rounding can make a 24px target fail. Zooming does not count. (U/target-size-minimum.html)
  {2.5.8 AA; component, mobile}
- [A11Y-051] RULE: A smaller target passes only on spacing: a 24px circle centred on it touches no other target
  and no other small target's circle. HOW: 20px icons with 4px gaps pass; 20px icons with no gap fail; a 16px
  icon touching a big card link fails until it has a 4px gap. (U/target-size-minimum.html) {2.5.8 AA; spacing}
- [A11Y-052] Other exceptions: an equivalent larger control on the same page; links inside sentences; untouched
  browser default controls; layouts where position is essential, such as map pins. (U/target-size-minimum.html)
  {2.5.8 AA}
- [A11Y-053] RULE: Use 44 by 44px or more for controls that are frequent, hard to undo, near a screen edge, or part
  of a sequence. HOW: keep the icon small and grow the hit area with padding. (U/target-size-enhanced.html)
  {2.5.5 AAA, adopt anyway; mobile, component}
- [A11Y-054] RULE: Anything done by dragging can also be done with single taps or clicks. HOW: move up and move
  down buttons or a "Move to..." menu for sortable lists and boards; plus and minus or a text field beside a
  slider; previous and next on a carousel; pan buttons on a map. Keyboard support alone does not satisfy this.
  WHEN NOT: scrolling supplied by the browser. (U/dragging-movements.html) {2.5.7 AA; component, mobile}
- [A11Y-055] RULE: Swipes, pinches and other path or multi-finger gestures have a single-tap alternative.
  (TR#pointer-gestures) {2.5.1 A; mobile}
- [A11Y-056] RULE: Fire actions on release, not on press, so a user can slide off to cancel. HOW: use `click`, not
  `pointerdown` or `mousedown`. (TR#pointer-cancellation) {2.5.2 A; component}
- [A11Y-057] RULE: Shake or tilt features also have on-screen controls and can be switched off.
  (TR#motion-actuation) {2.5.4 A; mobile}
- [A11Y-058] RULE: Do not lock the page to portrait or landscape. WHEN NOT: one orientation is essential, as with a
  piano app. (TR#orientation) {1.3.4 AA; mobile, layout}

## 1.4 Zoom, reflow, text spacing

- [A11Y-060] RULE: At 320 CSS px wide, all content and functions remain and no sideways scrolling is needed to
  read. TEST: 1280px-wide window at 400% zoom. (U/reflow.html) {1.4.10 AA; layout, mobile}
- [A11Y-061] RULE: Data tables, maps, diagrams, video, editors with toolbars and code may scroll in two
  directions, but only that region may. HOW: wrap the table in its own scrolling container and let headings,
  search and pagination around it reflow. Each cell must itself fit. (U/reflow.html) {1.4.10 AA; table, layout}
- [A11Y-062] RULE: Moving content behind a menu button at small widths is fine. Dropping it is not.
  (U/reflow.html) {1.4.10 AA; mobile, navigation}
- [A11Y-063] RULE: Text can grow to 200% with nothing cut off or lost. HOW: never size text in viewport units
  alone, because such text does not respond to zoom; combine with rem, as in WEB-001. Never disable zoom in the
  viewport meta tag. (U/resize-text.html, T/failures/F94, MDN/HTML/Reference/Elements/meta/name/viewport)
  {1.4.4 AA; type, mobile}
- [A11Y-064] RULE: The page survives user text spacing: line height 1.5, paragraph spacing 2em, letter spacing
  0.12em, word spacing 0.16em, all at once. HOW: use `min-height`, not `height`, on anything holding text, and
  let buttons, tabs, badges and headings wrap. You need not ship these values. TEST: inject them with a
  bookmarklet and look for clipping and overlap. (U/text-spacing.html) {1.4.12 AA; type, spacing, component}
- [A11Y-065] RULE: If text is truncated with an ellipsis, give a way to read all of it on the page or on the
  linked page. (U/text-spacing.html) {1.4.12 AA; type, table}

## 1.5 Motion, time and popups

- [A11Y-070] RULE: Anything that moves, blinks or scrolls by itself for more than 5 seconds beside other content
  has a pause, stop or hide control. Auto-updating content needs one with no 5-second grace. HOW: a pause that
  only lasts while hovered or focused does not count. Prefer one control for the page.
  (U/pause-stop-hide.html) {2.2.2 A; motion}
- [A11Y-071] RULE: Nothing flashes more than three times in a second. (TR#three-flashes-or-below-threshold)
  {2.3.1 A; motion}
- [A11Y-072] RULE: Under `prefers-reduced-motion: reduce`, drop parallax, zooming, sliding and scroll-linked
  movement. HOW: swap for an instant change or a short fade. WHY: vestibular reactions include nausea and
  migraine. (U/animation-from-interactions.html; the fade advice is NOTE:) {2.3.3 AAA, adopt anyway; motion}
- [A11Y-073] RULE: If a time limit exists, let the user turn it off, set it to at least 10 times the default, or
  extend it: warn first, allow at least 20 seconds to respond with one simple action, at least ten times.
  WHEN NOT: true real-time events, limits over 20 hours, essential limits. (TR#timing-adjustable)
  {2.2.1 A; feedback, form}
- [A11Y-074] RULE: Do not put information only in a toast that vanishes. A timed toast is acceptable when the same
  fact can be found elsewhere, such as in the inbox. (U/timing-adjustable.html) {2.2.1 A; feedback}
- [A11Y-075] RULE: Content shown on hover or focus can be dismissed without moving (Esc), can itself be hovered,
  and stays until the user leaves or dismisses it. HOW: leave no dead gap between trigger and popup; no
  auto-hide timer. WHEN NOT: native `title` tooltips are exempt, though poor. Anything shown on hover also
  appears on keyboard focus. (U/content-on-hover-or-focus.html) {1.4.13 AA; component}
- [A11Y-076] RULE: Audio that plays by itself for over 3 seconds has its own stop or volume control. Better: do
  not autoplay sound. (TR#audio-control) {1.4.2 A; motion}

## 1.6 Forms, errors and sign-in

- [A11Y-080] RULE: Every input has a visible, persistent label or instruction. An `aria-label` alone leaves sighted
  users without one, and a placeholder is not a label. (U/labels-or-instructions.html, U/label-in-name.html)
  {3.3.2 A; form}
- [A11Y-081] RULE: Tie the label to the control in code. HOW: `<label for>`; `<fieldset>` and `<legend>` for radio,
  checkbox and date groups; hint and error text joined by `aria-describedby`.
  (TR#info-and-relationships, https://www.w3.org/WAI/tutorials/forms/instructions/) {1.3.1 A; form}
- [A11Y-082] RULE: The accessible name contains the visible label, ideally at its start. HOW: a button showing
  "Search" is not named "Find products". WHY: voice users say what they see. (U/label-in-name.html)
  {2.5.3 A; copy, component}
- [A11Y-083] RULE: State format rules before the user types, close to the field. (U/labels-or-instructions.html)
  {3.3.2 A; form, copy}
- [A11Y-084] RULE: Set `autocomplete` tokens on fields about the user: `name`, `given-name`, `email`, `tel`,
  `street-address`, `postal-code`, `bday-day`, `cc-number`, `username` and so on. WHEN NOT: fields about someone
  else. (U/identify-input-purpose.html) {1.3.5 AA; form, mobile}
- [A11Y-085] RULE: On a detected error, name the field in error and describe the problem in text. A red border
  alone fails. (U/error-identification.html) {3.3.1 A; error, form}
- [A11Y-086] RULE: Say how to fix it when you know. HOW: "Enter an email address like name@example.com" beats
  "Email is not valid". WHEN NOT: where a hint would weaken security. (U/error-suggestion.html)
  {3.3.3 AA; error, copy}
- [A11Y-087] RULE: If the system silently corrects a value, for example by clamping a quantity to the maximum, tell
  the user. (U/error-identification.html) {3.3.1 A; error, feedback}
- [A11Y-088] RULE: Do not lean on native browser validation bubbles. WHY: they may vanish, do not scale with zoom,
  use generic wording and show one error at a time. (U/error-identification.html) {3.3.1 A; error, form}
- [A11Y-089] RULE: For legal, financial, data-deleting or test submissions, provide at least one of: undo, checking
  with a chance to correct, or a review-and-confirm step. WHEN NOT: do not confirm every ordinary save.
  (U/error-prevention-legal-financial-data.html) {3.3.4 AA; form, trust}
- [A11Y-090] RULE: Within one process, never make people retype what they already gave. Prefill it, or let them
  pick it on the same page ("Billing address same as delivery"). Browser autofill does not satisfy this. WHEN
  NOT: essential re-entry, security, data that has expired. (U/redundant-entry.html) {3.3.7 A; form}
- [A11Y-091] RULE: Signing in never depends on memory, transcription or a puzzle unless there is an alternative or
  help. HOW: allow paste and password managers; use one field for a one-time code, not six that break paste;
  never ask for "the 1st, 3rd and 5th characters"; offer passkeys, magic links or device prompts. Covers
  recovery and every factor. (U/accessible-authentication-minimum.html) {3.3.8 AA; form, trust}
- [A11Y-092] RULE: Avoid puzzle CAPTCHAs. Picking out common objects is tolerated at AA but not at AAA; distorted
  text, sums and rotation puzzles are not tolerated without another route. HOW: rate limiting first.
  (U/accessible-authentication-minimum.html) {3.3.8 AA; form, trust}
- [A11Y-093] RULE: Keep help (contact link, chat, FAQ) in the same relative place on every page that has it.
  (U/consistent-help.html) {3.2.6 A; navigation, trust}

## 1.7 Structure, names and announcements

- [A11Y-100] RULE: Announce results that do not move focus: "18 results", "Saved", "Added to basket", "5 errors".
  HOW: `role="status"` (polite) for routine news, `role="alert"` (assertive) for errors. Have the empty container
  in the DOM at load and then insert text. Add `aria-atomic="true"` so the entire phrase is read.
  (U/status-messages.html, T/aria/ARIA22, T/aria/ARIA19) {4.1.3 AA; feedback, state}
- [A11Y-101] RULE: Announce the end of waiting too. If "Loading" merely disappears, screen reader users get
  nothing; say "Results loaded". (U/status-messages.html) {4.1.3 AA; feedback}
- [A11Y-102] RULE: Do not use a live region for changes the control already reports (expanded, selected) or for
  content that takes focus, such as a dialog. (U/status-messages.html) {4.1.3 AA; feedback}
- [A11Y-103] RULE: Start with native elements: `button`, `a href`, `input`, `select`, `details`, `dialog`. Any
  custom widget must expose name, role, state and value. TEST: inspect the accessibility tree for each control.
  (U/name-role-value.html) {4.1.2 A; component}
- [A11Y-104] RULE: Icon-only controls have a text name. Meaningful images have alt text; decorative ones have empty
  alt. (TR#non-text-content) {1.1.1 A; image, component}
- [A11Y-105] RULE: Headings and labels describe their content, and heading elements reflect the visual hierarchy.
  (TR#headings-and-labels, TR#info-and-relationships) {2.4.6 AA, 1.3.1 A; hierarchy, copy}
- [A11Y-106] RULE: Each page has its own descriptive `<title>`, updated on client-side route changes.
  (TR#page-titled; the route part is NOTE:) {2.4.2 A; navigation}
- [A11Y-107] RULE: Link text makes sense with its sentence, cell or heading. HOW: avoid bare "Click here" and
  repeated "Read more". (TR#link-purpose-in-context) {2.4.4 A; copy}
- [A11Y-108] RULE: Same function, same name and icon everywhere; repeated navigation keeps the same order.
  (TR#consistent-identification, TR#consistent-navigation) {3.2.4 AA, 3.2.3 AA; system, navigation}
- [A11Y-109] RULE: Offer at least two ways to reach a page, such as menu plus search. WHEN NOT: steps inside a
  process. (TR#multiple-ways) {2.4.5 AA; navigation, search}
- [A11Y-110] RULE: Set `lang` on `<html>` and on passages in other languages.
  (TR#language-of-page, TR#language-of-parts) {3.1.1 A, 3.1.2 AA; copy}
- [A11Y-111] RULE: Instructions never depend only on position, shape, colour or sound ("the round button on the
  right"). (TR#sensory-characteristics) {1.3.3 A; copy}
- [A11Y-112] RULE: Prerecorded video with speech has captions and, at AA, audio description.
  (TR#captions-prerecorded, TR#audio-description-prerecorded) {1.2.2 A, 1.2.5 AA; image}
- [A11Y-113] RULE: Modal dialog contract. Focus moves in on open; Tab stays inside; Esc closes; a visible close or
  cancel button exists; focus returns to the opener. HOW: `aria-modal="true"` plus a label from the visible title;
  native `<dialog>` with `showModal()` supplies much of this (see WEB-030). For irreversible actions, set first
  focus on the least destructive button. (APG/dialog-modal/) {2.4.3 A, 4.1.2 A; component}
- [A11Y-114] RULE: Tabs use one Tab stop for the tab list, then arrow keys. Activate on arrow only if panels appear
  with no noticeable delay; otherwise wait for Enter or Space. (APG/tabs/) {2.1.1 A, 4.1.2 A; component}
- [A11Y-115] RULE: Show and hide controls are real buttons with `aria-expanded`. (APG/disclosure/)
  {4.1.2 A; component}

---

# 2. GOV.UK Design System patterns and components

Contains public sector information licensed under the Open Government Licence v3.0
(https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Paraphrased from
https://design-system.service.gov.uk/. Suggested error wordings are given closely because the wording is the
point.

Fit: this guidance is tuned for one-off public transactions used by everybody, often under stress. It suits
applications, checkout, sign-up, claims and booking details. It fits less well for dense expert tools, browsing
and entertainment; each entry says so where GOV.UK itself does. Everything has been tested with UK users, so
localise addresses, names, dates and bank fields.

## 2.1 Questions and flow

- [GOVUK-001] RULE: Know why each question exists before asking it, and tell users why when it is not obvious.
  Allow "I do not know" when that is an honest answer. (GP/question-pages/) {form, trust}
- [GOVUK-002] RULE: Start with one question per page and merge only when research supports it. WHY: focus, and the
  label can double as the page heading so screen readers hear it once. HOW: put the `<label>` or `<legend>`
  inside the `<h1>`. WHEN NOT: expert or internal tools where people repeat and switch tasks fast; related items
  may share a page under a statement heading. (GP/question-pages/) {form, process, layout}
- [GOVUK-003] RULE: Every question page has a back link at the top, a heading and a continue button.
  (GP/question-pages/) {form, navigation}
- [GOVUK-004] RULE: Headings are specific to the page and never repeated across pages. Put the section name in a
  small caption above. (GP/question-pages/) {hierarchy, copy}
- [GOVUK-005] RULE: Label the main button "Continue", not "Next", and align it to the left edge of the form.
  (GP/question-pages/, GC/button/) {form, copy, layout}
- [GOVUK-006] RULE: Mark optional fields "(optional)". Never mark required ones with asterisks. HOW: for radio and
  checkbox groups the word goes in the legend. (GP/question-pages/) {form, copy}
- [GOVUK-007] RULE: Ask for each fact once. Reuse it by prefilling or offering it as a choice.
  (GP/question-pages/) {form}
- [GOVUK-008] RULE: Test without a progress indicator first; fix order, type and number of questions before adding
  one. If needed, use a plain "Question 3 of 9", with a total only when it is reliable. AVOID: the clickable
  all-steps bar. WHY: it is often unnoticed, takes space, scales badly on phones and breaks with conditional
  steps. One service removed a 12-step bar with no effect on completion. (GP/question-pages/) {form, navigation}
- [GOVUK-009] RULE: The back link and the browser Back button both return to the previous page as the user left it.
  After a one-time action such as payment, Back shows a sensible message and does not repeat the action.
  (GP/question-pages/, GC/back-link/) {navigation, error}
- [GOVUK-010] RULE: Hint text is one short sentence with no full stop and no links. WHY: screen readers read it all
  and do not say that part of it is a link. Longer explanations go in body text above the field.
  (GP/question-pages/, GC/text-input/) {form, copy, accessibility}
- [GOVUK-011] RULE: Avoid range sliders for answers. If used, give another way to enter the value.
  (GP/question-pages/) {form}
- [GOVUK-012] RULE: Before a complex service, ask a few simple questions and then show a result page: eligible or
  not, cost, how long, and what to do instead. WHEN NOT: when the rules fit on the start page.
  (GP/check-a-service-is-suitable/) {form, process}
- [GOVUK-013] RULE: A start page says what the service does, cost, rough time, what documents to have ready, and
  other ways to apply, with one action button. (GP/start-using-a-service/) {copy, layout}

## 2.2 Check answers, confirmation, long tasks

- [GOVUK-020] RULE: Show a "check your answers" page right before final submission. HOW: summary list with question,
  answer and a "Change" link per row; hidden text makes each link unique ("Change name").
  (GP/check-answers/, GC/summary-list/) {form, trust}
- [GOVUK-021] RULE: "Change" opens the question prefilled, and Continue returns straight to the check page unless
  the new answer raises new questions. (GP/check-answers/) {form, navigation}
- [GOVUK-022] RULE: The final button names the act ("Send your claim form"), and the page says nothing is sent until
  then. Show skipped optional answers as "Not provided". Leave out sections that do not apply.
  (GP/check-answers/) {copy, form}
- [GOVUK-023] RULE: For very long transactions, also offer a check page at the end of each section.
  (GP/check-answers/) {form}
- [GOVUK-024] RULE: A confirmation page gives a reference number if one exists, what happens next and when, contact
  details, likely next links, a feedback link and a way to save a record. (GP/confirmation-pages/)
  {feedback, trust}
- [GOVUK-025] RULE: Expect people to bookmark the confirmation page as a receipt. Keep the URL working, or show
  useful options on return. (GP/confirmation-pages/) {feedback, state}
- [GOVUK-026] RULE: Use a task list only when people cannot or will not finish in one sitting and need to choose the
  order. WHEN NOT: a fixed order (use save and return), or to show answers (use a summary list). First try to
  shorten the service. (GC/task-list/) {navigation, form, process}
- [GOVUK-027] RULE: Make the entire task row the link. WHY: users were seen clicking the status labels.
  (GC/task-list/) {component, navigation}
- [GOVUK-028] RULE: Use the fewest statuses that work: start with "Completed" and "Incomplete". HOW: Completed is
  plain black text with no background, so unfinished tasks stand out; "Cannot start yet" is grey and not
  linked; red is reserved for "There is a problem". Sentence case; adjectives, not verbs.
  (GP/complete-multiple-tasks/) {state, color, copy}
- [GOVUK-029] RULE: Name tasks with a verb or a clear noun phrase, short, and group many tasks into named steps.
  (GP/complete-multiple-tasks/) {copy, hierarchy}
- [GOVUK-030] RULE: Where a task has long or optional answers, ask "Have you completed this section?" and set the
  status from the reply. (GP/complete-multiple-tasks/) {form, state}

## 2.3 Validation and error messages

- [GOVUK-040] RULE: Validate when the user tries to move on, not when they leave a field. WHY: early checks hurt
  slow typists. WHEN NOT: where research shows a net benefit, such as a live character count.
  (GP/validation/) {error, form}
- [GOVUK-041] RULE: On failure, show the page again with everything the user typed, right or wrong. Prefix the
  `<title>` with "Error: ". (GP/validation/, GC/error-message/) {error, form}
- [GOVUK-042] RULE: Always show an error summary at the top, even for one error: heading "There is a problem", each
  message a link to its field, and keyboard focus moved to it. HOW: place it above the `<h1>` and below the back
  link; link to the first faulty part of a date, or the first radio or checkbox in a group.
  (GC/error-summary/) {error, accessibility, layout}
- [GOVUK-043] RULE: Repeat each message, word for word, beside its field: after the label and hint, in red, with a
  red border joining it to the question, and a visually hidden "Error:" in front.
  (GC/error-message/) {error, form, color}
- [GOVUK-044] RULE: Write each message for its own cause (empty, too long, wrong format, not allowed) and reuse the
  words of the label. HOW: instruction for empty fields ("Enter your first name"), description for limits
  ("First name must be 35 characters or less"). (GC/error-message/) {error, copy}
- [GOVUK-045] AVOID in messages: "please", "sorry", "valid" and "invalid", "oops", "forbidden", "you forgot",
  jargon and codes; also vague lines such as "This field is required" or "An error occurred". Leave out an
  example if one is already on screen. (GC/error-message/) {error, copy}
- [GOVUK-046] Wording patterns: yes or no question: "Select yes if [it is true]". Radio with more options: "Select
  [whatever it is]". Date part missing: "Date of birth must include a month". Impossible date: "[It] must be a
  real date". Wrong side of today: "[It] must be in the past". File: "The selected file must be smaller than
  2MB" or "The selected file must be a CSV or ODS". (GC/radios/, GC/date-input/, GC/file-upload/) {error, copy}
- [GOVUK-047] RULE: Accept harmless variation and clean it yourself: spaces, hyphens, brackets, full stops, case,
  stray characters around pasted or dictated text. (GP/validation/) {form, error}
- [GOVUK-048] RULE: Do not use field errors for ineligibility, missing permission or lack of capacity. Send the
  user to a page that explains and offers a next step. (GC/error-message/) {error, process}
- [GOVUK-049] RULE: Turn off browser validation with `novalidate` and do not add `required`. Always validate on the
  server; add client checks only for a proven need. NOTE: the W3C forms tutorial does use `required`. If you
  drop it, the label must carry the information. (GP/validation/,
  https://www.w3.org/WAI/tutorials/forms/validation/) {error, form}
- [GOVUK-050] RULE: Log how often each error appears and fix the question that causes it.
  (GC/error-message/) {error, research}

## 2.4 Choosing the input

- [GOVUK-060] RULE: One answer from a list: radios. Several, or a single on/off: checkboxes. Select: last resort.
  WHY selects fail: people cannot close them, type into them, mistake focus for selection, try to pinch-zoom, or
  do not realise the list scrolls. HOW: ask an earlier question that shortens the list.
  (GC/radios/, GC/checkboxes/, GC/select/) {form, component}
- [GOVUK-061] RULE: Never use a multi-select dropdown; use checkboxes. (GC/select/) {form}
- [GOVUK-062] RULE: Do not preselect answers to questions, because people miss the question or submit a wrong
  answer. WHEN NOT: settings and sort menus may have a default. (GC/radios/, GC/select/) {form, ethics}
- [GOVUK-063] RULE: Put radios and checkboxes to the left of their labels, stacked. Inline only for two short
  options. (GC/radios/) {form, layout}
- [GOVUK-064] RULE: Say how many can be chosen ("Select one option", "Select all that apply") when it may be
  unclear. (GC/radios/, GC/checkboxes/) {form, copy}
- [GOVUK-065] RULE: Offer "None of the above" or "I do not know" where true. A radio cannot be unselected. For
  checkboxes, put "none" last after an "or" divider, make it repeat the question, and have it clear the rest.
  (GC/radios/, GC/checkboxes/) {form}
- [GOVUK-066] RULE: Order options alphabetically by default. Order by frequency only with care, since it can embed
  bias. (GC/radios/) {form, ethics}
- [GOVUK-067] RULE: Reveal a follow-up field under an option only if it is one simple question; otherwise use the
  next page. Never from inline radios. Known gap: screen readers may not announce the reveal.
  (GC/radios/) {form, state}
- [GOVUK-068] RULE: Small radios and checkboxes suit filters and dense, repeated-use tools, not public questions.
  (GC/radios/) {form, component}
- [GOVUK-069] RULE: Labels sit above fields, in sentence case, with no colon. No placeholder text for labels,
  hints or examples. (GC/text-input/) {form, copy}
- [GOVUK-070] RULE: Size the field to the expected answer: postcode short, address line long. Text area height
  matches the expected length. (GC/text-input/, GC/textarea/) {form, layout}
- [GOVUK-071] RULE: Whole numbers: `inputmode="numeric"` on a text input. Decimals: `inputmode="decimal"`. Possible
  negatives: plain text, since some keypads lack a minus. AVOID `type="number"`: scrolling can change the value
  and bad input gets no explanation. (GC/text-input/) {form, mobile}
- [GOVUK-072] RULE: Units and currency go outside the box as a prefix or suffix and also in the label, because
  screen readers skip the decoration. Accept the symbol if typed. (GC/text-input/) {form}
- [GOVUK-073] RULE: Do not use `maxlength` to cut input. WHY: pasted text is trimmed silently. Let it run over, then
  explain. Show a character count only when a limit is truly needed, and set it above what most need.
  (GC/text-input/, GC/character-count/) {form, error}
- [GOVUK-074] RULE: Never block paste. (GC/text-input/, GC/password-input/) {form}
- [GOVUK-075] RULE: Space out characters in codes people copy from paper so they can check them.
  (GC/text-input/) {form, type}
- [GOVUK-076] RULE: Ask for a file only if essential, and let it be reused later in the journey.
  (GC/file-upload/) {form}

## 2.5 Asking for common facts

- [GOVUK-080] Dates people know (birth, passport issue): three text fields, day, month, year, in one group. Accept
  month names. Do not auto-jump between fields. Hint with a day of 13 or more and a single-digit month, for
  example 27 3 2007, to show the order and that no zeros are needed. For birth dates set `bday-day`,
  `bday-month`, `bday-year`. (GP/dates/, GC/date-input/) {form}
- [GOVUK-081] Dates people choose (appointments): a calendar only if the date is near, the weekday matters, or dates
  need comparing. Always allow typing too. Dates copied from a card: match the card's format. Hazy memories:
  accept "December 2017". Reminders: offer relative dates. (GP/dates/) {form}
- [GOVUK-082] Names: prefer one "Full name" field; it fits the widest range of names. Split only if you need the
  parts, as "First name" and "Last name", or "Given names" and "Family name" for international users. Accept all
  characters, set `spellcheck="false"` and `autocomplete`, do not ask for a title, and let people change their
  name later. (GP/names/) {form, ethics}
- [GOVUK-083] Addresses: a lookup plus a manual route when the lookup covers the country; separate fields when you
  know the countries and need the parts; one text area for mixed international addresses. Make only what you need
  mandatory. Postcode in any case or spacing. (GP/addresses/) {form}
- [GOVUK-084] Phone: accept spaces, brackets, dashes and country codes; validate with a library such as
  libphonenumber; `autocomplete="tel"`. Say why and when you will call, and offer another channel. AVOID input
  masks and showing the number back reformatted. (GP/phone-numbers/) {form, trust}
- [GOVUK-085] Email: say what it is for; `type="email"`, `autocomplete="email"`, `spellcheck="false"`; allow 254
  characters and show at least 30; warn about likely typos ("homtail.com") but let people proceed; play the
  address back. Ask for it twice only if research supports it. (GP/email-addresses/) {form}
- [GOVUK-086] Confirming email by link: only when email is critical or a wrong address would leak data. Links
  expire, work once, and can be resent. (GP/confirm-an-email-address/) {form, trust}
- [GOVUK-087] Passwords: minimum 8 characters, no maximum, block common ones, explain rules up front, no forced
  periodic changes, no hints or security questions. Provide show and hide, hidden by default; skip the "confirm
  password" field; `new-password` or `current-password`. (GP/passwords/, GC/password-input/) {form, trust}
- [GOVUK-088] Failed sign-in: do not reveal which part was wrong, clear the password, and allow 5 to 10 tries
  before locking. Reset with a time-limited link or code, and email the user when a reset happens.
  (GP/passwords/) {form, error, trust}
- [GOVUK-089] Text-message codes: one field, spaces accepted, 5 digits, valid 15 minutes; an easy "Not received a
  text message?" route. The old code stays valid when a new one is sent. (GP/confirm-a-phone-number/) {form}
- [GOVUK-090] Payment cards: all fields on one page in the order they appear on the card; accept spaces and dashes;
  show accepted card logos and highlight the match; write "card security code", not "CVV", and explain where it
  is for that card type. Do not assume the cardholder is the applicant. (GP/payment-card-details/) {form, trust}
- [GOVUK-091] Bank details: one field for the sort code, optional extras labelled "(if you have one)", other
  payment routes for people without an account, and country-specific fields only when needed.
  (GP/bank-details/) {form}
- [GOVUK-092] Accounts: do not require one if the service works without it. Let people get as far as possible first,
  give a reference number for status checks, label it "Create an account", and keep sign-up clearly separate from
  sign-in. No CAPTCHAs. (GP/create-accounts/) {form, trust, ethics}
- [GOVUK-093] Sensitive demographic questions: explain why, mark them optional, and place them after the main
  answers with a clear skip. (GP/equality-information/) {form, ethics, trust}

## 2.6 Buttons, content blocks, navigation, tables

- [GOVUK-100] RULE: One primary button per page. If you need many secondary ones, simplify or split the page.
  (GC/button/) {hierarchy, component}
- [GOVUK-101] RULE: Warning (red) buttons only for serious, hard-to-undo destruction. HOW: use an ordinary style
  for the first click and the red one on the confirm step. The words, not the red, carry the warning.
  (GC/button/) {component, color, trust}
- [GOVUK-102] RULE: Avoid disabled buttons: poor contrast and confusing. (GC/button/) {component, state}
- [GOVUK-103] RULE: Guard against double submission on the client and the server, and show progress on slow
  connections. (GC/button/) {feedback, error}
- [GOVUK-104] RULE: Hide content only when most users do not need it. Details: one or two short, minor items.
  Accordion: several sections, more than one open at once. Tabs: switch between a few sections, the first being
  the most used. AVOID tabs for comparing or for reading in order, accordions for forms, and nesting any of
  them. First try less content, headings or separate pages.
  (GC/tabs/, GC/accordion/, GC/details/) {layout, component}
- [GOVUK-105] RULE: Tab labels fit on one line, no tab is disabled, and the open tab is in the URL.
  (GC/tabs/) {component, navigation}
- [GOVUK-106] RULE: Use a notification banner rarely, for news not about the current task, one per page, just above
  the `<h1>`. People often miss them. Never for validation errors. (GC/notification-banner/) {feedback}
- [GOVUK-107] RULE: Serious consequences go in warning text. Inset text is easily overlooked on busy pages, so do
  not use it for critical content. (GC/warning-text/, GC/inset-text/) {hierarchy, copy}
- [GOVUK-108] RULE: Status tags are not clickable and must not look like buttons. HOW: light background, dark text,
  sentence case, adjectives. WHY: solid, upper-case tags were clicked in research. (GC/tag/) {component, state}
- [GOVUK-109] RULE: Breadcrumbs only for sites with levels; start at home and end at the parent. Never together with
  a back link, and never to show progress. On phones, collapse to first and last.
  (GC/breadcrumbs/, GC/back-link/) {navigation, mobile}
- [GOVUK-110] RULE: Add navigation links only to services that are used repeatedly and have no fixed order. Link
  the top sections, not everything. A linear journey needs none. (GP/navigate-a-service/) {navigation}
- [GOVUK-111] RULE: Paginate when one page would be too slow or most people need only the first pages. HOW: previous
  and next, current page, neighbours, first and last, with ellipses; page number in the `<title>`; filter and
  sort apply to the entire list and return to page 1; hide the control if there is one page. AVOID infinite
  scroll (keyboard users) and pagination for form steps. (GC/pagination/) {navigation, table}
- [GOVUK-112] RULE: Tables are for comparing, never for layout. Give a caption, `scope` on headers, and right-align
  numbers that will be compared. Reduce or split data before shrinking the text. (GC/table/) {table}
- [GOVUK-113] RULE: Use a summary list for label and value facts; keep the row borders if there are actions, since
  they help people using zoom. Use cards only for several items of the same kind. (GC/summary-list/)
  {table, layout}
- [GOVUK-114] RULE: Content column about two-thirds wide, no more than about 75 characters a line; design the
  small-screen single column first. Page maximum 1020px by default. Body text 19px on 25px, and no smaller on
  phones; spacing in 5px steps. (https://design-system.service.gov.uk/styles/layout/,
  https://design-system.service.gov.uk/styles/type-scale/, https://design-system.service.gov.uk/styles/spacing/)
  {layout, type, spacing}

## 2.7 When things break, and safety

- [GOVUK-120] Not found: title and heading "Page not found"; suggest checking the address; give a contact. No
  "404", jokes, blame or red. (GP/page-not-found-pages/) {error, copy}
- [GOVUK-121] Unexpected failure: "Sorry, there is a problem with the service", try again later, say whether
  answers were saved, give contact and alternatives. (GP/problem-with-the-service-pages/) {error, copy, trust}
- [GOVUK-122] Planned closure: say the day and time it returns, not "maintenance", plus what happened to saved
  answers. (GP/service-unavailable-pages/) {error, copy}
- [GOVUK-123] Services on abuse, stalking or whistleblowing: add a visible "Exit this page" control that clears the
  screen at once and works by keyboard, and explain it beforehand. (GP/exit-a-page-quickly/) {ethics, trust}
- [GOVUK-124] Contact details: same channel order everywhere, opening hours, charges, and expected waiting time.
  (GP/contact-a-department-or-service-team/) {trust, copy}

---

# 3. Interface pattern catalogue

Every entry is tagged `not Tidwell book`: nothing here comes from *Designing Interfaces*. Where an idea also
appears in Tidwell's free 1999 collection, the source says `TW99`; only the idea is used and no text is copied
(that page is all rights reserved). Terms such as "hub and spoke" and "one-window drilldown" are common trade
names.

More shorthand for this section:
- `TW99` = https://www.mit.edu/~jtidwell/common_ground_onefile.html
- `CDS <page>` = IBM Carbon. Base https://www.carbondesignsystem.com/building-blocks/core/ plus:
  data table `components/data-table/guidelines`; modal `components/modal/guidelines`; popover
  `components/popover/guidelines`; tooltip `components/tooltip/guidelines`; dialogs `patterns/dialogs`;
  notifications `patterns/notifications`; empty states `patterns/empty-states`; loading `patterns/loading`;
  filtering `patterns/filtering`; search `patterns/search`; forms `patterns/forms`; disabled states
  `patterns/disabled-states`; common actions `patterns/common-actions`
- `PRT` = https://primer.style/product/components/data-table/guidelines/

`NOTE` after a source means that part is my own practice advice and was not found in the cited page. A line ending
`(NOTE)` is likewise mine, added so that every entry has all four fields.

## 3.1 Navigation structures

- [PAT-001] **Hub and spoke**. {navigation, mobile}
  Use when: a phone app or kiosk has a few separate tasks and people usually do one per visit, such as check in for
  a flight.
  Avoid when: people switch between areas all the time; every switch costs a trip through the hub.
  How: a home screen listing the tasks with their status; inside a task, hide other navigation; one clear way back;
  land at home with the result shown.
  Common mistake: a hub made of plain icons with no live information, so it is only a toll gate.
  source: https://www.nngroup.com/articles/mobile-navigation-patterns/; TW99 (Central Working Surface, Clear Entry
  Points); status and mistake NOTE. `not Tidwell book`
- [PAT-002] **Fully connected (global navigation)**. {navigation}
  Use when: there are about 2 to 7 top sections and people move freely between them.
  Avoid when: the job is linear (checkout, application): remove it there. On phones a visible bar stops working at
  more than about five items.
  How: same order and place on every page; mark the current section with more than colour; plain nouns people use;
  visible on wide screens rather than behind a menu icon; put utilities (account, language, help) apart.
  Common mistake: menu labels copied from the organisation chart.
  source: TR#consistent-navigation; GP/navigate-a-service/; https://primer.style/product/ui-patterns/navigation/;
  https://www.nngroup.com/articles/mobile-navigation-patterns/; the 2 to 7 range and mistake NOTE. `not Tidwell book`
- [PAT-003] **Multi-level (global plus local)**. {navigation, layout}
  Use when: sections hold many pages: docs, shops, admin consoles.
  How: global bar for sections, side list for pages in the section, at most two levels showing in the side list;
  open the branch holding the current page and mark it with `aria-current="page"`; short labels.
  Avoid when: there are fewer than about five local pages (use tabs or in-page links).
  Common mistake: three nested levels in a side menu; clicking a parent only sometimes navigates.
  source: https://carbondesignsystem.com/components/UI-shell-left-panel/usage/;
  https://designsystem.digital.gov/components/side-navigation/; last mistake NOTE. `not Tidwell book`
- [PAT-004] **Stepwise (wizard)**. {navigation, form, process}
  Use when: the task is rare, unfamiliar or branching, and order matters.
  Avoid when: experts repeat it daily, or people need to see and compare all settings at once.
  How: one topic per step; Back never loses data; show step and heading ("Step 2 of 4: Delivery") in the `<title>`
  too; skip steps that do not apply; review before the end; allow leaving and resuming.
  Common mistake: Next disabled with no reason; the step count changes mid-way.
  source: https://www.nngroup.com/articles/wizards/; https://www.w3.org/WAI/tutorials/forms/multi-page/;
  https://designsystem.digital.gov/components/step-indicator/; TW99 (Step-by-Step Instructions).
  NOTE: GOV.UK advises testing without a step indicator first (GOVUK-008). `not Tidwell book`
- [PAT-005] **Pyramid (list plus previous and next)**. {navigation}
  Use when: people read or judge a set in sequence: photos, lessons, applications to review.
  How: a parent list, items with Previous and Next named by title, position ("4 of 12"), a link up to the list; keep
  the order and filter of the list.
  Avoid when: items are unrelated; Next is then a guess.
  Common mistake: Next follows a different order from the list the user came from.
  source: GC/pagination/ (block style for related pages); TW99 (Navigable Spaces); the rest NOTE.
  `not Tidwell book`
- [PAT-006] **Breadcrumbs**. {navigation}
  Use when: a hierarchy three or more levels deep, or people land deep from search.
  Avoid when: the site is flat or linear, or as the only navigation.
  How: show the place in the hierarchy, not the click history; start at Home; every item is a real page except the
  current one, which is plain text; one trail even if a page has several parents; `<nav aria-label="Breadcrumb">`
  with an ordered list. Phones: do not wrap; show just the parent, or first and last.
  Conflict: GOV.UK ends the trail at the parent; NN/g and USWDS include the current page.
  Common mistake: tiny links with no spacing on phones.
  source: https://www.nngroup.com/articles/breadcrumbs/; APG/breadcrumb/; GC/breadcrumbs/;
  https://designsystem.digital.gov/components/breadcrumb/. `not Tidwell book`
- [PAT-007] **Escape hatch**. {navigation, trust}
  Use when: people are inside a wizard, modal, full-screen tool, error page or deep link with little navigation.
  Avoid when: never; but do not let it compete with the main action inside a checkout or wizard. (NOTE)
  How: one labelled way to a known place ("Exit to dashboard", site logo to home); say what happens to unsaved work;
  works even if the rest of the page failed.
  Common mistake: a dead-end 404 or a payment failure with no route onward.
  source: TW99 (Go Back to a Safe Place); GP/page-not-found-pages/; unsaved work NOTE. `not Tidwell book`
- [PAT-008] **Clear entry points**. {navigation, hierarchy}
  Use when: a home or landing screen serves several kinds of visitor.
  Avoid when: the product does one thing; then go straight to it. (NOTE)
  How: a few doors named by task ("Book", "Manage booking", "Check in"), the commonest largest; search beside them;
  promotions lower.
  Common mistake: a hero slogan and ten equal cards.
  source: TW99 (Clear Entry Points); size, order and mistake NOTE. `not Tidwell book`
- [PAT-009] **Tabs as local navigation**. {navigation, component}
  Use when: two to about six sibling views of one thing: Overview, Activity, Settings.
  Avoid when: people compare views, read in order, or labels wrap.
  How: if the URL changes they are links in a `<nav>`; if they swap panels on the page use the tabs roles. Do not
  mix the two in one bar. Narrow screens: let the row scroll with a cut-off tab showing, or stack sections.
  Common mistake: tabs used as wizard steps, or a tab bar whose last items are cut off with no sign of more.
  (NOTE)
  source: https://primer.style/product/ui-patterns/navigation/; GC/tabs/; APG/tabs/;
  https://web.dev/learn/design/ui-patterns; the count NOTE. `not Tidwell book`
- [PAT-010] **Fly-out and mega menus**. {navigation, accessibility}
  Use when: a broad site where showing second-level links saves page loads.
  Avoid when: there are few links, or the audience is mainly on touch screens. (NOTE)
  How: open on click or on a separate button, not only on hover; on hover, delay closing by about a second; mark
  with an icon and `aria-expanded`; Esc closes; do not open while tabbing past; repeat the links on the section
  page.
  Common mistake: the menu vanishes when the pointer cuts the corner.
  source: https://www.w3.org/WAI/tutorials/menus/flyout/; A11Y-075; click-first NOTE. `not Tidwell book`
- [PAT-011] **Hidden menu (hamburger)**. {navigation, mobile}
  Use when: there are too many links for a small screen, after trying a visible row or bottom bar first. It suits
  content sites people browse more than task apps.
  Avoid when: wide screens have the room. Hidden links are found least.
  How: the word "Menu" with the icon; `aria-expanded`; focus moves in and back; surface the top two or three tasks
  outside it.
  Common mistake: an unlabelled icon hiding the only route to a key feature.
  source: https://web.dev/learn/design/ui-patterns; https://www.nngroup.com/articles/mobile-navigation-patterns/;
  focus NOTE. `not Tidwell book`
- [PAT-012] **State in the URL**. {navigation, state}
  Use when: any view someone might reload, bookmark or send to a colleague. (NOTE)
  Avoid when: the state is private or throwaway: tokens, personal data, half-typed text, an open tooltip. (NOTE)
  How: tabs, filters, sort, page, search, and open item go in the URL, so reload, Back, bookmark and share work. Back
  closes an overlay that looks like a page.
  Common mistake: a single-page app where Back leaves the site.
  source: GC/tabs/; https://primer.style/product/ui-patterns/navigation/;
  https://www.nngroup.com/articles/bottom-sheet/; extent NOTE. `not Tidwell book`

## 3.2 Page layout

- [PAT-020] **One main area**. {layout, hierarchy}
  Use when: nearly always: people come to a screen for one job.
  Avoid when: two things must be seen together to do the job; then use two panels (PAT-030). (NOTE)
  How: the main thing takes about two-thirds of the width and the first screen; helpers go to the side or below;
  text no wider than about 75 characters. Narrow screens: main content first in the DOM.
  Common mistake: side panels as heavy as the content.
  source: https://design-system.service.gov.uk/styles/layout/;
  https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts; TW99 (Central Working
  Surface). `not Tidwell book`
- [PAT-021] **Titled groups**. {layout, spacing, hierarchy}
  Use when: a page holds more than about seven related items.
  Avoid when: the page has only a few items; headings then add noise. (NOTE)
  How: group by meaning, not to fill a grid; heading for each; more space between groups than inside; about ten items
  at most in a group; space before boxes, and boxes before lines.
  Common mistake: nested boxes; groups invented for symmetry.
  source: TW99 (Small Groups of Related Things). `not Tidwell book`
- [PAT-022] **Same frame on every page**. {layout, system}
  Use when: any product with more than a couple of pages. (NOTE)
  Avoid when: a focused flow (sign-in, checkout) that is better with a reduced frame. (NOTE)
  How: header, navigation, title, primary action and help keep their place; only the content changes. Different page
  types may have different frames, but few.
  Common mistake: the primary action or page title moves from screen to screen. (NOTE)
  source: TW99 (Repeated Framework); TR#consistent-navigation; U/consistent-help.html; last clause NOTE.
  `not Tidwell book`
- [PAT-023] **Hide the rare**. {layout, component}
  Use when: options are used in roughly a fifth of visits or fewer.
  Avoid when: hiding essentials, prices, errors, or anything all users need.
  How: put the opener right beside what it extends; label it with what is inside ("Delivery options"), not "More";
  remember that it was opened.
  Common mistake: accordions used to make a long page look short.
  source: TW99 (Optional Detail On Demand); GC/details/; GC/accordion/. `not Tidwell book`
- [PAT-024] **Dashboard**. {layout, table}
  Use when: people check status often and then act.
  How: lead with what needs action; each number has a label, unit, period and comparison; fixed positions; click
  through to detail; show when it was updated. Refresh can be paused (A11Y-070).
  Avoid when: it is a wall of charts nobody acts on.
  Common mistake: ten equal tiles; totals with no time range.
  source: TW99 (Status Display); U/pause-stop-hide.html; the rest NOTE. `not Tidwell book`
- [PAT-025] **Occasional screen or daily tool**. {layout, process}
  Use when: setting density, tone and help level for a new screen. (NOTE)
  Avoid when: one screen must serve both groups; then default to the occasional user and add a compact option.
  (NOTE)
  How: decide first. Daily tool: dense, small explanations, shortcuts, all space used. Occasional screen: larger, few
  choices, words spelled out, nothing to remember.
  Common mistake: marketing-page spacing in an admin tool, or admin density in a sign-up.
  source: TW99 (Sovereign Posture, Helper Posture); mistake NOTE. `not Tidwell book`
- [PAT-026] **Adapting to width**. {layout, mobile}
  Use when: every web page. (NOTE)
  Avoid when: never skip it; but do not add a breakpoint per device, add one where the content breaks. (NOTE)
  How: small screen first. Think in panes: one below about 768px, two above, a third only when very wide (about
  1400px). Panes move, hide, or change form (bottom sheet becomes side sheet); buttons, inputs and text get a
  maximum width. Nothing is removed.
  Common mistake: a phone layout stretched across a monitor.
  source: https://primer.style/product/getting-started/foundations/layout/;
  https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout;
  https://web.dev/learn/design/ui-patterns. `not Tidwell book`
- [PAT-027] **Sticky header or bar**. {layout, navigation}
  Use when: people need it all the way down: table header, filters on results, cart total.
  Avoid when: height is short: phones in landscape, or 400% zoom.
  How: one bar, thin; un-stick on short viewports with a height media query; set `scroll-padding` (WEB-014).
  Common mistake: header, promo strip and cookie bar all sticky.
  source: U/focus-not-obscured-minimum.html; T/css/C43; use cases NOTE. `not Tidwell book`

## 3.3 Lists and collections

- [PAT-030] **Two-panel (list and detail)**. {layout, navigation}
  Use when: people move through many items and need each one's content: mail, tickets, files, settings.
  Avoid when: the screen is narrow, or items must be compared (use a table).
  How: list on the start side, detail beside it; selection updates detail at once; mark the selected row; each
  item has its own URL; up and down arrows move the selection; on narrow screens turn it into PAT-031.
  Common mistake: losing list scroll and filters when returning; an empty detail pane with no hint at first load.
  source: TW99 (Overview Beside Detail); https://primer.style/product/ui-patterns/navigation/; URL and
  arrows NOTE; https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts (narrow screens,
  placeholder pane). `not Tidwell book`
- [PAT-031] **One-window drilldown**. {navigation, mobile}
  Use when: phones, narrow panels, or deep hierarchies where one level at a time is clearer.
  Avoid when: people hop between siblings; each hop costs two moves.
  How: the list is replaced by the item; a back control names the parent; restore scroll position, filters and
  focus on the row left; add previous and next to cut trips.
  Common mistake: browser Back leaves the site instead of closing the item.
  source: TW99 (Go Back One Step); GC/back-link/; focus and restore details NOTE. `not Tidwell book`
- [PAT-032] **List with inlay (expand in place)**. {component, layout}
  Use when: the extra detail is small and context around the row matters: FAQs, order lines, log entries.
  Avoid when: detail is long, needs editing, or rows must be compared; people leave rows open and the list
  becomes cluttered.
  How: a real button with `aria-expanded`; push rows down, do not overlay; allow several open; load slow detail
  on opening.
  Common mistake: expanding on row click when the row also holds links and checkboxes.
  source: https://www.nngroup.com/articles/data-tables/; APG/disclosure/; CDS data table (expandable).
  `not Tidwell book`
- [PAT-033] **Cards**. {component, layout, image}
  Use when: browsing, above all where items are told apart by picture or are of mixed kinds on one page.
  Avoid when: people search for one item, rank or compare (list or table scans faster and takes less room), or merely
  to box content.
  How: `<ul>` of cards; heading first in the markup; one clear destination; same field order in each card; leave out
  anything identical on all cards; fix the image ratio; use real buttons for any second action.
  Common mistake: wrapping the whole card in a link that also contains buttons; equal emphasis on every field.
  source: https://www.nngroup.com/articles/cards-component/; https://designsystem.digital.gov/components/card/;
  https://www.nngroup.com/articles/data-tables/; nested-link point NOTE. `not Tidwell book`
- [PAT-034] **Pagination**. {navigation, table}
  Use when: people look for something, compare, return later or need the end: search results, tables, admin lists.
  Avoid when: there is only one page, or the pages are steps in a form.
  How: URL per page; current, neighbours, first, last, previous, next on one line; total count; start near 20 rows;
  keep position when coming back from an item; changing sort or filter returns to page 1.
  Common mistake: sorting only the visible page.
  source: GC/pagination/; https://designsystem.digital.gov/components/pagination/;
  https://primer.style/product/components/data-table/guidelines/. `not Tidwell book`
- [PAT-035] **Load more button**. {navigation, mobile}
  Use when: browsing on phones or shops where people sample more but still need the footer. A fair default between
  the other two.
  Avoid when: people need page 40 or a stable place to cite.
  How: "Showing 24 of 312" beside the button; after loading, move focus to the first new item; update the URL so
  reload and Back restore the same depth; reserve space (CWV-024).
  Common mistake: focus thrown to the top of the page; count missing.
  source: https://www.nngroup.com/articles/infinite-scrolling-tips/;
  https://addyosmani.com/blog/infinite-scroll-without-layout-shifts/; focus and URL NOTE. `not Tidwell book`
- [PAT-036] **Infinite scroll**. {navigation, mobile}
  Use when: an endless, equal-value stream watched for pleasure: social feeds, photo walls.
  Avoid when: the task is finding, comparing, or reaching a footer. GOV.UK advises against it for keyboard users.
  How: `role="feed"` with labelled articles; a visible loading sign; restore position after Back; footer links
  moved elsewhere; page markers or a Load more every few batches.
  Common mistake: no loading sign, so people think the list ended; Back returns to the top.
  source: https://www.nngroup.com/articles/infinite-scrolling-tips/; APG/feed/; GC/pagination/. `not Tidwell book`
- [PAT-037] **Carousel**. {image, layout, motion}
  Use when: a side list of extras on a narrow screen: related products, photos of one item.
  Avoid when: the content matters. Many people never see the later slides.
  How: a scroll-snap row with part of the next item showing; visible previous and next buttons; no auto-advance,
  or a pause button placed first that also stops on focus and hover; on wide screens show a grid.
  Common mistake: auto-rotating hero with key messages on slide 3; dots as the only control.
  source: https://web.dev/learn/design/ui-patterns; APG/carousel/; U/dragging-movements.html. `not Tidwell book`

## 3.4 Data tables

- [PAT-040] **Use a table at all**. {table}
  Use when: people compare values across rows, find rows by criteria, or act on many records.
  Avoid when: most cells are empty, content is long prose, or there is nesting (list or tree). For spreadsheet-like
  editing use a data grid.
  How: `<caption>`, `<th scope>`, one kind of data per column, same unit down a column, short headers. First
  column is a human-readable name, not a generated ID. Order columns by importance; keep related ones adjacent.
  Common mistake: two facts in one column, so sorting is meaningless.
  source: https://www.nngroup.com/articles/data-tables/; PRT; GC/table/. `not Tidwell book`
- [PAT-041] **Sorting**. {table}
  Use when: order helps find or rank. Start with a sensible default order and show it.
  Avoid when: cells are merged, or the phone layout stacks rows (the headers vanish; offer a sort menu).
  How: a button filling the header cell; `aria-sort` on the sorted column only; the unsorted icon differs in shape
  from the up and down arrows; sort on the server across all rows.
  Common mistake: sorting numbers, dates or versions as text.
  source: APG/table/examples/sortable-table/; https://designsystem.digital.gov/components/table/; last item NOTE.
  `not Tidwell book`
- [PAT-042] **Table filters**. {table, search}
  Use when: more rows than a screen or two.
  Avoid when: the table is short enough to scan; use sorting alone. (NOTE)
  How: search and the two or three most used filters above the table, the rest behind "More filters"; show active
  filters as removable chips with a result count; keep them in the URL; make "filtered" obvious.
  Common mistake: a filtered table that looks complete.
  source: https://www.nngroup.com/articles/data-tables/; CDS filtering; chip and URL details NOTE.
  `not Tidwell book`
- [PAT-043] **Sticky header and first column**. {table, layout}
  Use when: the table is taller or wider than the screen.
  Avoid when: the table fits on the screen, or two sticky bars are already in use. (NOTE)
  How: `position: sticky` on `th` inside a scrolling wrapper; opaque background; a shadow once content slides
  under; the wrapper has `tabindex="0"` and a label so keyboards can scroll it.
  Common mistake: sticky header plus sticky toolbar eating half a phone screen, or hiding focused cells.
  source: https://www.nngroup.com/articles/data-tables/; https://www.nngroup.com/articles/mobile-tables/; CSS and
  tabindex details NOTE. `not Tidwell book`
- [PAT-044] **Number and text alignment**. {table, type}
  Use when: any column of figures people compare or add. (NOTE)
  How: right-align amounts and counts, with their headers; same decimals throughout; `tabular-nums`; unit in the
  header; text at the start edge. Codes, phone numbers and dates are not amounts, so align them as text.
  Avoid: centring numbers.
  Common mistake: right-aligned numbers under a left-aligned header.
  source: PRT; https://designsystem.digital.gov/components/table/; GC/table/; header and centring NOTE.
  `not Tidwell book`
- [PAT-045] **Density**. {table, spacing}
  Use when: compact rows suit experts scanning all day; roomy rows suit occasional or touch users.
  Avoid when: the audience is occasional or on touch: do not go below 40px rows. (NOTE)
  How: Carbon's row heights are a usable scale: 24, 32, 40 (default), 48, 64px, header the same height as rows. Use
  64 only for two-line rows. Separate rows with thin lines or light stripes, and highlight on hover.
  Offer a density switch only for daily tools.
  Common mistake: cutting text size or target size to gain rows, below 24px targets.
  source: CDS data table; the switch and mistake NOTE. `not Tidwell book`
- [PAT-046] **Row actions and bulk actions**. {table, component}
  Use when: people act on records from the list, one or many at a time. (NOTE)
  How: one or two actions stay visible in the row; more go in a menu at the row end. Bulk: checkbox column, header
  checkbox with a mixed state, and an action bar that appears with "3 selected" and Cancel. Say whether "select
  all" means this page or all 1,240.
  Avoid when: actions appear on hover only; touch and keyboard users miss them.
  Common mistake: bulk delete with no count and no undo.
  source: CDS data table; https://www.nngroup.com/articles/data-tables/; TW99 (Actions for Multiple Objects);
  "select all" scope NOTE. `not Tidwell book`
- [PAT-047] **Editing a record from a table**. {table, form}
  Use when: people correct or complete records while looking at others. (NOTE)
  How: narrow table, few fields: edit in place, with the row clearly in edit mode. More fields: a non-modal side
  panel, so other rows stay visible for reference. Long or risky: a page.
  Avoid when: a modal covers the rows people want to copy from.
  Common mistake: silent save on blur with no sign it worked.
  source: https://www.nngroup.com/articles/data-tables/; last item NOTE. `not Tidwell book`
- [PAT-048] **Tables on phones**. {table, mobile}
  Pick by task. Comparing numbers: keep the table, scroll sideways, stick the first column, let the last visible
  column be cut off to show there is more. Looking up one record: stack each row as label and value pairs. Many
  columns: drop minor ones or let people choose. Huge data: ask for the item first, then show it.
  Avoid: asking people to rotate the phone; shrinking text.
  Common mistake: stacking a table people need to compare.
  source: https://www.nngroup.com/articles/mobile-tables/; https://designsystem.digital.gov/components/table/; PRT.
  `not Tidwell book`
- [PAT-049] **Empty, loading and long cells**. {table, state}
  Use when: any table with optional fields, slow data or long text. (NOTE)
  Avoid when: a reason is known and matters; then write it rather than leave a blank. (NOTE)
  How: leave missing cells blank or say why ("Not set"), not a dash or cross; skeleton rows for loading; wrap long
  text first, truncate last with a way to read it; replace an empty table with an empty state.
  Common mistake: a dash that could mean zero, unknown or not applicable. (NOTE)
  source: PRT; CDS data table. `not Tidwell book`

## 3.5 Actions

- [PAT-050] **Action hierarchy**. {hierarchy, component}
  Use when: any view with more than one action. (NOTE)
  Avoid when: all actions really are equal, as in a toolbar; then make none primary. (NOTE)
  How: one primary action per view; secondary as outline or plain; put it where the eye ends. Left-aligned forms:
  primary at the bottom left, first. Dialogs: bottom right, primary last. Pick one rule and keep it.
  Common mistake: two filled buttons of equal weight; "Submit" or "OK" instead of the verb.
  source: https://primer.style/product/ui-patterns/saving/; CDS forms; GC/button/. `not Tidwell book`
- [PAT-051] **Actions next to their object**. {component, layout}
  Use when: an action affects one thing on a page of many.
  Avoid when: the same action applies to many rows; then add bulk actions (PAT-046). (NOTE)
  How: keep it beside or inside the object, separate from page-level actions; overflow menu for the rare ones; if
  drag or a shortcut exists, show another visible route.
  Common mistake: a toolbar far away whose target is unclear.
  source: TW99 (Localized Object Actions). `not Tidwell book`
- [PAT-052] **Undo, confirm, or type to confirm**. {trust, feedback}
  Use when: an action deletes, sends, pays or overwrites. (NOTE)
  How: easy to reverse: just do it and offer Undo. Hard to reverse: confirm, naming the item and what will be lost.
  Very costly or wide: type the name. Name both buttons by outcome ("Delete 3 files", "Keep files"), and do not
  make the destructive one the default. Return to the list and show the result.
  Avoid when: confirming routine acts; people learn to click through.
  Common mistake: "Are you sure?" with Yes and No, or repeating the request without its consequences.
  source: https://www.nngroup.com/articles/confirmation-dialog/; CDS common actions; TW99 (Reality Check);
  https://designsystem.digital.gov/components/modal/.
  `not Tidwell book`
- [PAT-053] **Disabled, read-only, or hidden**. {state, component}
  Use when: an action exists but this user cannot take it now. (NOTE)
  How: temporarily unavailable and fixable: keep it enabled and explain on click, or disable with the reason beside
  it. Viewable but not editable: read-only text at full contrast. Never allowed for this user: hide it.
  Avoid when: a Submit button is greyed out until the form is valid; people cannot tell what is missing.
  Common mistake: the reason sits in a tooltip on a disabled button that cannot receive focus.
  source: CDS disabled states; https://primer.style/product/ui-patterns/saving/; GC/button/;
  https://designsystem.digital.gov/components/form/. NOTE: Carbon allows disabling on short forms; the other
  three advise against. `not Tidwell book`
- [PAT-054] **Long-running action**. {feedback, state}
  Use when: work takes more than about a second. (NOTE)
  Avoid when: the result is near instant; feedback would only flash. (NOTE)
  How: react at once; the button shows a busy label and ignores repeats; show progress if measurable; over about 10
  seconds let people carry on elsewhere and notify at the end; offer Cancel; on failure keep their input.
  Common mistake: a full-screen spinner for a background job.
  source: https://primer.style/product/ui-patterns/loading/; TW99 (Progress Indicator); GC/button/.
  `not Tidwell book`
- [PAT-055] **Toolbar**. {component}
  Use when: an editor or canvas has three or more frequent tools.
  Avoid when: there are one or two actions, or it is plain page navigation. (NOTE)
  How: `role="toolbar"`, one Tab stop, arrow keys inside; group by function; text labels or tooltips on icons; most
  used first; overflow into a menu when narrow.
  Common mistake: making every icon its own Tab stop; unlabelled icons. (NOTE)
  source: APG/toolbar/; TW99 (Toolbox). `not Tidwell book`

## 3.6 Forms and input

- [PAT-060] **Good defaults**. {form}
  Use when: most people would pick the same safe value: country from locale, today for a start date, last used.
  Avoid when: the choice is sensitive, legal, costs money or could go unnoticed (GOVUK-062). Never pre-tick consent.
  How: show the value as editable; derive it from earlier answers; the default must do no harm if ignored.
  Common mistake: a default that benefits the company, such as an add-on or newsletter.
  source: TW99 (Good Defaults); CDS forms; consent point NOTE. `not Tidwell book`
- [PAT-061] **Structured format (several boxes)**. {form}
  Use when: the format is fixed and familiar everywhere you operate: day, month and year.
  Avoid when: formats vary by country, or people paste the value: phone, card, one-time code.
  How: size boxes to content; a group label and a label each; Backspace and paste work across boxes; no automatic
  jumping.
  Common mistake: six single-digit code boxes that reject paste.
  source: TW99 (Structured Text Entry); GC/date-input/; U/accessible-authentication-minimum.html.
  `not Tidwell book`
- [PAT-062] **Forgiving format**. {form}
  Use when: people know the value but write it differently: phones, dates, postcodes, money, search.
  How: one box; accept separators, case, symbols; clean it on the server; when ambiguous, echo your reading ("5
  March 2027, is that right?") rather than guess.
  Avoid: input masks. USWDS's own mask component failed its WCAG 2.1 AA test.
  Common mistake: "Enter numbers only".
  source: TW99 (Forgiving Text Entry); GP/validation/; GP/phone-numbers/;
  https://designsystem.digital.gov/components/input-mask/; echo advice NOTE. `not Tidwell book`
- [PAT-063] **When to validate**. {form, error}
  Default: on submit, then an error summary plus messages by the fields. After a failed submit, re-check a field as
  the user edits so the error clears promptly. GOV.UK and Primer agree on submit first; the live re-check is Primer's.
  Go live only for: password rules, character limits, username availability.
  Avoid when: showing an error while someone is still typing for the first time.
  How: `aria-invalid="true"` and `aria-describedby`; move focus to the summary or first bad field; if a check takes
  over a second show a busy sign.
  Conflict: Carbon and NN/g recommend checking as each field loses focus. If you do, never flag an untouched empty
  field. After about three failures on one field, offer extra help.
  Common mistake: green ticks on every field; errors shown only in a tooltip, a modal or the summary.
  source: GP/validation/; https://primer.style/product/ui-patterns/forms/; CDS forms;
  https://www.nngroup.com/articles/errors-forms-design-guidelines/.
  `not Tidwell book`
- [PAT-064] **Autocomplete and combobox**. {form, search}
  Use when: one value from a long known list (airport, country) or free text with helpful suggestions.
  Avoid when: under about seven options (radios), or the public service must work for everyone: USWDS currently
  prefers a plain select because of screen reader problems with its combobox.
  How: APG combobox keys: Down opens, Enter picks, Esc closes and keeps the old value; match synonyms and codes; keep
  typed text; say "No matches"; announce the count.
  Common mistake: the value is lost when focus leaves without picking; one dropdown silently changing another.
  source: APG/combobox/; https://designsystem.digital.gov/components/combo-box/; the count of seven NOTE.
  `not Tidwell book`
- [PAT-065] **Required and optional**. {form, copy}
  Use when: a form mixes required and optional fields. (NOTE)
  Avoid when: every field is needed, as in sign-in; no marks are required. (NOTE)
  How: remove fields first. Then mark the minority: if most are required, write "(optional)" on the rest; if most are
  optional, write "(required)". Use the same rule everywhere.
  Conflict: Primer marks all required fields visibly; GOV.UK marks only optional ones.
  Common mistake: a lone asterisk with no key.
  source: CDS forms; GP/question-pages/; https://primer.style/product/ui-patterns/forms/. `not Tidwell book`
- [PAT-066] **Save button or autosave**. {form, state, trust}
  Avoid when: autosaving anything that sends, pays, publishes or changes access. (NOTE)
  Use Save when: text fields, checkbox and radio groups, native selects, anything with consequences.
  Use autosave when: a switch or single pick whose effect is immediate, or long documents.
  How: never mix both in one form; warn before leaving with unsaved changes; keep the Save button enabled; on failure
  keep the data. For documents show "Saved just now".
  Common mistake: a settings page where some controls save and others wait.
  source: https://primer.style/product/ui-patterns/saving/; document advice NOTE. `not Tidwell book`
- [PAT-067] **Long forms**. {form, process}
  Use when: the form is too long to finish in one short look. (NOTE)
  How: cut questions; split by topic; one column, labels on top; a page or section per topic; save progress; review
  at the end; show steps only when it helps. No time limit, or an extendable one.
  Avoid: accordion forms (errors hide in closed sections), two-column fields, side-by-side labels.
  Common mistake: splitting it into steps without removing any questions. (NOTE)
  source: https://www.w3.org/WAI/tutorials/forms/multi-page/; GC/accordion/;
  https://primer.style/product/ui-patterns/forms/; hidden-error reason NOTE. `not Tidwell book`
- [PAT-068] **Conditional questions**. {form}
  Use when: a question matters only after a particular answer. (NOTE)
  Avoid when: the follow-up has several parts, or the trigger is an inline yes or no. (NOTE)
  How: reveal one simple follow-up directly under its trigger, indented; otherwise the next page. Clear or ignore
  hidden answers on submit.
  Common mistake: validating hidden fields.
  source: GC/radios/; https://primer.style/product/ui-patterns/forms/; last two NOTE. `not Tidwell book`
- [PAT-069] **Slider**. {form}
  Use when: a rough value on a range with live effect: volume, price filter, opacity.
  Avoid when: an exact number matters, or for survey answers.
  How: pair with a number field; allow click on the track; show the value.
  Common mistake: a price slider that cannot hit a round number. (NOTE)
  source: TW99 (Sliding Scale); U/dragging-movements.html; GP/question-pages/. `not Tidwell book`
- [PAT-070] **Checkout, address and payment**. {form, mobile, trust}
  Use when: taking an order, booking or fee. (NOTE)
  Avoid when: never add upsell screens between payment details and the final button. (NOTE)
  How: guest checkout; `autocomplete` with `shipping` and `billing` prefixes; "same as delivery" ticked by a clear
  choice; `inputmode="numeric"` for cards; button labels say the next step ("Continue to payment"); show total
  and what happens next; disable after click only to stop double payment.
  Common mistake: a sign-in modal in the middle of checkout.
  source: https://web.dev/articles/payment-and-address-form-best-practices;
  https://www.nngroup.com/articles/modal-nonmodal-dialog/; guest and total NOTE. `not Tidwell book`

## 3.7 Search and filtering

- [PAT-080] **Search box**. {search, navigation}
  Use when: many items, or people arrive knowing a name.
  Avoid when: the site has a handful of pages; good navigation is enough. (NOTE)
  How: an open box, not just an icon, on home and content-heavy pages; at least 27 characters wide; a real label
  (it may be visually hidden); a submit button that includes the word "Search"; keep the query in the box on the
  results page; simple search first, advanced as a link.
  Conflict: Carbon says skip the label and rely on icon and placeholder. Keep at least a hidden label; WCAG needs a
  name.
  Common mistake: clearing the query on the results page.
  source: https://designsystem.digital.gov/components/search/; CDS search. `not Tidwell book`
- [PAT-081] **Suggestions while typing**. {search}
  Use when: the data is small and fast, or common queries can be predicted.
  Avoid when: searching is slow or costly; then search on Enter.
  How: recent searches on focus, matches while typing; wait briefly between keystrokes; Enter always searches for
  what was typed, not a highlighted guess; ignore stale replies.
  Common mistake: the list covers the search button, or Enter opens a suggestion nobody chose. (NOTE)
  source: CDS search; timing, Enter and stale replies NOTE. `not Tidwell book`
- [PAT-082] **Results page**. {search}
  Use when: a search is broad or slow, so results deserve their own page. (NOTE)
  Avoid when: a small in-page list; filter it in place instead. (NOTE)
  How: count, query, sort and filters at the top; matched words visible; type or section shown per item; URL holds
  everything; the count is announced (A11Y-100).
  Common mistake: results with no hint why they matched. (NOTE)
  source: CDS search; U/status-messages.html; matched words and URL NOTE. `not Tidwell book`
- [PAT-083] **Filters: apply at once or with a button**. {search, performance}
  Avoid when: the list is short; sorting or plain search is enough. (NOTE)
  Apply at once when: results return in under a second and people explore one filter at a time.
  Apply button when: several filters are usual, the site is slow, or the filters sit in a phone drawer. Label it with
  the count: "Show 42 results".
  How: do not scroll or steal focus while people are choosing; dim the results and show one spinner; keep every
  category open to change; show counts per option and hide or grey zero ones.
  Common mistake: the page jumps to the top after each tick.
  source: https://www.nngroup.com/articles/applying-filters/; CDS filtering; button count NOTE. `not Tidwell book`
- [PAT-084] **Active filters**. {search, state}
  Use when: any filter can be applied, above all from a closed panel. (NOTE)
  Avoid when: there is a single always-visible filter that already shows its value. (NOTE)
  How: show each as a removable chip above results; "Clear all"; if the panel is closed, show the number applied on its
  button; clearing returns to the starting state.
  Common mistake: a hidden filter saved from last time makes data look missing.
  source: CDS filtering; saved-filter point NOTE. `not Tidwell book`
- [PAT-085] **No results**. {search, state, copy}
  Use when: a search or filter returns nothing. (NOTE)
  Avoid when: the query failed; that is an error (PAT-094), not an empty result. (NOTE)
  How: say nothing matched and repeat the query; suggest spelling, fewer filters (each removable here), nearby or
  popular items, and a contact route if it matters. Tell "nothing exists yet" apart from "nothing matches".
  Common mistake: a blank area, or "0 results" with filters hidden.
  source: CDS search; CDS empty states; suggestions list NOTE. `not Tidwell book`

## 3.8 States: empty, loading, error, partial, success

NOTE: For each data view, design all of these before calling it done: loading, empty first use, empty after filter,
partial, error, no permission, offline or stale, and success.

- [PAT-090] **First-use empty state**. {state, copy}
  Use when: a list, chart or inbox has never had content. (NOTE)
  How: say what will appear here and why it helps, then one action to start. Positive title ("Start by adding a
  project"). Keep it in the space where the data will be, left-aligned as a block. Text only if the space is
  small. If several empty panels show at once, use quiet buttons in each.
  Avoid: a joke or a cute picture with no action.
  Common mistake: "No data" with no next step. (NOTE)
  source: CDS empty states; https://primer.style/product/ui-patterns/empty-states/;
  https://www.nngroup.com/articles/empty-state-interface-design/. `not Tidwell book`
- [PAT-091] **Never show "empty" while loading or failing**. {state, trust}
  Use when: any region that fetches its data. (NOTE)
  Avoid when: no exceptions. (NOTE)
  How: keep three separate states: loading, truly empty, could not load. If something the user made cannot be fetched,
  say it is unavailable, so they do not think it was deleted.
  Common mistake: "No records" flashes for two seconds, then rows appear; people learn to distrust it.
  source: https://www.nngroup.com/articles/empty-state-interface-design/;
  https://primer.style/product/ui-patterns/degraded-experiences/. `not Tidwell book`
- [PAT-092] **Loading, by expected wait**. {state, feedback}
  Use when: people wait for data or a result. (NOTE)
  Avoid when: content can be shown at once from cache and refreshed quietly. (NOTE)
  How: react to the press itself within 0.1s. Under 1s of waiting show no loader. 1 to 3s: spinner or skeleton. 3 to 10s: progress with a measure if possible. Over 10s:
  progress, and make it a background task. Say what is loading. One indicator per region, not one per item. Show
  items as they arrive, most important first.
  Common mistake: a spinner that flashes for 200ms and makes a fast page feel slow.
  source: https://primer.style/product/ui-patterns/loading/;
  https://www.nngroup.com/articles/response-times-3-important-limits/; CDS loading. `not Tidwell book`
- [PAT-093] **Skeleton**. {state, performance}
  Use when: a page or a large region (tables, cards, lists) loads on first view.
  Avoid when: the wait is under a second or long and measurable; also for buttons, inputs, menus, toasts and the
  dialog frame itself.
  How: same size and shape as the result (CWV-023); gentle movement that stops under reduced motion; hide the
  blocks from screen readers and announce one "Loading".
  Common mistake: a generic grey page unlike what arrives, or only an empty header and frame.
  source: https://www.nngroup.com/articles/skeleton-screens/; CDS loading;
  https://primer.style/product/ui-patterns/loading/; reduced motion NOTE. `not Tidwell book`
- [PAT-094] **Error in part of a page**. {error, state}
  Use when: one source fails and the rest of the page is still useful. (NOTE)
  How: replace only the broken region with what failed, whether data is safe, and Retry or an alternative. Keep the
  rest working. If the main thing failed, show an error page instead. At most about five such messages on a page;
  hide minor failed extras without a fuss.
  Avoid: codes and internal names; also "Something went wrong" alone.
  Common mistake: one failed widget takes the whole page down. (NOTE)
  source: https://primer.style/product/ui-patterns/degraded-experiences/; GP/problem-with-the-service-pages/.
  `not Tidwell book`
- [PAT-095] **Partial and stale data**. {state, trust}
  Use when: data comes from several sources or can go out of date. (NOTE)
  Avoid when: a partial figure could mislead (balances, medical, stock); show none and say why. (NOTE)
  How: show what you have and label the gap: "3 of 5 accounts loaded", "Updated 10:42, reconnecting". Never add up a
  total from missing parts without saying so.
  Common mistake: a total that silently leaves out a failed source. (NOTE)
  source: https://primer.style/product/ui-patterns/degraded-experiences/ (principle); wording and totals NOTE.
  `not Tidwell book`
- [PAT-096] **Success**. {feedback}
  Use when: an action finished and the result is not obvious on screen. (NOTE)
  Avoid when: the new state is already plain to see. (NOTE)
  How: if the result is visible (the new item appears), no message is needed. If not, a brief message next to the
  action, with a link to the thing made. End of a journey: a confirmation page (GOVUK-024).
  Common mistake: a success toast for every save.
  source: https://primer.style/product/ui-patterns/notification-messaging/; GP/confirmation-pages/.
  `not Tidwell book`
- [PAT-097] **Offline and failed sends**. {state, error, mobile}
  Use when: people use the product on trains, in lifts or on weak networks. (NOTE)
  Avoid when: acting on stale data is harmful, such as prices or seat maps; disable those actions and say why.
  (NOTE)
  How: say what state the app is in and what still works; keep typed text; mark items "Waiting to send" or "Not sent, tap
  to retry"; keep cached content readable with its last-updated time; tell people when it is back.
  Common mistake: losing a typed message when a send fails. (NOTE)
  source: https://web.dev/articles/offline-ux-design-guidelines; per-item marks NOTE. `not Tidwell book`
- [PAT-098] **No permission**. {state, copy}
  Use when: a signed-in user opens something outside their role. (NOTE)
  Avoid when: the user is only signed out; send them to sign in and then back. (NOTE)
  How: say what is restricted and who can grant it, with a request route. If its existence is secret, use the normal
  not-found page.
  Common mistake: a bare 403 page, or a button that fails only after a long form. (NOTE)
  source: CDS empty states (permissions case); second sentence UNVERIFIED. `not Tidwell book`
- [PAT-099] **Optimistic update**. {state, performance}
  Use when: success is near certain and reversal is simple: like, star, tick, reorder.
  Avoid when: money, bookings, sends or anything others act on.
  How: change at once, sync behind, and on failure put it back with a visible reason.
  Common mistake: failing quietly, so the screen and the server disagree. (NOTE)
  source: UNVERIFIED (general knowledge). `not Tidwell book`

## 3.9 Overlays

- [PAT-100] **Which surface?** {component, layout}
  Use when: something must appear on top of, or away from, the current page. (NOTE)
  Avoid when: the content fits in the page itself; try that first. (NOTE)
  - Tooltip: a short name or hint, no controls inside, nothing essential.
  - Popover: small, tied to one control, may hold controls, closes on outside click. At most about four columns.
  - Drawer or side panel: medium content, page still useful beside it: filters, record details, edit with reference.
  - Modal: a short, must-answer step, or a serious warning. Page blocked.
  - Page: anything long, multi-step, linkable, or needing other information.
  Test: does the user need to see the page behind it? Then do not block it. Would they want a link to it, or press
  Back to leave it? Then it is a page.
  Common mistake: choosing a modal because it is quick to build. (NOTE)
  source: CDS dialogs, popover, tooltip; https://www.nngroup.com/articles/modal-nonmodal-dialog/; the two tests
  NOTE. `not Tidwell book`
- [PAT-101] **Modal dialog**. {component}
  Use when: the user started something that needs one more answer, or is about to lose work.
  Avoid when: unrequested (newsletter, survey, promo), mid-checkout, long or complex forms, decisions that need
  facts from the page, form errors, frequent tasks.
  How: opens from a user action; title matches the button that opened it; verbs on buttons; Cancel, Close and Esc
  discard and say so if there is work to lose; only the body scrolls; see A11Y-113 and WEB-030.
  Common mistake: a modal opening another modal; a modal as large as the page; scroll hiding the buttons.
  source: CDS modal, dialogs; https://www.nngroup.com/articles/modal-nonmodal-dialog/;
  https://designsystem.digital.gov/components/modal/. `not Tidwell book`
- [PAT-102] **Drawer or side panel**. {component, layout}
  Use when: viewing or editing one item while the list stays in view.
  Avoid when: the task is long, or the screen is narrow (then full screen).
  How: decide if it blocks the page. Blocking: treat as a modal. Non-blocking: page stays usable, no dimming, and
  Tab can reach both. Keep header and actions fixed. Reflect the open item in the URL.
  Common mistake: looks non-blocking but traps focus, or dims the page yet lets focus wander behind.
  source: https://www.nngroup.com/articles/data-tables/; CDS dialogs (non-modal); behaviour rules NOTE.
  `not Tidwell book`
- [PAT-103] **Bottom sheet**. {component, mobile}
  Use when: brief options or details on a phone while the page behind still matters, such as a map.
  Avoid when: it replaces a normal page (a product page), or holds long content.
  How: a visible Close button as well as the drag handle; Back closes it; one at a time.
  Myth: it is not always easier to reach; grips differ.
  Common mistake: sheets stacked on sheets; swipe down as the only way out.
  source: https://www.nngroup.com/articles/bottom-sheet/. `not Tidwell book`
- [PAT-104] **Tooltip**. {component, accessibility}
  Use when: naming an icon button, or defining a term.
  Avoid when: the text is needed to finish the task, or contains links. Touch users may never see it.
  How: on hover and focus; meets A11Y-075; attached to a focusable control; short.
  Common mistake: rules for a password field hidden in a tooltip.
  source: CDS tooltip; https://designsystem.digital.gov/components/tooltip/. `not Tidwell book`
- [PAT-105] **Menu from a button**. {component}
  Use when: several rare actions on one thing.
  Avoid when: there are only one or two actions; show them as buttons. (NOTE)
  How: `aria-haspopup`, `aria-expanded`; Enter opens and moves to the first item; arrows move; Esc closes and returns
  focus; group items; destructive item last and apart. For plain site links use a simple show and hide list, not
  `role="menu"`.
  Common mistake: mixing links, toggles and form fields inside a menu. (NOTE)
  source: APG/menu-button/; APG/disclosure/; grouping and the last sentence NOTE. `not Tidwell book`

## 3.10 Notifications

- [PAT-110] **Match interruption to importance**. {feedback}
  Avoid when: the user can already see the change. (NOTE)
  From quiet to loud: change in place; text beside the action; inline box; banner for the page or account; toast;
  notification list; modal; push or email. Choose the quietest that will be seen in time.
  How: put it near its cause. Colour plus icon plus word. State what happened and what to do next.
  Common mistake: everything is a toast.
  source: CDS notifications; https://primer.style/product/ui-patterns/notification-messaging/;
  https://designsystem.digital.gov/components/alert/; the ladder is NOTE. `not Tidwell book`
- [PAT-111] **Toast**. {feedback, accessibility}
  Use when: a background or low-stakes result, short, already recorded elsewhere.
  Avoid when: errors that need action, form validation, anything essential.
  Conflict: GitHub's Primer recommends no toasts at all, for accessibility reasons: use a banner, an inline message
  or the visible result instead. Carbon allows them.
  How: `role="status"`; at most three lines; if it holds an action (Undo) it stays until dismissed; newest on top;
  must not cover the focused control or the primary button; pause on hover and focus.
  Common mistake: a 3-second error toast; a toast behind an open dialog that should have shown the message itself.
  source: CDS notifications;
  https://primer.style/accessibility/patterns/accessible-notifications-and-messages/; A11Y-074; pause NOTE.
  `not Tidwell book`
- [PAT-112] **Banner or inline message**. {feedback, layout}
  Use when: a message concerns the whole page, section or account and should stay put. (NOTE)
  Avoid when: it concerns one field or one row; put it there. (NOTE)
  How: at the top of the region it is about, same width as the content; one at a time; do not make it sticky;
  dismissible unless unresolved; starts with the type in words ("Warning:"). Messages about a dialog go in the
  dialog.
  Common mistake: banners pushed in late, shifting the page (CWV-021).
  source: CDS notifications; https://primer.style/product/ui-patterns/notification-messaging/;
  https://designsystem.digital.gov/components/alert/. `not Tidwell book`
- [PAT-113] **Notification centre and badges**. {feedback, navigation}
  Use when: people get many system events and need them later.
  Avoid when: there are few events; email or a line on the page is enough. (NOTE)
  How: newest first, grouped by source; mark read; link to the item; settings per type; do not resend unread ones.
  A badge counts things that need action, and clears when handled.
  Common mistake: badges used to pull people back with nothing to do.
  source: CDS notifications; badge advice NOTE. `not Tidwell book`
- [PAT-114] **Asking for permission (push, location, camera)**. {trust, mobile, ethics}
  Use when: a feature cannot work without the permission. (NOTE)
  Avoid when: the benefit is mostly yours. (NOTE)
  How: ask after a user action, once the benefit is plain, with your own explanation first; give another way to do the
  same thing (type a postcode instead of location, email instead of push). A refusal is hard to undo.
  Common mistake: a push prompt on first load.
  source: https://web.dev/articles/permissions-best-practices;
  https://web.dev/articles/push-notifications-permissions-ux. `not Tidwell book`

## 3.11 Mobile specifics

- [PAT-120] **Bottom navigation bar**. {navigation, mobile}
  Use when: three to five top places of equal weight in an app-like product.
  Avoid when: there are more, or it is a content site with one main path.
  How: icon plus text label; current item marked by more than colour; same on every main screen; pad for the safe
  area; must not hide focused items.
  Common mistake: icons with no labels, or a "More" item that hides half the product. (NOTE)
  source: https://developer.android.com/develop/ui/compose/components/navigation-bar; MDN/CSS/env; the rest NOTE.
  `not Tidwell book`
- [PAT-122] **Touch layout**. {mobile, spacing}
  Use when: any layout that may be used by touch, laptops with touch screens included. (NOTE)
  Avoid when: never assume from width alone; check `pointer: coarse` or design for both. (NOTE)
  How: 44px or larger for main targets and space between them; main actions in the lower or middle area, destructive
  ones away from them; nothing depends on hover; keep important controls off the extreme edges where system
  gestures live.
  Common mistake: Delete beside Save; menus that open only on hover. (NOTE)
  source: U/target-size-enhanced.html;
  https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-basics; edges NOTE.
  `not Tidwell book`
- [PAT-123] **Right keyboard, visible field**. {mobile, form}
  Use when: any typed input on a phone. (NOTE)
  Avoid when: the value can be picked, scanned or autofilled instead. (NOTE)
  How: `type="email"`, `type="tel"`, `inputmode="numeric"`, `enterkeyhint="next"` or `"search"`; keep the active
  field and its error above the keyboard; do not pin tall bars that leave no room.
  Common mistake: the full keyboard for a six-digit code; the error hidden behind the keyboard. (NOTE)
  source: MDN/HTML/Reference/Global_attributes/inputmode; MDN/HTML/Reference/Global_attributes/enterkeyhint;
  https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-basics. `not Tidwell book`
- [PAT-124] **Gestures as shortcuts**. {mobile, accessibility}
  Use when: a visible control does the same thing.
  Avoid when: the gesture clashes with scrolling or the system Back swipe. (NOTE)
  How: swipe to archive also in the row menu; pull to refresh plus automatic updates; avoid sideways swipes at the
  screen edge.
  Common mistake: swipe is the only way to delete.
  source: U/dragging-movements.html; TR#pointer-gestures; edge advice NOTE. `not Tidwell book`
- [PAT-125] **Sticky action bar**. {mobile, layout}
  Use when: a long page has one main action: Add to basket, Book, Apply.
  Avoid when: the main action is already on the first screen, or the page is short. (NOTE)
  How: one button plus the key fact (price, dates); safe-area padding; hide it while the real button is in view or
  the keyboard is open; make sure it never covers focus (A11Y-036).
  Common mistake: sticky bar plus cookie bar plus chat bubble.
  source: MDN/CSS/env; U/focus-not-obscured-minimum.html; the pattern itself NOTE. `not Tidwell book`

---

# 4. Modern CSS and platform facts

Support is quoted from the Baseline label MDN showed on 2026-12-23. "Widely" means MDN says Widely available;
"Newly" means it works in current browsers but not older ones, so give it a safe fallback. A `*` means MDN also
warns that parts of the feature vary. caniuse.com refused automated requests (HTTP 406) and was not used.
Re-check a label before relying on it: labels change over time. The short `MDN/CSS/...` paths redirect to MDN's
newer `/CSS/Reference/...` addresses.

## 4.0 Support table

| Feature | Baseline label on MDN | Since | Source |
|---|---|---|---|
| `clamp()` | Widely | Jul 2020 | MDN/CSS/clamp |
| `aspect-ratio` | Widely | Sep 2021 | MDN/CSS/aspect-ratio |
| `@container` size queries | Widely * | Feb 2023 | MDN/CSS/@container |
| Logical `margin-inline`, `inset-inline` | Widely * | Apr 2021 | MDN/CSS/margin-inline |
| `subgrid` | Widely | Sep 2023 | MDN/CSS/CSS_grid_layout/Subgrid |
| `:has()` | Widely | Dec 2023 | MDN/CSS/:has |
| `@layer` | Widely | Mar 2022 | MDN/CSS/@layer |
| `:focus-visible` | Widely | Mar 2022 | MDN/CSS/:focus-visible |
| `:user-invalid` | Widely | Nov 2023 | MDN/CSS/:user-invalid |
| `prefers-reduced-motion` | Widely | Jan 2020 | MDN/CSS/@media/prefers-reduced-motion |
| `prefers-color-scheme` | Widely * | Jan 2020 | MDN/CSS/@media/prefers-color-scheme |
| `prefers-contrast` | Widely | May 2022 | MDN/CSS/@media/prefers-contrast |
| `forced-colors` | Widely | Sep 2022 | MDN/CSS/@media/forced-colors |
| `color-scheme` | Widely | Jan 2022 | MDN/CSS/color-scheme |
| `light-dark()` | Widely * | May 2024 | MDN/CSS/color_value/light-dark |
| `color-mix()`, `oklch()` | Widely * | May 2023 | MDN/CSS/color_value/color-mix |
| `<dialog>` | Widely * | Mar 2022 | MDN/HTML/Reference/Elements/dialog |
| `inert` | Widely * | Apr 2023 | MDN/HTML/Reference/Global_attributes/inert |
| `popover` attribute | Widely * | Apr 2024 | MDN/HTML/Reference/Global_attributes/popover |
| Popover API as a whole | Newly | Jan 2025 | MDN/API/Popover_API |
| Invoker commands (`command`, `commandfor`) | Newly | Dec 2025 | MDN/API/Invoker_Commands_API |
| Anchor positioning (`anchor-name`, `position-area`) | Newly * | Jan 2026 | MDN/CSS/position-area |
| `@starting-style` | Newly | Aug 2024 | MDN/CSS/@starting-style |
| `scroll-margin`, `scroll-padding` | Widely | Apr 2021 | MDN/CSS/scroll-margin-top |
| `scrollbar-gutter` | Newly | Dec 2024 | MDN/CSS/scrollbar-gutter |
| `overscroll-behavior` | Limited | - | MDN/CSS/overscroll-behavior |
| `accent-color` | Limited | - | MDN/CSS/accent-color |
| `font-variant-numeric` | Widely | Jan 2020 | MDN/CSS/font-variant-numeric |
| `text-wrap` shorthand | Widely * | Mar 2024 | MDN/CSS/text-wrap |
| `text-wrap-style` (balance, pretty) | Newly * | Oct 2024 | MDN/CSS/text-wrap-style |
| `field-sizing` | Newly | Jun 2026 | MDN/CSS/field-sizing |
| `font-display` | Widely | Jan 2020 | MDN/CSS/@font-face/font-display |
| `size-adjust` | Widely | Sep 2023 | MDN/CSS/@font-face/size-adjust |
| `ascent-override` | Newly | Dec 2026 | MDN/CSS/@font-face/ascent-override |
| `content-visibility` | Newly * | Sep 2024 | MDN/CSS/content-visibility |
| `contain-intrinsic-size` | Widely | Sep 2023 | MDN/CSS/contain-intrinsic-size |
| Same-document view transitions | Newly | Oct 2025 | MDN/API/Document/startViewTransition |
| Cross-document `@view-transition` | Newly | Dec 2026 | MDN/CSS/@view-transition |

NOTE: MDN labels the `popover` attribute and the full Popover API differently. Treat the basic `auto` popover as
safe and newer parts (`hint`, interest invokers) as progressive enhancement.

## 4.1 Type and text

- [WEB-001] RULE: Make type fluid with `clamp()`, and always include a rem part in the middle value.
  HOW: `font-size: clamp(1rem, 0.75rem + 1.5vw, 2rem)`. WHY: `vw` alone ignores zoom and fails WCAG 1.4.4. TEST:
  zoom to 200% and check that the text really grows. (https://web.dev/learn/design/typography, T/failures/F94)
  {type, accessibility}
- [WEB-002] RULE: Limit reading width in `ch` or `rem`, not px. HOW: `max-inline-size: 66ch`; 45 to 75 characters is
  the usual range. (https://web.dev/learn/design/typography) {type, layout}
- [WEB-003] RULE: Use `text-wrap: balance` for headings, captions and short quotes only. WHY: browsers stop
  balancing past about six lines (Chromium) or ten (Firefox). It fails safe to normal wrapping.
  (MDN/CSS/text-wrap) {type}
- [WEB-004] RULE: Use `text-wrap: pretty` on body copy to avoid a last line of one word. It is slower by design, so
  leave it off very long or live-edited text. Support trails `balance`: web.dev listed none in Firefox in
  September 2025. (MDN/CSS/text-wrap, https://web.dev/blog/web-platform-09-2025; the last clause of the first
  sentence is NOTE:) {type, performance}
- [WEB-005] RULE: Use `font-variant-numeric: tabular-nums` for numbers in columns, timers, prices that update and
  counters, so digits line up and do not jitter. Check that the font has them.
  (MDN/CSS/font-variant-numeric; uses and font check are NOTE:) {type, table}
- [WEB-006] RULE: Give font stacks a generic fallback of the same kind (`sans-serif` for a sans).
  (WD/optimize-cls) {type, performance}
- [WEB-007] RULE: Choose `font-display` on purpose. `optional`: waits about 100ms and never swaps later, so no shift
  from swapping, but slow visitors keep the fallback. `swap`: text at once, may shift. `block`: invisible for 2 to
  3 seconds. HOW: `optional` for body, `swap` for brand headings. (WD/font-best-practices) {type, performance}
- [WEB-008] RULE: With `swap`, tune the fallback using `size-adjust` (and `ascent-override` where supported) so both
  fonts take the same space. (WD/css-size-adjust, WD/optimize-cls) {type, performance}
- [WEB-009] RULE: Load few font files, WOFF2 only, subset to the scripts you use. A variable font pays off only when
  you use several weights. Prefer SVG icons to icon fonts. (WD/font-best-practices) {type, performance, image}

## 4.2 Layout

- [WEB-010] RULE: Components respond to their container; page scaffolding responds to the viewport. HOW:
  `container-type: inline-size` on the wrapper, then `@container (width > 40rem)`. The wrapper cannot also size
  itself to its contents inline. (MDN/CSS/CSS_containment/Container_queries; the split is NOTE:)
  {layout, component}
- [WEB-011] RULE: Use logical properties by default (`margin-inline`, `padding-block`, `inset-inline-start`,
  `text-align: start`) so right-to-left languages work without a second stylesheet.
  (MDN/CSS/CSS_logical_properties_and_values) {layout, system}
- [WEB-012] RULE: For full-height mobile screens use `svh` for what must be visible, and `dvh` only where resizing as
  the browser bar moves is acceptable. WHY: `vh` equals the large viewport, so a bottom button can be hidden.
  (https://web.dev/blog/viewport-units, MDN/CSS/length; the choice is NOTE:) {mobile, layout}
- [WEB-013] RULE: Pad fixed bottom bars with `env(safe-area-inset-bottom)`. (MDN/CSS/env) {mobile, layout}
- [WEB-014] RULE: Offset anchor targets under a sticky header with `scroll-margin-top` on the target or
  `scroll-padding-top` on the scroller; the second also helps keyboard focus (A11Y-036).
  (MDN/CSS/scroll-margin-top, T/css/C43) {navigation, layout}
- [WEB-015] RULE: `scrollbar-gutter: stable` stops a sideways jump when a scrollbar appears, for example as a modal
  locks page scroll. (MDN/CSS/scrollbar-gutter; the modal example is NOTE:) {layout}
- [WEB-016] RULE: Reserve media space with `width` and `height` attributes or `aspect-ratio`. (WD/optimize-cls)
  {image, performance}
- [WEB-017] RULE: `content-visibility: auto` on long, off-screen sections skips their rendering. Always add
  `contain-intrinsic-size: auto 500px` (your estimate), or the scrollbar jumps. Skipped content stays findable
  and focusable. Try it on long feeds and docs; leave it off content at the top of the page.
  (WD/content-visibility, MDN/CSS/content-visibility; the last clause is NOTE:) {performance}
- [WEB-018] RULE: Do not set `user-scalable=no` or a low `maximum-scale`. (MDN/HTML/Reference/Elements/meta/name/viewport)
  {mobile, accessibility}

## 4.3 Colour and themes

- [WEB-020] RULE: Build palettes in `oklch()` and vary L for steps, because its L tracks perceived lightness while
  the L of `hsl()` does not. Keep chroma modest, and still compute the WCAG ratio: equal L does not prove a pass.
  (MDN/CSS/color_value/oklch; the last sentence is NOTE:) {color, system}
- [WEB-021] RULE: Derive hover, pressed and tint colours with `color-mix(in oklab, var(--brand) 88%, black)` rather
  than opacity. Test the result for contrast. (MDN/CSS/color_value/color-mix; usage is NOTE:) {color, state}
- [WEB-022] RULE: Support dark mode with tokens: `color-scheme: light dark` on `:root`, then `light-dark()` or a
  `prefers-color-scheme` block. WHY: without `color-scheme`, native inputs and scrollbars stay light.
  (MDN/CSS/color-scheme, MDN/CSS/color_value/light-dark) {color, system}
- [WEB-023] RULE: In a manual theme switch, offer system, light and dark; store the choice; set it before first
  paint. (NOTE: general practice, UNVERIFIED) {color, state}
- [WEB-024] RULE: Test in forced-colors mode. There `box-shadow`, `text-shadow` and gradients vanish and most
  colours are replaced. HOW: keep a real `border` or `outline` (a transparent one becomes visible), and never
  rely on background colour alone for selected or checked. (MDN/CSS/@media/forced-colors, T/css/C40)
  {accessibility, color}
- [WEB-025] RULE: Under `prefers-contrast: more`, strengthen borders and muted text.
  (MDN/CSS/@media/prefers-contrast; response is NOTE:) {accessibility, color}

## 4.4 Overlays, focus, motion

- [WEB-030] RULE: Use `<dialog>` with `showModal()` for modals. You get the top layer, an inert page behind,
  `aria-modal`, Esc to close and focus moved inside. You still add a visible close button, a label, sensible
  `autofocus` and scroll locking. Do not put `tabindex` on the dialog or open it with the `open` attribute.
  (MDN/HTML/Reference/Elements/dialog; scroll locking is NOTE:) {component, accessibility}
- [WEB-031] RULE: Use `popover` for menus, pickers and hints that must not block the page. `auto` closes on outside
  click or Esc and allows one at a time; `manual` stays until closed, which suits toasts. It adds no role: choose
  the right element or ARIA role. A popover is never modal. (MDN/HTML/Reference/Global_attributes/popover,
  MDN/API/Popover_API) {component}
- [WEB-032] RULE: Position menus and tooltips with CSS anchor positioning where present, with
  `position-try-fallbacks` for flipping, and a script or simple fixed placement as fallback.
  (MDN/CSS/CSS_anchor_positioning) {component}
- [WEB-033] RULE: Style `:focus-visible`, not `:focus`, so mouse clicks on buttons stay quiet and keyboard users
  always see the ring. Text fields still show it when clicked. (MDN/CSS/:focus-visible) {state, accessibility}
- [WEB-034] RULE: Write motion as opt-in. HOW: put transforms inside
  `@media (prefers-reduced-motion: no-preference)`. (MDN/CSS/@media/prefers-reduced-motion; opt-in is NOTE:)
  {motion, accessibility}
- [WEB-035] RULE: Animate only `transform` and `opacity`. `top`, `left`, `width`, `height` and `margin` cause layout;
  `box-shadow` forces extra painting. (https://web.dev/articles/animations-guide, WD/optimize-cls) {motion, performance}
- [WEB-036] RULE: Use `@starting-style` with `transition-behavior: allow-discrete` to animate dialogs and popovers
  in from `display: none`. Without support they simply appear. (MDN/CSS/@starting-style) {motion}
- [WEB-037] RULE: Use view transitions to link a thumbnail to its detail page or to show items moving on filter. Turn
  them off under reduced motion. Never let the transition delay the content.
  (https://developer.chrome.com/docs/web-platform/view-transitions, MDN/API/View_Transition_API; the last two are
  NOTE:) {motion, navigation}
- [WEB-038] RULE: Let text areas grow with `field-sizing: content` plus a `max-block-size`, with `rows` as the
  fallback. (MDN/CSS/field-sizing) {form}
- [WEB-039] RULE: Style errors with `:user-invalid`, which waits until the user has interacted or tried to submit, not
  `:invalid`, which can match from page load. (MDN/CSS/:user-invalid, MDN/CSS/:invalid)
  {form, error}

---

# 5. Core Web Vitals and the design choices that break them

Judge at the 75th percentile of real page loads, mobile and desktop separately. A page passes only if all three
are good. (WD/vitals, WD/defining-core-web-vitals-thresholds)

| Metric | Good | Needs improvement | Poor | What it measures |
|---|---|---|---|---|
| LCP, Largest Contentful Paint | 2.5s or less | to 4.0s | over 4.0s | when the biggest visible image or text block renders |
| INP, Interaction to Next Paint | 200ms or less | to 500ms | over 500ms | near-worst delay from tap, click or key to next frame |
| CLS, Cumulative Layout Shift | 0.1 or less | to 0.25 | over 0.25 | worst burst of unexpected movement (unitless) |

Lab tools such as Lighthouse see page load only. INP, and shifts while scrolling, need real use or manual testing.
(WD/optimize-cls, WD/optimize-inp)

## 5.1 LCP: choices that slow the first view

- [CWV-001] RULE: Decide what the largest first-screen element is, on phone and on desktop, and design for it to
  arrive early. A headline in text usually beats a hero photo. (WD/lcp; the second sentence is NOTE:)
  {performance, hierarchy, image}
- [CWV-002] RULE: Never lazy-load the hero image. Lazy-load only what is below the first screen.
  (WD/optimize-lcp, WD/lcp-lazy-loading) {performance, image}
- [CWV-003] RULE: Put the hero in HTML as `<img>` with `src` or `srcset` and `fetchpriority="high"` on that image
  alone. AVOID CSS background heroes and images added by script: the browser finds them late. If you must,
  preload. (WD/optimize-lcp) {performance, image}
- [CWV-004] RULE: Avoid hero carousels. If one stays, give hidden slides `fetchpriority="low"`.
  (WD/optimize-lcp; the first sentence is NOTE:) {performance, image}
- [CWV-005] RULE: Do not hide content for an entrance fade, a splash screen or an A/B test script; anything hidden
  cannot paint. (WD/optimize-lcp covers A/B hiding and render delay; fades and splash screens are NOTE:)
  {performance, motion}
- [CWV-006] RULE: Render the first screen on the server or at build time, not with a client-only shell of
  skeletons. (WD/optimize-lcp; the skeleton point is NOTE:) {performance}
- [CWV-007] RULE: Watch what a cookie banner does on phones: a tall text block can become the LCP element. Keep it
  short and load its script `async`. (WD/cookie-notice-best-practices) {performance, mobile}
- [CWV-008] RULE: A display font that hides the headline while loading delays LCP. Use `swap` or `optional`.
  (WD/font-best-practices) {performance, type}

## 5.2 INP: choices that make taps feel dead

- [CWV-010] RULE: Show a visible reaction in the next frame (pressed state, spinner, checked box, opened panel) and do
  the heavy work after it. (WD/inp, WD/optimize-inp) {performance, feedback, state}
- [CWV-011] RULE: On each keystroke, update the field first; delay counts, spell checks, filtering and saving.
  (WD/optimize-inp) {performance, form, search}
- [CWV-012] RULE: Keep pages light: Lighthouse warns above 800 DOM nodes and calls over 1,400 excessive. HOW:
  paginate or window long tables and lists, render menus and dialogs when opened, and skip wrapper divs.
  (WD/dom-size-and-interactivity; the HOW list is NOTE:) {performance, table}
- [CWV-013] RULE: Break up work longer than 50ms, the length at which a task counts as long. (WD/optimize-long-tasks)
  {performance}
- [CWV-014] RULE: "Accept all" that starts every third-party script at once is a common INP failure. Yield first,
  then load them in pieces. (WD/cookie-notice-best-practices) {performance}
- [CWV-015] RULE: Filters that re-render a big list per checkbox need either an Apply button or cheap updates (see
  PAT-083). (NOTE:) {performance, search}

## 5.3 CLS: choices that make the page jump

- [CWV-020] RULE: Every image, video, iframe, map and ad has reserved space: `width` and `height`, `aspect-ratio`, or
  `min-height`. For variable ads reserve the likeliest or smallest size, and do not collapse the slot if it
  stays empty. (WD/optimize-cls) {performance, image, layout}
- [CWV-021] RULE: Never insert a banner, promo or alert above content already on screen unless the user asked for it.
  HOW: reserve the room, overlay it, or place it lower. (WD/optimize-cls) {performance, feedback, layout}
- [CWV-022] RULE: Changes within 500ms of a tap, click or key press do not count, but scrolling and hovering are not
  such input. If a load takes longer, reserve the space inside that window. (WD/optimize-cls)
  {performance, feedback}
- [CWV-023] RULE: Skeletons match the final size of the content. A skeleton of a different height creates the shift it
  was meant to hide. (https://addyosmani.com/blog/infinite-scroll-without-layout-shifts/) {performance, state}
- [CWV-024] RULE: With infinite scroll or Load more, keep nothing important below the list, prefetch the next batch,
  and reserve rows for it. (https://addyosmani.com/blog/infinite-scroll-without-layout-shifts/)
  {performance, navigation}
- [CWV-025] RULE: For live feeds, offer "12 new posts" and insert on click, rather than pushing content down.
  (WD/optimize-cls) {performance, feedback}
- [CWV-026] RULE: Match fallback and web font sizes (WEB-008). (WD/optimize-cls) {performance, type}
- [CWV-027] RULE: Expand, collapse and slide with `transform`; do not move things with `top` or `margin`, and do not
  change size on hover. (WD/optimize-cls; the hover clause is NOTE:) {performance, motion}
- [CWV-028] RULE: Keep pages eligible for the back/forward cache, so Back is instant and scroll position survives. HOW:
  never use the `unload` event; use `pagehide`. (WD/bfcache; scroll position is NOTE:)
  {performance, navigation}

---

# Appendix A. Where the sources disagree

| Topic | Positions | Suggested default (NOTE:) |
|---|---|---|
| When to validate | GOV.UK, Primer: on submit. Carbon, NN/g: when a field loses focus | On submit, then live while fixing |
| Required fields | GOV.UK: mark optional only. Primer: mark required. Carbon: mark the minority | Mark the minority, in words |
| Browser validation, `required` | W3C tutorial uses it. GOV.UK, Primer avoid the native messages | `novalidate`, own messages, words in the label |
| Preselected radio | Carbon: preselect. GOV.UK: never for questions | Preselect settings only |
| Select or combobox | GOV.UK: select last. USWDS: select over combobox for now. Carbon: list control above five options | Radios if few; native select; combobox for long known lists, tested |
| Search label | Carbon: none. USWDS: always, may be hidden | Always, may be hidden |
| Disabled submit | Carbon: allowed on short forms. GOV.UK, Primer, USWDS: avoid | Keep enabled, explain on press |
| Toasts | Primer: do not use. Carbon: allowed | Only for facts also visible elsewhere |
| Step indicator | GOV.UK: try without. USWDS, W3C: show progress | Plain "Step 2 of 4" text |
| Breadcrumb end | GOV.UK: parent. NN/g, USWDS: current page as plain text | Include current page unless the heading is right below |
| Infinite scroll | GOV.UK: avoid. NN/g, APG: fine for feeds with care | Load more |

# Appendix B. Coverage and failures

Fetched as page text: WCAG 2.2, 31 Understanding pages, 13 WCAG technique pages, 10 ARIA patterns, 7 W3C tutorials, 62
GOV.UK pattern and component pages plus 4 style pages, about 65 MDN pages, about 38 web.dev and Chrome pages, 20 Carbon,
16 USWDS, 12 Primer, 4 Android and 15 NN/g pages, 8 legal pages, and Tidwell 1999. Depth varies. WCAG criteria, GOV.UK and
the pattern sources were read for their intent, guidance and support notes, not for every example. About half the MDN pages
were used only for their support label.

Failed or not used:
- caniuse.com: HTTP 406 to automated requests; not worked around. Support data comes from MDN and web.dev.
- m3.material.io and developer.apple.com Human Interface Guidelines: pages arrive empty without JavaScript; not used.
- design-system.service.gov.uk/patterns/task-list-pages/: 410 Gone; replaced by `complete-multiple-tasks`.
- GIGW 3.0: only the landing page was read, not the manual.
- *Designing Interfaces* (Tidwell): not consulted. Section 3 does not stand in for its content or its wording.

Reuse: GOV.UK content is OGL v3.0 and needs the attribution line kept. W3C, MDN, web.dev, Carbon, USWDS, Primer and NN/g
have their own terms; these notes paraphrase them. Carbon's robots file allows AI input but not AI training.

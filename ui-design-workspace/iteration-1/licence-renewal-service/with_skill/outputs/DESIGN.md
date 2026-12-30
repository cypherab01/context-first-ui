# Design: Renew your driving licence

This file holds the design decisions for this service. Read it before changing any page. Change it when a decision changes, with a reason.

## Who and what
- Person: someone in their seventies with poor eyesight, on an old Android phone, licence card in hand. Renews once in years and has forgotten how. If it works for them it annoys nobody else.
- Main job and deciding screen: answer the question correctly the first time. The question page decides it; the check page is the last chance to catch a mistake that would be printed on a card.
- Fears: being fined for driving on an expired licence, being charged by a copycat site, getting it wrong and having to go to an office. Answered by the "While you wait" row, the web address in the footer with the fee shown before the start button, and "Nothing has been sent yet".
- Posture: brief visit.
- Axes that matter: stakes 5, regulation 5, frequency 1, expertise 1.

### Assumed, not confirmed
| Assumption | Risk if wrong |
|---|---|
| No country was named, so none was guessed. There is no mandatory government design system. If there is one, it wins over this file. | high |
| English only. A second language needs a switch in the header and a font check. | high |
| Everything with a dotted line on the pages: fee, currency, payment method, times, phone, web address, who cannot renew online, no new photo, driving while waiting, the declaration. They are samples, not facts. | high |
| Applicants have a plastic card with the expiry date and address printed on the front. | high |
| The full service also asks for name, date of birth, licence number, glasses, health and phone. Those pages are not made. | medium |
| The new address may be stored as free text. If the department needs separate fields, it becomes its own page after "Yes". | medium |
| Payment comes after the check page. | low |

## Direction
- Idea: the licence card in your hand is the guide. Pages point at the place on the card to look, and the check page shows what will be printed on the new one.
- Where it comes from: people renew with the card beside them, and its printed facts are what the service asks about.
- It is: steady, large, plain. It is not: branded, clever, decorative.
- The one memorable thing: the drawn card with one yellow field, and its return as the panel "This will be printed on your new licence".
- Gives up: neutrality. The drawing must match the real card, and changes when the card does.
- Rejected: **plain national service** (first idea; good lessons, but it ends as a GOV.UK copy). **Service counter** (numbered steps with a help column always beside them; costs space on phones, and the step count is unknown).
- Departures from the ui-design defaults: hex instead of `oklch()`, margins instead of flex `gap`, `:focus` instead of `:focus-visible`, all for old phones. No progress count, because it is not reliable yet.

## Tokens
Source of truth: `:root` in `styles.css`
- Type: Verdana, for its wide open letters and clearly different I, l and 1. It is on Windows, Mac and iPhone; Android falls back to Roboto or Noto Sans. Nothing is downloaded. Considered a hosted legibility font (weight on slow data) and the system font (I and l look alike on several systems).
- Sizes: 20px for every word people need, hints and footer included. Headings 24, titles 30 on phones and 40 wide. No small print.
- Color: all text is at least 7:1. Blue `--action` for links and the one button. Yellow `--look` only for "look here on your card". Red `--error` only for errors. Pale blue `--card` for the card, the printed panel and the footer ground.
- Space: 4 8 12 16 24 32 48 64. Phone margin fixed at 16px, so enlarged text keeps its width.
- Shape: 8px controls, 16px card, 3px lines. No shadows.
- Width: text 672px, fields 512px, page 1088px.
- Motion: none. Theme: light only.

## Layout
- Phone: one column. Wide: the same column, with the card drawing to its right. The rest stays empty.
- The start button comes after every fee, refusal and document, not at the top.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Card drawing | shows where to look | only when the answer is printed on the card | expiry date, address |
| Choice row | one of a few answers | two to six; labels repeat the meaning, never bare Yes or No | rest, hover, focus, selected, error |
| New address | appears after both choices, so nothing moves under a finger | one simple field only | hidden, shown, error |
| Rows | facts and answers | not for things to compare | with and without Change |
| Printed panel | what goes on the new card | nothing that is not printed | moved, not moved |
| Problem box | errors at the top, takes focus | on Continue only, never while typing | no answer, empty address |
| Draft marks (`draft.css`) | samples to confirm | delete the `draft.css` line on each page before launch | |

## Words
- Reading age about 9. "Runs out", not "expires". "Licence card", not "photocard" or "document". "Renew", never "reapply".
- "Yes, I have moved" and "No, it is the same". The hint must not ask a second question that would turn yes into no.
- Dates "9 March 1954". Money always with two decimals.

## Images and icons
- No icons. No crest: the department supplies it, for the left of its name.
- Still needed: the real card artwork, front and back, to redraw both diagrams.

## Rules of this domain
- Never show the address on record. Anyone with a licence number could then find where a person lives. Ask people to read their own card.
- Never put answers in the web address. The form uses POST.
- Legal points: none checked, because the country is unknown. Look up accessibility law, privacy law for health answers, and rules on driving while a renewal is pending.

## Acceptance checks
1. With only the card and this page, can a first-time user say within 10 seconds whether to choose yes or no?
2. On a 360px phone at 200% text, does every page work without sideways scrolling?
3. Is every fee, refusal and document visible before "Start renewal"?
4. On the check page, can a person say which answers will be printed on the card?

## Open
- Not made: the other questions, new-address lookup, payment, confirmation, payment failed, not eligible, session about to end, language switch, privacy page, accessibility statement. Links to these open `not-in-draft.html`.
- `service.js` keeps answers in the open tab only. The real service must validate and store on the server, and say how long answers are kept.
- With scripts off, the draft's check page shows the sample address, not the one typed.
- Not tested: real old phones, screen readers, real users with low vision.

## Changes
- 2026-12-23: first version. After looking: card moved to the first screen, draft marks quietened, 200% text overflow fixed, native radio buttons kept for browsers without custom properties.

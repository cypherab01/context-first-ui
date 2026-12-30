# Design: Renew your driving licence

This file holds the design decisions for this project. Read it before changing any interface. Change it when a decision changes, with a reason.

## Who and what
- Person: someone past 65 with weak eyesight and an old, small phone, who last did this years ago and wants it over. If it works for them, it works for everybody.
- Main job and deciding screen: finish the renewal without a mistake. Deciding screen: the address question.
- Fears, and what answers them: "What does the department have on me?" (the question shows the address on the licence). "What if I get it wrong?" (every answer can be changed, nothing is sent until payment). "What will it cost?" (first fact on the start page, same figure on the check page and its button).
- Posture: brief visit.
- Axes that matter: stakes 5, once in years 1, first-timer 1, regulated 5.

### Assumed, not confirmed
High risk (would change the design):
- No mandatory national design system applies. If one does, it wins: keep the structure and words, replace the tokens.
- One language. A second needs a switch in the header, beside "Get help".
- Identity is checked before the address question (licence number and date of birth), so the address may be shown.
- The photo on file is reused. If a new photo, an eyesight test or a medical form is needed, it must be named on the start page.

Low risk: name of the department, no login, bank card only, a text message as receipt.

## Direction
- Idea in one sentence: the licence card carries the answers. The question shows the card you have; the check page shows the card you will get.
- Where it comes from: the thing in the person's hand. "Has your address changed?" can only be answered by comparing with what the card says.
- It is: plain, steady, large. It is not: a government portal, a brochure, an app.
- The one memorable thing: the rose card. Rose means "this is what your licence says" and is used for nothing else.
- Rejected: **bare question pages in the familiar national style** (first idea; makes people remember what address the department has, and would fit any department). **One numbered paper form on a single page** (shows everything at once; too much for a small screen and weak eyes). **Counter board with numbered steps and a help column** (the help column has no room on a phone, and the number of steps is not known yet).
- Gives up: a fast first impression. The start page is long because costs and refusals come before the button.
- Departures from convention: "No" comes before "Yes", so the address field opens below both and nothing moves under a finger.

## Tokens
Source of truth: `styles.css`, `:root`
- Type: the phone's own font. No download on slow data, every script covered. 18px text on phones, 20px from 640px. Sizes 16, 18/20, 24, 30/40. Weights 400 and 700.
- Color: ink on white 17:1, second ink 8.8:1, action 9.3:1, action on the card 7.8:1, error 7:1. Red is for errors only.
- Card color: `--card`, `--card-band`, `--card-edge`, `--card-ink`. Rose because many licence cards are pink. **Set these to the color of your real card.**
- Space: 4 8 12 16 24 32 48, in px on purpose, so doubled text gets the room and not the gaps.
- Shape: 4px on controls, 16px on the card because the real object has round corners. No shadows.
- Width: one column of 42rem, card 25rem (near real card proportions).
- Motion: none. Theme: light.

## Layout
- One column at every width, left-aligned, in reading order. Rows put the label above the value on phones and beside it on wide screens.
- Browsers without custom properties (before about 2016) get the plain layer at the top of `styles.css`.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Licence card | what the licence says, now or next | never for messages or offers | short, as rows, large text |
| Rows | fact or answer, with Change | not for comparing | with and without Change, long value |
| Choice row | one of a few answers | whole row can be tapped, nothing preselected | rest, hover, focus, chosen, error |
| Error summary | what to fix, linked to the field | only after Continue | no answer, address missing |
| Button | the one act of the page | one per page | rest, hover, focus, pressed |

## Words
- Plain and short, reading age about 9. "Run out", not "expire". "Licence office", not a department name.
- Buttons say the act: "Start your renewal", "Continue to pay $40.00".
- Dates with the month in words. Address is free text, no forced postcode.

## Rules of this domain
- Must be visible before question 1: fee, time, documents, every reason for refusal, other ways to renew.
- Legal points checked: none, the country is unknown.
- Never: a crest or an "official" banner in this draft; an address in the web address; answers kept after the tab closes (shared computers).

## Facts the department must supply
Search the HTML for `CHECK:`.
- Fee and currency, delivery time, time to complete
- Phone number, hours, email, licence offices
- Who cannot renew online
- Declaration wording, and the law behind it
- Route for people with no fixed address
- **Can people drive while they wait for the new licence?** Not on the page, and it should be
- Web address, so the start page can say how to spot a fake site
- Accessibility statement and privacy notice, to link in the footer

## Acceptance checks
1. Someone who moved years ago can answer the address question without looking anything up.
2. At 200% text on a 360px phone every word of the address is visible.
3. Fee, refusals and documents are seen before the start button, and the fee is the same at the end.

## Open
- `service.js` stands in for the server. The finished service must check answers again, keep them on the server and let people return after closing the browser. This draft does not; the start page says so.
- Without scripts the start and check pages work, the question needs the server to receive the form.
- Date of birth, licence number, health, mobile number and payment lead to `not-built.html`.
- Not tested: a real old phone, a screen reader, people.

## Changes
- 23 December 2026: first version.

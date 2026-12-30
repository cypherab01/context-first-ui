# Design: Udaan

This file holds the design decisions for this project. Read it before changing any interface. Change it when a decision changes, with a reason.

## Who and what
- Person: someone in Nepal buying a one-way ticket on a phone for a brother or husband who is flying for the first time, to a job in Doha. Good with Facebook and eSewa, has never read an e-ticket. Asks the family before paying.
- Main job and deciding screen: pick the right flight on the results list.
- Fears, and what answers them: a bag fee at the airport (kilos on every row, in the price); going on the wrong night (airport time on every row, red line for flights after midnight); getting lost at a change (step list in the check sheet); being overcharged (Udaan's fee is its own line).
- Posture: brief visit. Words over icons, large targets, few choices.
- Axes that matter: stakes 5, frequency 1, expertise 1, regulation 4.
- Assumed, not confirmed: year is 2027; one adult; prices can include all tax, bags and the fee; Udaan is a ticket agency with its own fee; English first with Nepali one tap away (Nepali first if the phone is set to Nepali); bags go through on every one-change ticket Udaan sells.

## Direction
- Idea in one sentence: the ticket counter. The clerk first asks "direct, or with a change?", then says what each ticket means in plain words.
- Where it comes from in the subject: how tickets are sold at a counter in Nepal; the patro, the wall calendar with Nepali and English dates in one cell and Saturdays in red; marigold garlands at the departure gate.
- It is: plain, warm, exact. It is not: glossy, dense, playful.
- The one memorable thing: the date strip as a patro, whose chosen day opens onto the page.
- Rejected, and why: **filter-and-sort list**, the usual travel-site answer, mixes direct and changing flights and leaves a first-time buyer to work out the difference. **Day on a line**, every trip drawn on one time axis, shows waiting well but needs width a phone lacks; its waiting bar was kept. **One question at a time**, easiest to start but hides the comparison families make together.
- Departures from convention, with reason: list is grouped by direct or one change even when one change is cheaper, and the bar above shows both prices so nothing is hidden. 12-hour clock, because "01:40" is misread; the check sheet gives the 24-hour time printed on the ticket.

## Tokens
Source of truth: `styles.css`, `:root`
- Type: Mukta 400 and 700, self-hosted. One family drawn for Devanagari and Latin together, with tabular figures. Considered: Noto Sans Devanagari (already on Android, but its Latin partner differs by phone), Hind (would need downloading; not compared side by side). Sizes 14 16 18 22 28.
- Color: white ground, indigo-black ink, marigold for the trip picked and the thing to press, calendar red for Saturdays and night warnings. Nothing else has color.
- Space: 4 8 12 16 24 32 48. Inside a flight 0 to 8, between flights 32, page margin 16.
- Shape: 6px corners, thin rules between flights, one shadow (sheet footer).
- Width: page 70rem, side column 18rem, sheet 32rem, text 60 to 65ch.
- Motion: the sheet rises 24px in 200ms; jump to a group scrolls. Neither with reduced motion.
- Theme: light only, for daylight.

## Layout
- Phone: trip, days, two ways (sticks to the top), sort and filters, direct flights, one-change flights, work advice, help. The check sheet fills the screen.
- Wide: same order; each flight becomes one line of four columns; advice and help sit in a sticky right column; the sheet is a right-hand panel.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Day cell | pick another day by price | seven days around the search | chosen, Saturday, lowest, none, loading |
| Two ways bar | compare direct with one change, jump between them | results only | current, none match |
| Flight row | everything needed to decide | one per ticket | next-day arrival, night departure, overnight wait |
| Waiting bar | wait against flying time, one scale per list | one-change flights only; direct ones are all alike | |
| Check sheet | exact details before going on | after Choose | price changed, sold out, next page missing |
| Notice | something is wrong or missing | not for ordinary success | airline silent, offline |

See the states with `?show=loading`, `error`, `partial`, `changed`, `soldout`. Tick both filters on 13 March for an empty group; search Kuala Lumpur for no flights.

## Words
- Voice: a patient clerk. Short sentences, says the unwelcome fact.
- Names we use (and do not): direct (not non-stop), one change (not layover, transit, stop), big bag and hand bag (not checked, cabin), Choose (not Book, until it books).
- Formats: Sunday 14 March; 8:55 am; Rs 1,37,400. Nepali: Nepali date first, English date in Latin figures because that is what tickets and visas show.
- Languages and scripts: English and Nepali, all in `text.js`. Airline names stay as on the aircraft.

## Images and icons
- None. An arrow between times is the only drawing. No airline logos until the owner supplies licensed files.
- Still needed from the owner: Udaan logo, phone number and hours, agency licence number, real flights.

## Rules of this domain
- Must be visible, and when: on the row without a tap, the total for everyone, bags, waiting place and time, arrival day, time to be at the airport. Fare, tax and Udaan's fee as separate lines before going on.
- Legal points checked (news reports, not legal advice; have them confirmed):
  - Workers need labour approval and passport to leave. Department of Immigration, reported 31 May 2026: https://english.ratopati.com/story/64921
  - "Free visa, free ticket" covers Malaysia and six Gulf states including Qatar and the UAE. Reported as still applied, with a bill to abolish it in preparation, 5 Dec 2026: https://www.spotlightnepal.com/2026/12/05/free-visa-and-ticket-provision-be-abolished/ and https://english.ratopati.com/story/68887. **The wording in `text.js` (`workPays`) must follow what Parliament decides.**
  - Not checked: Nepal's price display and refund rules for travel agencies.
- 14 March 2027 is 30 Falgun 2083: https://vedicmarga.com/hindu-calendar/2027/03/14/
- Never: seats-left or viewer counts without live data, pre-ticked extras, a warning against the cheapest ticket that is not a fact about it.

## Acceptance checks
1. From any row, without a tap: total, bags, wait, arrival day, airport time.
2. The total in the sheet equals the price on the row, for one and for several adults.
3. The price on a day equals the cheapest flight shown when that day is opened, filters included.
4. A flight leaving after midnight names the night to travel to the airport.
5. Back closes the sheet and restores day, filters and language.

## Open
- The passenger page does not exist; the button says so. Set `SITE.nextPage` in `data.js`.
- Nepali text needs a native editor. Not tested with a screen reader, on a real phone, or with real users.
- Nepali dates cover 13 February to 13 April 2027 only.
- No return trips, children or infants, and no airline filter.
- `outline: none` appears twice on purpose: headings focused by script, and checkboxes whose frame shows the focus ring instead.

## Changes
- 2026-12-23: first version.

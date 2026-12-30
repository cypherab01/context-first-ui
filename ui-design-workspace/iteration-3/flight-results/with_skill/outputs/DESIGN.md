# Design: Udaan, flight results

This file holds the design decisions for this project. Read it before changing any interface. Change it when a decision changes, with a reason.

## Who and what
- Person: somebody in Nepal choosing a one-way ticket on a phone for a first job abroad, either the worker or the sister, father or wife who pays. Good with a phone, new to flying.
- Main job and deciding screen: pick one flight from this list without regretting it.
- Fears, and what answers them: wrong date (Nepali and English date together, weekday always); going to the airport on the wrong night (red line on flights after midnight); hidden cost (one price with taxes, bag and our fee, in every row); getting lost while changing planes (separate group, wait in hours, "Transfer" not "Exit"); being cheated by a middleman (fee on its own line, "ask who pays for the ticket").
- Posture: brief visit. Large type, words instead of icons, few controls.
- Axes that matter: stakes 5, expertise 1, frequency 1, emotion 4.
- Assumed, not confirmed: 14 March is 2027 (a Sunday); 1 adult; everybody carries a 30 kg bag; English first, Nepali one tap away (a phone set to Nepali opens in Nepali); Udaan is an agency that adds its own fee; one ticket covers both flights of a journey.

## Direction
- Idea in one sentence: the family's wall calendar, dressed for a send-off, with the tickets laid out in two piles: straight to Doha, or change plane once.
- Where it comes from in the subject: the patro on every kitchen wall, where Nepali families settle dates, and the marigold garlands (mala) put on people leaving at Tribhuvan airport.
- It is: warm, plain, sure. It is not: jet-set, technical, festive.
- The one memorable thing: the big Nepali day number on the torn-off leaf. The leaf returns small wherever the day changes, and once more in the last check.
- Rejected, and why: (1) one long list with a sort bar on top, because anyone would think of it and it hides the question first-time flyers really have, "do I have to change planes?"; (2) a day timeline with flights as bars on a clock, because it is fine on a desk and unreadable at 360px.
- Gives up: strict cheapest-first order across the page. The first group says at once that changing plane is cheaper, with the price.
- Departures from convention: filters sit at the bottom of the phone, because the calendar needs the top, and beside them a way to call a person.
- The marigold ground was tried against door blue, red ochre and leaf green on the real first screen. Only marigold kept dark, readable text and felt like a happy day.

## Tokens
Source of truth: `tokens.css`
- Type: Mukta for everything people read; Annapurna SIL Bold (made for Nepal's Devanagari, with Nepali 5, 8 and 9), cut down and served as "Udaan Patro", for place names, headings and calendar numbers. Both OFL, see `fonts/OFL.txt`. Scale 12, 14, 16, 20, 24, title, 64. Weights 400 and 700.
- Color: ground #f7ae2d (ink on it 8.5:1), ink #1d1f36, second ink #4b4d68 (8.2:1), action #2b3f9f (9.1:1, only on things to press), red #a51c16 (Saturdays, calendar head, warnings that also say so in words).
- Space: 4 8 12 16 24 32 48 64 96. Inside a group 4 to 12, between groups 24 to 48.
- Shape: radius 6, calendar leaves 3. Shadow only on leaves, bar and sheets.
- Width: page 70rem, text 40rem.
- Motion: sheets rise 200 ms, colors 160 ms. Nothing else moves.
- Theme: light only; read outdoors and in daylight.

## Layout
- Phone: search, calendar, group, rows; bar with "Filter and sort" and "Call us". First flight starts about halfway down a 740px screen.
- From 40rem the price moves to the right of the journey. From 60rem filters stand at the left and the bar goes.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Calendar leaf | choose a day; mark a changed day | dates only, never as decoration | rest, hover, focus, chosen, Saturday, no flights |
| Flight row | compare | one per ticket | marked lowest, night departure, night wait, open details |
| Journey line | shows flying (solid) and waiting (dotted) in proportion | always with the words beside it | direct, one change |
| Sheet | filters, change search, last check | one at a time | price changed, sold out |

Page states, seen by adding `?state=` to the address: `loading`, `failed`, `none`, `partial` (an airline did not answer), `price` and `soldout` (after Choose). Offline shows by itself.

## Words
- Voice: a relative who has flown before. Short sentences, no travel jargon.
- Names we use: straight, change plane, big bag, hand bag, wait. Not: non-stop, layover, transit, baggage, PNR. In Nepali "उडान" means flight, so the company is written "Udaan" in running text.
- Formats: 12-hour clock with am/pm (Nepali: राति, बिहान, दिउँसो, बेलुका); weekday with every date; Rs 1,29,600.
- Languages: English and Nepali, both complete.

## Images and icons
- One drawing: the marigold garland (`mala.svg`), at the edge of the header only. Never hang it on a portrait: that means the person has died.
- Still needed from the owner: airline logos, if permitted.

## Rules of this domain
- Every row, without a tap: total for all people with taxes and fee, bags, changes, wait, arrival day.
- Checked: at Kathmandu airport workers need passport and labour permit, no receipts (Department of Immigration, 31 May 2026, english.ratopati.com/story/64921). "Free visa, free ticket" is policy since 2015, widely ignored, and the government proposes to end it (spotlightnepal.com, 5 Dec 2026). So the page says "if they promised it, ask them", not "the law says".
- Not checked: Nepal's rules on showing prices, refunds and agency fees; whether Qatar permits are being issued on the day; rules for workers changing planes in India.
- Never: seat-left counts, countdowns, pre-ticked extras, a mark for "lowest price" without its catch.

## Acceptance checks
1. From any row, without a tap: total, bags, changes, arrival day. Passed.
2. Total in the last check equals the row, for 1 and 3 people, with and without extra bag. Passed for five flights at 3 people and 40 kg.
3. A new date keeps people, bag, filters and language. Passed.
4. Somebody who has never flown can say which evening to be at the airport for the 1:20 am flight. To be tried with real people.

## Open
- All flights, numbers, fares, fees, bag and change rules are invented (`CHECK:` in `data.js`). Phone number, opening hours and licence number are placeholders.
- `next.html` is a plain "not built yet" page behind "Next: passenger names" and "Search another route".
- Calendar prices come from the sample; the real site needs a prices-per-day source.
- Nepali dates cover the year 2083 (until 13 April 2027). Use a maintained converter.
- Nepali text has not been read by a native speaker. No test with a screen reader or on a real old phone.
- Children and infants cannot be added yet.

## Changes
- 23 December 2026: first version.

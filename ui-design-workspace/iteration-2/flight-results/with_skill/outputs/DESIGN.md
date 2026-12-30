# Design: Udaan flight results

This file holds the design decisions for this project. Read it before changing any interface. Change it when a decision changes, with a reason.

## Who and what
- Person: someone in Nepal choosing, on a phone, the first flight a family member will ever take (or their own). They know the price they can pay. They do not know what "1 stop" or "transit" asks of the traveller.
- Others: the traveller, often on the other end of a WhatsApp or Viber chat, who has to agree and has to do it; the employer or agency in Qatar who fixes the date and may owe the ticket.
- Main job and deciding screen: pick one flight on this page, knowing the full price and what the day will ask of the traveller.
- Fears, and what answers them:
  - "He will get lost changing planes": results split into one plane / change planes; step-by-step day in every opened row.
  - "The price will grow": total with taxes, our fee and the chosen bag on the row; the split is in the opened row.
  - "Wrong night": a 1:30 am flight says which evening to be at the airport.
  - "The bag will be charged at the counter": choose 30 or 40 kg once, every price is restated.
  - "The permit is late": date-change and cancel cost in rupees in each opened row.
- Posture: brief visit, first time. Few controls, full words, no icon without a word.
- Axes that matter: stakes 5, expertise 1, frequency 1, density 3.
- Assumed, not confirmed:
  - 14 March means Sunday 14 March 2027, the next one from today (high risk only if wrong year).
  - Udaan sells connections on one ticket only, bags checked through. No self-transfer.
  - Udaan's fee is its own line (sample: Rs 500).
  - Price is per adult; child and infant fares are not in this page.
  - Advice to be at the airport 3 hours before departure.

## Direction
- Idea in one sentence: the first question is not "which airline" but "one plane or two", so that question is the layout.
- Where it comes from in the subject: how a counter clerk in Kathmandu answers a family. "One plane, forty-five thousand. If he can change in Delhi, thirty-nine."
- It is: plain, spoken, exact. It is not: dreamy, clever, a comparison engine.
- The one memorable thing: the bar. Unbroken means one plane, broken means you get off; the gap is as wide as the wait. It is used on each row, on the switch and on the lane headings, and nowhere else.
- Rejected, and why:
  - One ranked list with a stops filter: what every booking site ships. It hides the biggest difference between two flights in a small grey word.
  - All flights drawn on one shared clock from midnight to midnight: honest about time, but asks a first-time flyer to read a chart, and leaves no room for price on a phone.
- Gives up: one single cheapest-to-dearest order across all flights. Repaired by showing both starting prices, always in view.
- Departures from convention, with reason:
  - A row opens before it can be chosen. One more tap, but the day, bag and change rules are on screen when the button appears. The whole row is the tap target; "See details" only names it.
  - While an opened flight is on screen, "Choose this flight" takes the place of the sort, bag and filter bar at the bottom. One pinned bar at a time.
  - 12-hour times on the rows (what people say); the 24-hour time printed on the ticket is in the opened row.
  - Sort, bag and filter sit at the bottom on phones, in thumb reach; the top is needed for the date and the one-plane question.

## Tokens
Source of truth: the `:root` block in `styles.css`
- Type: Mukta (Ek Type, SIL OFL), 400 and 700, bundled. One family drawn for Devanagari and Latin together, so switching language does not change the look; tabular figures. Considered: Noto Sans Devanagari with Noto Sans (two families, Latin loses character), phone system font (two unrelated designs in one line). Scale 14 16 18 24 30.
- Color: the two Nepali passport covers. Chocolate brown (e-passport since 2021) is the frame and the ink. Green (the passport before it) means "you can press this" and nothing else. Struck: flag crimson and blue (first idea), sky blue (every airline), marigold (costume). White ground, not cream. Amber tint: something you must act on. Red: something failed, always with words.
- Contrast on ground: see the comment beside each token.
- Hex, not oklch: cheap and older phones.
- Space: 4 8 12 16 24 32 48. Inside a row 4 to 12, between rows 16 + rule + 16, page margin 16.
- Shape: radius 4, borders 1px, no shadows except the pinned bar and the dialog.
- Width: page 70rem, text 38rem.
- Motion: none, except a pressed state.
- Theme: light only. Read outdoors and in daylight.

## Layout
- Phone: trip, days, one-plane switch (stays in view), lane 1, lane 2, notes for workers. Sort, bag, filter pinned at the bottom.
- Wide (from 760px): the two lanes stand side by side, the switch becomes their headings, controls sit above.
- Fixed: price on the right edge of every row. Flexible: the bar.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Flight row | one flight, compared | in a lane | closed, open, sold out, price changed, busy, loading shape |
| Bar | flying against waiting | only for journeys | one plane, one change |
| Attention line | leaves at night, waits all night, goes through India | one per row at most, in that order | amber |
| Notice | whole-page trouble | above the lanes | offline, airline missing, failed, day passed, link flight gone, no flights on route |
| Day button | same search, other day | seven days | selected, no flights |
| Label-over-value control | sort, bag, filter | bottom bar | rest, focus, active |

## Words
- Voice: a patient clerk. Short sentences, "you", no travel slogans.
- Names we use: plane, change planes, wait, bag (goes under the plane), cabin bag (stays with you), Udaan fee. Not: stopover, layover, transit, PNR, itinerary, economy saver. The word "Transfer" appears once, because it is on the airport sign.
- Formats: Rs 1,24,500 (lakh grouping). Sunday 14 March. 5 h 5 min. Bikram Sambat date beside the search date.
- Languages: English and Nepali, switch at the top right, choice remembered, search kept. Airline names and flight numbers stay in Latin letters, as on the boards. Nepali uses Devanagari digits except on ticket times and flight numbers.
- English is the default until a native speaker has read the Nepali; then make Nepali the default (`DEFAULT_LANG` in `data.js`).

## Images and icons
- None. The bar is the only drawing. Airline names are text; no logos were supplied.

## Rules of this domain
- Must be visible on a closed row: total for the whole party, both times, arrival day if different, planes, wait, airline, bag weight.
- Checked December 2026, to be confirmed by the owner:
  - "Free visa, free ticket" since July 2015 covers Qatar; the employer pays visa and ticket. Widely ignored in practice. https://kathmandupost.com/miscellaneous/2015/09/07/explainer-9-things-about-free-visa-free-ticket-for-nepali-migrant-workers
  - Workers must leave from airports in Nepal; others need approval. 159 agencies were warned in July 2026 for using Indian airports. Whether a Kathmandu to Doha ticket that changes in Delhi counts is not stated. https://kathmandupost.com/national/2026/07/11/159-manpower-agencies-penalised-for-routing-migrant-workers-through-indian-airports
  - No departure on a work visa while the labour permit is pending. https://english.onlinekhabar.com/immigration-department-urges-workers-to-travel-only-after-labour-approval.html
  - 14 March 2027 is 30 Falgun 2083. https://merokalam.com/nepali-calendar/falgun/
- Never: seat counts, viewer counts, countdowns, pre-added extras, a "recommended" label without a reason.

## Acceptance checks
1. A person who has never flown can say, from the closed row alone, whether the traveller must change planes and where.
2. The 1:30 am flight: they turn up on Saturday evening, not Sunday evening.
3. The price on the row, in the button and on the next page is the same number, with bag and people included.
4. Choosing 30 kg changes the order when it should, and says what was added.
5. Changing the day keeps people, bag, sort and filters.

## Open
- All flights, numbers, times, prices and fees are samples (`data.js`).
- Udaan's phone number and licence number are not known. Set `HELP_PHONE` and `LICENCE` in `data.js` and they appear in the header and footer.
- `CHECK:` in the source marks each claim to confirm.
- Passenger page is a stub (`next.html`). No return trips, no child fares, no city other than Doha has flights, no Pokhara or Bhairahawa departures.
- Searching for today does not yet hide planes that have left; the feed should.
- To see the states sample data cannot reach: `index.html?demo=loading`, `error`, `partial`, `offline`, `priceup`, `soldout`.
- Bikram Sambat dates only for 13 February to 13 April 2027; use a calendar library for the rest.
- Nepali text needs a native reader.

## Changes
- 23 December 2026: first version.

# Domain notes: core four (flight, retail, government, betting)

Private notes that feed a UI design skill. Purpose: make the skill change *structure, density, tone and
components* per domain, not only the palette. Researched 2026-12-23.

## How to read this file

- IDs: `FLY-`, `SHOP-`, `GOV-`, `BET-` plus a running number.
- `(url)` after a claim = checked on that page. `UNVERIFIED` = general knowledge, not checked.
- `J:` = design judgement drawn from the sources; not a fact, may be overruled by real user research.
- Legal points always carry a jurisdiction tag such as `[UK]`, `[EU]`, `[US]`. None applies everywhere.
  Law moves: recheck before launch. This is not legal advice.
- `[secondary]` = law-firm or press summary rather than the regulator's own text.
- Axes run 1 (low) to 5 (high). "Browse vs task": 1 = pure browse, 5 = pure task. "Emotional vs
  neutral": 1 = neutral, 5 = emotional. "Novice vs expert": 1 = first-timers, 5 = daily experts.
- All brands, people and prices in the samples are invented. Search a name before using it publicly.
- Hex pairs listed in the visual directions were computed to pass WCAG AA for body text (4.5:1 or more).

---

# 1. FLIGHT AND TRAVEL BOOKING

## 1.1 Who comes, and in what state

- FLY-001 Four different visitors share one site: the *price hunter* (flexible dates, many repeat
  searches), the *fixed-date traveller* (wedding, school holiday, funeral), the *business traveller*
  (time matters more than price, knows the airport codes), and the *day-of-travel passenger* (at the
  airport, one hand, weak signal, needs gate or boarding pass). J: decide which one the page serves
  first; the home page must reach the fourth one in one tap.
- FLY-002 Mood: hopeful at "where", tense at "which", anxious at "pay". The fear is concrete: wrong
  date, misspelt name, hidden bag fee, price jumping between pages, missed connection. A newspaper piece
  on why people avoid phones for flights names typos, security and easier comparison on a laptop as the
  reasons (https://nzherald.co.nz/travel/why-some-travellers-refuse-to-buy-flights-on-a-phone/NW5WJYY5TFAQRP37W7DREKATYU).
- FLY-003 Channel mix. Baymard's survey of 3,125 US shoppers, last flight purchase, sources used: airline
  websites 50%, online travel agents 38%, airline apps 29%, aggregators 23%, loyalty portals 19%
  (https://baymard.com/research-articles/flight-booking-and-airlines-quantitative-ux-insights-2026).
  IATA's 2025 passenger survey: airline website preferred by 31% (down from 37%), mobile app 19% (up from
  16%), 25% among younger travellers
  (https://www.iata.org/en/pressroom/2025-releases/2025-11-05-02/).
- FLY-004 Frequency: a few times a year for most people (UNVERIFIED), so nobody remembers the interface.
  But 78% of Baymard's US sample belonged to at least one airline loyalty programme (same Baymard URL),
  so signed-in shortcuts for saved travellers pay off.
- FLY-005 Leisure and business differ in what they add: business travellers co-book hotels 56% vs 35%,
  cars 40% vs 22%; 46% of leisure travellers add nothing, against 18% of business (same Baymard URL).
  J: do not put a leisure booking through five add-on screens; nearly half want none of it.
- FLY-006 What makes them leave: results that contradict the filters, prices that look too cheap to be
  true, and "N people are viewing this" messages. In a 10-person US test, testers doubted low prices on
  weaker sites and reacted badly to viewer-count pressure; those sites averaged SUS 53 against 89 for the
  best three (https://www.userlytics.com/resources/blog/the-best-and-worst-ux-in-the-travel-industry/,
  small vendor study).

## 1.2 Core jobs in order

- FLY-007 1 Search (route, dates, people) -> 2 Compare and shortlist -> 3 Understand what the fare
  includes -> 4 Enter traveller names exactly as on ID -> 5 Choose or refuse extras -> 6 Pay -> 7 Get proof
  -> 8 Manage or change -> 9 Travel day.
- FLY-008 **The deciding screen is the results list.** That is where price, time, stops and bags are
  weighed together. Spend most design effort on the single result row and on its filters.
- FLY-009 People search again and again: one study of 29 students found about three refinements per search,
  and one route alone (Frankfurt to Honolulu) offered 8,777 combinations
  (https://smashingmagazine.com/2023/07/reimagining-flight-search-ux). So the search form must stay
  editable on the results page, with every value kept.

## 1.3 Axes

| ID | Axis | Score | Reason |
|---|---|---|---|
| FLY-010 | Stakes | 4 | Hundreds of currency units, often non-refundable, a wrong name can stop boarding |
| FLY-011 | Urgency | 3 | Low in planning, extreme on travel day |
| FLY-012 | Information density | 4 | 8-10 facts per option must be comparable without opening it |
| FLY-013 | Browse vs task | 4 | Mostly task; only "where can I go for 150" is browsing |
| FLY-014 | Emotional vs neutral | 3 | Destination is emotional, comparison must be neutral |
| FLY-015 | Novice vs expert | 2 | Rare use for most; a small expert group types IATA codes |
| FLY-016 | Visit frequency | 2 | A few trips a year, but many visits in one planning week |
| FLY-017 | Regulation | 4 | Price display, refunds, passenger data and passenger rights are all regulated |

## 1.4 What must be visible, and when

- FLY-018 *Before the first search:* the form itself. NN/g criticised a Southwest home page where a giant
  landscape pushed flight search down several inches so many users would not see it without scrolling
  (https://www.nngroup.com/articles/image-focused-design/).
- FLY-019 *On every result row, before any click:* total price for the party or a clearly labelled
  per-person total with taxes and unavoidable fees; departure and arrival times with `+1` day marker; total
  duration; number of stops, stop airport and layover length; operating airline when it differs from the
  seller; what bags are included. In a small Australian test (20 people) clear bag icons and consolidated
  facts were what made the faster site faster; about 3 in 10 on the slower site said filters did not behave
  as expected (https://www.lyssna.com/blog/flight-search-ux-booking-vs-expedia/, vendor study).
- FLY-020 *Bag-aware price:* let people state bags once, then restate **every** price to include them.
  Google Flights' Bags filter updates the displayed prices and does not normally remove flights
  (https://support.google.com/travel/answer/9074247?hl=en-GB). J: this is the best single differentiator
  for a new booking site.
- FLY-021 Why it matters: Which? snapshots of 15 routes (July 2024) found add-ons turning 29 GBP into
  124 GBP on one route; extras made up 59-77% of the final fare on the routes it highlighted
  (https://www.which.co.uk/policy-and-insight/article/which-cabin-bag-and-seat-selection-fees-that-can-quadruple-cost-of-flights-must-be-included-in-crackdown-on-sneaky-drip-pricing-aMglc7o13UvJ).
- FLY-022 *At fare choice:* change fee, refund rule, cabin bag size in cm and kg, checked bag weight, seat
  choice, all in words, for each fare. Keep to 5 or fewer columns, pin the headers, offer "show only
  differences", and compare about two at a time on phones
  (https://www.nngroup.com/articles/comparison-tables/).
- FLY-023 *From fare choice to payment:* a persistent trip summary with route, dates, people and running
  total that never changes without a visible line saying what was added.
- FLY-024 *Before pay:* full names, dates written with the month spelled out and weekday, airports with
  terminal, total, currency, what happens if plans change.
- FLY-025 *After pay:* booking reference in large selectable text, what was sent where, next deadline
  (check-in opens), calendar file, and the way to cancel.

## 1.5 Domain components, field by field

### FLY-026 Search panel
Trip type (return, one way, multi-city) as radios; From and To (accept city, airport name, IATA code,
misspelling; show country; show "all airports" group); swap button; dates; travellers and cabin; optional
"bags per person"; submit "Search flights".
- Accept typed dates as well as the calendar; spell out months; grey out the past and returns before
  departure; do not jump the visible month when choosing a return date
  (https://www.nngroup.com/articles/date-input/).
- J: default travellers to 1 adult, never preselect insurance or flexible fare here.
- Child age is asked at search only if it changes price or seating; say why.
- States: empty, filled, same origin and destination (inline error), date gone, no service that day,
  offline.

### FLY-027 Fare calendar / date strip
A 7-day strip above results on phone; a month grid on desktop. Each cell: weekday, date, lowest price,
"no flights" as text, not a blank. Mark the cheapest with a word as well as a tint. Cached prices carry
"seen 2 h ago". Never show a price that needs a hidden bag or membership without a label.

### FLY-028 Fare result row (the atom of this domain)
Reading order, left to right on desktop, two lines on phone:
1. Depart time, origin code -> arrive time `+1`, destination code (largest text after price)
2. Duration and a simple line with stop dots; stop airport and layover in words: "1 stop, AMS 1h 25m"
3. Airline name in text (logo is secondary) and "operated by ..." when different; flight number
4. Bags: "Under-seat bag included. Cabin bag +14.00 GBP" with icon plus words
5. Price block, right aligned, tabular figures: total, unit ("return, 2 adults"), "includes taxes and
   fees", then the action "Choose" - not "Book" until it books
6. Optional: emissions compared with typical for the route; self-transfer or overnight or airport-change
   warning
- States: *loading* skeleton rows with real row height, and a count that grows "42 of about 60 airlines
  checked"; do not reorder rows under the finger, show "12 new results, refresh list" instead.
  *Price changed*: keep the row, show old and new amounts and the direction in words, ask again.
  *Sold out*: row stays in place, greyed, "Sold out while you were looking", with nearest alternative.
  *Last seats*: only if the inventory system says so, with the fare it refers to. *Expanded*: legs,
  terminal, aircraft, layover, fare rules.

### FLY-029 Filters and sort
Order by use: stops, bags, price, departure window (two-thumb slider plus "morning, afternoon, evening"
shortcuts), airline, airport, duration. Show result count per value and applied filters as removable chips.
Sort: "Best" must explain its formula in one line; also cheapest, fastest, earliest. On phone, a full-height
sheet with "Show 23 flights" as the confirm button.

### FLY-030 Fare family chooser
Three or four columns (for example Hand, Standard, Flex). Rows: cabin bag, checked bag, seat, change,
cancel, refund as money or voucher, price difference `+22.00`. All fares same visual weight. The cheapest
is choosable without scrolling past an upsell dialog.

### FLY-031 Passenger form
Per traveller: title only if the carrier needs it, given names and surname "exactly as in your passport",
date of birth in three text fields, nationality and document only when the route needs it, frequent-flyer
number optional, assistance needs optional and free.
- `[US]` The TSA Secure Flight programme collects full name, date of birth and gender, with an optional
  redress number (https://dhs.gov/sites/default/files/publications/privacy_pia_tsa_secureflight.pdf, read as a search summary). J:
  say in one line why gender is asked.
- Handle one-word names, long names, accents and hyphens; show how the name will print on the ticket.
- `[EU]` From 23 October 2027 a traveller may have a name corrected or updated free at least once
  (Regulation (EU) 2026/2202, https://eur-lex.europa.eu/eli/reg/2026/2202/oj). J: build a "fix a typo"
  route from day one.

### FLY-032 Seat map
Cabin plan with row numbers and letters, wing, exits, toilets; each seat a button with price, position
("14C, aisle, extra legroom, 18.00 GBP"), and available, taken, selected, blocked shown by shape plus
colour. "Skip, seat me for free" has equal weight to "Continue". Offer the same choice as a plain list of free seats:
a blind user reports that seat diagrams read out as stray numbers and letters, that table grids are also hard by
touch, and suggests full text such as row, seat, window or aisle, and part of cabin
(https://blog.usablenet.com/accessibility-challenges-in-airline-ticket-booking-on-mobile).

### FLY-033 Extras (bags, seats, insurance, car)
One page, each unselected, each with price per person per flight and total, and "No thanks" is not needed
because nothing was added. Running total updates in view.

### FLY-034 Fare hold and session expiry
If the fare is really held for a time, show the remaining time in plain words at the summary, warn early
and offer an extension. WCAG 2.2.1 asks for turn off, adjust or extend (warning plus at least 20 seconds,
at least ten times) unless the limit is essential or real-time, and advises moving slow steps such as name
entry outside the timed part (https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html).
*Expired session*: keep the search, names and choices; re-price; say "The fare is still 220.00" or show old
and new.

### FLY-035 No results
Say which constraint killed it, then offer one-tap repairs with counts: "No direct flights on Fri 12 June.
1 stop: 14 flights. Sat 13 June direct: 3 flights. From Liverpool: 2 flights."

### FLY-036 Trip card and boarding pass
Next action first ("Check-in opens tomorrow 06:40"), then time, terminal, gate, seat, reference. Works
offline. Status in words: On time, Delayed to 07:25, Gate changed B12 to C4, Cancelled - your options.

## 1.6 Structure and density

- FLY-037 *Phone:* search collapses to a one-line summary bar ("MAN-LIS, 12-19 Jun, 2 adults, Edit");
  rows of about 96-120 px showing 4-5 per screen (J); filter and sort bar fixed at the bottom; price always
  at the same right edge; details open in place, not on a new page.
- FLY-038 *Desktop:* filter column 240-280 px, list 640-760 px, optional right rail with trip summary or
  map. 6-8 rows above the fold (J). Resist cards with photos: they halve the number of comparable options.
- FLY-039 Departure and return: pick outbound, then return, with the chosen outbound pinned above. Never
  hide that the outbound price may depend on the return.
- FLY-040 Only the inspiration page ("Anywhere under 150 GBP") may be loose, visual and slow. Everything
  after "Search" is a dense tool.

## 1.7 Look and feel

- FLY-041 Type: a sans with true tabular figures, a clear 0/O and 1/I/l, narrow enough for times and codes.
  Times and prices carry the weight; airline names do not. Color: one action color, one warning, one
  positive; status is never color alone. Images: places and real cabins in inspiration and product pages
  only; none in results.
- FLY-042 Useful precedent: the founder of the Flighty app points to airport boards as the analogue, with
  one line per flight and decades of learning what matters
  (https://developer.apple.com/news/?id=970ncww4).

Visual directions (pick one, do not blend):

- FLY-043 **Gate board.** Dark ground `#14171A`, cream text `#F4F1E6`, amber `#FFC72C` for the single
  thing to act on, `#FF8A5B` delay, `#8FD3A7` on time. Condensed grotesque, tabular, square corners, full-width
  rows split by 1 px lines, no cards. Fits: travel-day tools, trackers, airport or ground-transport sites.
- FLY-044 **Printed timetable.** Paper `#FBFAF5`, ink `#1B1E23`, one red `#C8102E`, grey `#5A5F66`.
  Neutral grotesque, small sizes, strong column alignment, hairlines, times as the grid. No shadows, no
  icons except bag and seat. Fits: comparison engines, rail plus air, European utility brands.
- FLY-045 **Tile kit.** Flat tiles in mixed sizes, each holding one word, price or pictogram: green
  `#2FC79A` with `#0B2B26`, sun `#FFD23F` with `#1D1A05`, coral `#FF7A5C` with `#2B0D05`, violet `#5B3FD6`
  with white. Heavy rounded sans, large prices, humour in copy. Fits: low-cost leisure carriers. Real
  precedent: Transavia's identity of tiles in different shapes carrying words, icons and prices
  (https://studiodumbar.com/work/transavia-rebranding). Results list still collapses to plain rows.
- FLY-046 **Long-haul quiet.** Stone `#F3EEE6`, brown-black `#2A211B`, clay `#7A3B2E`, soft `#6B5B4A`.
  A text serif for headings, humanist sans for data, wide margins, one large documentary photograph per
  page, fares as a short menu. Fits: premium cabins, small operators, curated trips. Not for 200-row lists.
- FLY-047 **Map first.** The map is the page; price labels sit on places; the list is a side sheet. Muted
  map, single strong label style, data-graphic typography. Fits: "where can I go", regional networks, ferry
  and bush operators.

## 1.8 Cliches to avoid

- FLY-048 Plane-window photo hero with a floating white search card; blue gradient sky; dotted arc with a
  tiny plane between two pins; plane icon as a bullet; "Your journey begins here"; suitcase and passport
  flat-lays; testimonial strip on a results page; three "Why book with us" icon cards; fake boarding-pass
  shape for everything; a chatbot in front of the search.

## 1.9 Trust, law, ethics

- FLY-049 `[EU]` Regulation (EC) 1008/2008 art. 23: the final price must be shown at all times, including
  taxes and unavoidable, foreseeable charges, with a breakdown; optional extras announced clearly at the
  start of booking and accepted only by opt-in. `[UK]` The retained version applies to flights from UK
  airports (https://www.legislation.gov.uk/eur/2008/1008/article/23).
- FLY-050 `[EU]` The EU court applied the opt-in rule to third-party cancellation insurance sold with a
  flight (case C-112/11, ebookers.com, https://mansfield.bailii.org/eu/cases/EUECJ/2012/C11211.html, read as a search summary).
- FLY-051 `[EU]` New: Regulation (EU) 2026/2202, published 2 October 2026, applies from 23 October 2027.
  Fares that include one piece of hand baggage must be displayed by default before booking starts; cheaper
  fares without it may still be offered; a personal item (40x30x15 cm, or fits under the seat) must be free;
  baggage dimensions, weights and charges must be clear at booking. Recital 43 names metasearch engines as
  well as airlines and intermediaries (https://eur-lex.europa.eu/eli/reg/2026/2202/oj; final text also read at
  https://data.consilium.europa.eu/doc/document/PE-39-2026-REV-1/en/pdf).
- FLY-052 `[UK]` The CMA's price transparency guidance (CMA209) under the DMCC Act 2024: every charge a buyer
  cannot avoid is mandatory and belongs in the total, whatever it is called, including booking fees and local
  charges paid on arrival; "from" prices must be realistic, meaningful and attainable
  (https://assets.publishing.service.gov.uk/media/691b10065a253e2c40d705d9/Price_transparency_-_CMA209_.pdf).
  The CAA enforces consumer law on air fares and says headline prices must include all unavoidable charges
  (https://www.caa.co.uk/our-work/about-us/enforcement/enforcement-of-consumer-law/).
- FLY-053 `[UK]` Family seating: in June 2026 the CMA opened a case into a carrier's paid "mandatory family
  seat"; no conclusion had been reported when checked
  (https://www.aoshearman.com/en/insights/cma-clamps-down-on-checkout-tricks-as-consumer-enforcement-pipeline-accelerates)
  [secondary]. J: if children must sit with an adult and that costs money, it is part of the price.
- FLY-054 `[US]` 14 CFR 399.84: an advertised air fare must be the entire amount payable; component charges
  may not be shown prominently or as large as the total; each-way fares needing a return must say so; opt-out
  extras are banned (https://www.law.cornell.edu/cfr/text/14/399.84). On 1 July 2026 DOT *proposed* letting
  components be as prominent as the total while keeping the total itself mandatory; outcome not confirmed
  (https://www.govinfo.gov/content/pkg/FR-2026-07-01/pdf/2026-13294.pdf).
- FLY-055 `[US]` Bag fees: the 2024 rule that required ancillary fees up front was struck down by the Fifth
  Circuit on 3 February 2026 and DOT restored the earlier rule in July 2026
  (https://www.federalregister.gov/documents/2026/07/02/2026-13450/increasing-flexibility-on-disclosure-of-airline-ancillary-fees,
  read as a search summary; the site blocks automated fetches). The remaining 14 CFR 399.85 text says the
  first screen with a fare quote must state that bag fees may apply and where to see them
  (https://www.law.cornell.edu/cfr/text/14/399.85). J: design to the stricter EU standard everywhere.
- FLY-056 `[US]` Airlines' customer service plans must allow a hold at the quoted fare, or free cancellation,
  for 24 hours when booking a week or more ahead (14 CFR 259.5, https://www.law.cornell.edu/cfr/text/14/259.5).
  J: show it next to the pay button; it lowers fear and costs nothing.
- FLY-057 `[UK]` Accommodation platforms: in 2019 several gave undertakings to the CMA to explain what affects
  ranking, including commission; stop false impressions of popularity (say if other viewers are looking at
  other dates); not place sold-out hotels in results to create pressure; compare like with like in discounts;
  include compulsory charges in the headline
  (https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe).
- FLY-076 `[IN]` India's consumer authority has acted against two airlines under the 2023 dark pattern
  guidelines: one for a pre-ticked loyalty enrolment and default marketing consent, one for an opt-out that
  read roughly "no, I will take the risk"
  (https://www.barandbench.com/law-firms/view-point/from-nudge-to-notice-what-indias-dark-pattern-orders-mean-for-digital-business)
  [secondary]. J: every "no" in the extras step is a plain "No bags" or "No insurance".

Dark patterns and the honest alternative:

- FLY-058 Bag fee revealed at step 5 -> bag question at search, all prices restated.
- FLY-059 "Only 2 left!" without basis -> "2 seats left at this fare" from inventory, or nothing.
- FLY-060 Insurance hidden in a required country drop-down -> separate, unselected, plain checkbox.
- FLY-061 Random seating used as a threat -> "We seat you free at check-in. Families: children sit with an
  adult at no charge" if true; if not, price it in.
- FLY-062 "Basic fare is NOT recommended" dialog -> one neutral comparison, then respect the choice.
- FLY-063 Refund offered only as voucher, cash hidden -> both options side by side, same size.
- FLY-064 Implying the price rose because you searched -> say when it was last checked and what it was.

## 1.10 Sample content

- FLY-065 Brands: **Halden Air** (HL), **Oriel Wings** (OR), **Tamarind Airways** (TM); booking site
  **Farepath**.
- FLY-066 Search bar: "Manchester (MAN) to Lisbon (LIS) - Fri 11 Jun to Fri 18 Jun 2027 - 2 adults, 1 cabin bag
  each".
- FLY-067 Rows (each way, UK and Portugal share a clock):
  - Halden Air HL 412 - 06:40 MAN -> 09:35 LIS - 2h 55m, direct - cabin bag included in price shown - **220.00
    GBP** return, 2 adults (fares 118.00, taxes and charges 46.00, cabin bags 56.00)
  - Oriel Wings OR 88 - 11:15 MAN -> 16:50 LIS - 5h 35m, 1 stop, AMS 1h 25m - **198.40 GBP**
  - Tamarind Airways TM 7 - 20:05 MAN -> 07:40 LIS +1 - 11h 35m, 1 stop, MAD 7h 40m overnight - **171.90 GBP** -
    "Overnight wait at Madrid"
- FLY-068 Fares: Hand (under-seat and cabin bag, no changes), Standard +22.00 (23 kg bag, change for 25.00),
  Flex +61.00 (refund to card until 24 h before).
- FLY-069 Traveller labels: "Given names, as in passport" - "Surname" - "Date of birth, for example 27 3 1988"
  - "Do you need help at the airport? It is free". People: Meera Kulkarni, Tomasz Wilk, Oyelaran Adeyemi-Clarke,
  Sukarno (single name).
- FLY-070 Messages: "This fare went up by 8.00 to 228.00 while you were typing. Nothing has been charged." -
  "HL 412 is delayed to 07:25. Your connection is still possible (55 minutes)." - "We could not reach Oriel
  Wings. Their flights are missing from this list. Try again."

## 1.11 Acceptance checks

- FLY-071 Pick any result row: can you state total price for the party, bags included, stops and arrival day
  without clicking? If not, fail.
- FLY-072 Choose the cheapest option and refuse everything: does the pay page show exactly the amount from the
  results row?
- FLY-073 Change one date from the results page: are route, people, bags and filters kept?
- FLY-074 Force a price change, a sold-out fare and an expired session: does each say what happened, what it
  costs now, and keep typed names?
- FLY-075 Search every urgency, scarcity or "recommended" string in the code: does each one trace to live data
  or a stated reason?


---

# 2. ECOMMERCE AND RETAIL

## 2.0 Retail is not one domain

- SHOP-001 J: decide the *kind* of shop before anything else, because structure follows from it:

| Kind | Buyer's question | Page that decides | Structure |
|---|---|---|---|
| Fashion, home, beauty | "Will it suit me, will it fit?" | Product page | Big images, few facts first, size help |
| Grocery, pharmacy, refill | "Same as last time, quickly" | Basket plus reorder list | Dense rows, steppers in list, no product page needed |
| Parts, tools, components | "Is it the exact right one?" | Filtered table | Spec table, model lookup, tiny images |
| Electronics, appliances | "Which of these three?" | Comparison | Specs, compare tray, reviews, delivery and removal |
| Gift, one-off | "Will it arrive by Friday?" | Product page | Date, message, packaging, guest checkout |
| Marketplace, second-hand | "Can I trust this seller?" | Listing page | Seller facts, condition photos, protection |
| Drop, collectible, art | "Is it real, can I still get it?" | Item page | Edition facts, provenance, fair queue |

## 2.1 Who comes, and in what state

- SHOP-002 NN/g names five shoppers: product-focused (wants speed and reorder), browsers (want new and
  popular), researchers (want layered detail, comparison, a basket that persists), bargain hunters (want old
  price, new price, saving, coupons that apply themselves) and one-time buyers (want guest checkout and
  company facts) (https://www.nngroup.com/articles/ecommerce-shoppers/). J: name the top two for the shop and
  cut features that serve none of them.
- SHOP-003 Mood: mild curiosity or a small chore; stress rises near payment, near a deadline and at
  returns. Device: phone for browsing in short bursts, larger screens for considered buys (UNVERIFIED for any
  given shop; check its own analytics).
- SHOP-004 Fear: wrong size, looks different in life, hidden delivery cost, late arrival, hard returns,
  card theft.
- SHOP-005 What makes them leave (Baymard, US, excluding people only browsing): extra costs too high 40%;
  delivery too slow 20%; did not trust the site with card details 19%; had to create an account 18%; checkout
  too long 17%; errors or crashes 17%; returns policy 13%; could not see the total up front 12%; card declined
  10%; too few payment methods 9%. Average documented abandonment 70.22% over 50 studies, and 42% had simply
  been browsing (https://baymard.com/lists/cart-abandonment-rate).

## 2.2 Core jobs in order

- SHOP-006 1 Land on the right shelf -> 2 Narrow -> 3 Judge one item -> 4 Pick the variant -> 5 See full
  cost and date -> 6 Pay as a guest -> 7 Track -> 8 Return or reorder.
- SHOP-007 **The deciding screen is the product page** for considered buys; for grocery it is the basket and
  reorder list; for parts it is the filtered table. Say which one in the design brief.

## 2.3 Axes

| ID | Axis | Score | Reason |
|---|---|---|---|
| SHOP-008 | Stakes | 2 | Usually returnable; rises to 4 for appliances or medical items |
| SHOP-009 | Urgency | 2 | Real only for gifts, food slots and true low stock |
| SHOP-010 | Information density | 3 | 1-2 for luxury, 5 for parts and grocery |
| SHOP-011 | Browse vs task | 3 | Fashion 2, refill 5 |
| SHOP-012 | Emotional vs neutral | 4 | Taste and identity; parts are 1 |
| SHOP-013 | Novice vs expert | 3 | Everyone can shop, few know this shop's jargon |
| SHOP-014 | Visit frequency | 3 | Weekly for grocery, yearly for sofas |
| SHOP-015 | Regulation | 3 | Price display, reviews, withdrawal, accessibility, product safety |

## 2.4 What must be visible, and when

- SHOP-016 *List item:* image, distinguishing name, price (and unit price where pack sizes differ), rating with
  count, colour swatches, stock or size gaps. Baymard: combine variants in one tile (42% of sites do not), show
  3 or more thumbnails (80% do not), unit price (67% do not)
  (https://baymard.com/research-articles/current-state-product-list-and-filtering).
- SHOP-017 *Product page, first screen:* name, price with tax status, variant choice with stock, delivery cost
  or "from", arrival date, returns in one line, buy button. Baymard: 67% of sites give no total cost estimate;
  60% of users look for the returns policy on the product page and 44% of sites do not link it there
  (https://baymard.com/research-articles/current-state-ecommerce-product-page-ux).
- SHOP-018 *Basket:* line items with variant and picture, per-line price, delivery, tax, total. `[UK]` The CMA
  suggests a sticky basket, a button that states the true added cost, or an automatic basket view, each with
  mandatory delivery included; and full delivery must stay in the total until the free-delivery threshold is
  reached (CMA209, paras 5.14-5.20,
  https://assets.publishing.service.gov.uk/media/691b10065a253e2c40d705d9/Price_transparency_-_CMA209_.pdf).
- SHOP-019 *Delivery:* give a date, not a speed. "2 business days" made testers calculate and hesitate; narrow
  ranges work; windows over about 5-7 days caused doubt; the date is read as a promise
  (https://baymard.com/research-articles/shipping-speed-vs-delivery-date).
- SHOP-020 *Checkout:* order summary with pictures stays reachable; phone number has a reason or is dropped
  (68% are reluctant to give it); both required and optional fields are marked; finished steps collapse into
  readable summaries (https://baymard.com/research-articles/current-state-of-checkout-ux).

## 2.5 Domain components, field by field

### SHOP-021 Product tile
Image ratio fixed per category (3:4 clothing, 1:1 objects); second image on hover or swipe; name in the form
"what it is, key difference" ("Oat linen shirt, relaxed"), price block, swatches with "+4", rating "4.6 (212)",
one badge at most and only a true one (New, Back in stock). Whole tile is one link; save button is separate.
States: loading (grey box of same ratio), sale (old price in words plus figure for screen readers), some sizes
gone ("S and XL left"), sold out (stays, dimmed image, "Tell me when back").

### SHOP-022 Variant picker
- Sizes as visible buttons, never a closed drop-down; 57% of sites fail this because unavailable sizes stay
  hidden until opened (Baymard product page URL above).
- Colour: swatch plus name in text plus image change. Unavailable: outlined with a strike and text "Out of
  stock", still selectable for a notification.
- Do not silently change a chosen size when colour changes; say "M is sold out in Moss. Choose another size."
- Size help beside the sizes: conventional and numeric sizes, cm and inches, how to measure, model height and
  size worn; Back closes the guide, not the page. 83% of desktop and 87% of mobile apparel sites give too little
  (https://baymard.com/research-articles/apparel-size-information).
- Buy button without a size: move focus to the size group and say "Choose a size", do not disable the button
  mutely.

### SHOP-023 Gallery
Order: whole item, on a person or in a room for scale, detail, back, inside, packaging or label. 42% of users
try to judge size from pictures and 37% of sites give no scale image (Baymard product page URL). Phone: swipe with
real thumbnails, not dots only. Zoom without a modal trap.

### SHOP-024 Price block
Current price, unit price, old price with its basis ("Lowest price in the last 30 days 64.00"), tax status, member
price labelled as such. Never show "Save 60%" without the reference.

### SHOP-025 Delivery and returns line
"Get it Tue 12 - Wed 13 Jan, 4.95. Free over 120.00. Return within 30 days, free." Postcode field inline. Order
cut-off as a live real one ("Order in 2 h 14 min for Tue 12 Jan"): Baymard recommends a dynamic cut-off because
83% of sites use a static one (checkout URL above). J: that countdown is legitimate only because it is true; it
resets to the next real date, not to the same offer.

### SHOP-026 Filters
Price, rating, colour, size, brand wherever they apply; multiple values within one type; applied filters shown and
removable; sort by price, rating, best selling, newest; sidebar once there are more than about 8 filter types
(product list URL above). Add category-specific ones: thread size, inseam, voltage, allergens. Count beside each value.

### SHOP-027 Basket
Thumbnail, name, variant, unit price, minus/plus buttons with a typed field (95% of sites lack this combination,
checkout URL), remove with undo, save for later, delivery estimate, total. States: *price changed* ("Was 84.00 when
you added it, now 79.00"), *no longer available* (kept, excluded from total, alternatives), *quantity limited*, *empty*
(recent items, not a cartoon), *merged after sign-in* (say what was added).

### SHOP-028 Checkout
Guest first and largest; account offered after purchase. Aim for 7-8 fields: an ideal flow has 12-14 form elements,
the US average showed 23.48 (cart abandonment URL above). Address lookup with manual fallback; one name field;
"billing same as delivery" checkbox; card fields visually set apart, since people judge safety by appearance
(https://baymard.com/research-articles/perceived-security-of-payment-form). Card declined: keep everything, say what to
try, offer another method. Pay button states the amount: "Pay 101.45 GBP".

### SHOP-029 Reviews
Score, count, spread by star, filter by size or use, "fits small / true / large" scale, photos in one browsable
gallery, seller replies styled apart. Say how reviews are collected and whether purchase was checked.

### SHOP-030 Order and returns
Timeline with dates, carrier, parcel contents. Return flow: choose item, reason (optional), method, refund amount and
date, label. `[EU]` add the withdrawal function, SHOP-045.

### SHOP-031 Search with no results
Repeat the query, fix spelling visibly, relax one term at a time with counts, show nearest category, offer contact.

### SHOP-032 Kind-specific parts
- *Grocery:* stepper in the row, "usual items" list, slot picker with sold-out slots visible **before** filling the
  basket, substitution choice per item and whole order inside the basket, and own choice of substitute. Baymard's
  2026 tests found slots and substitutions revealed too late
  (https://baymard.com/research-articles/online-grocery-ecommerce-ux-2026).
- *Parts:* "Find by model number" with a picture of where the plate is; table with sortable columns, tiny greyscale
  images, "fits: 14 models"; PO number and line notes. McMaster-Carr is the usual reference: permanent category
  sidebar, wide search, spec tables, no promotions; its weakness is that shipping and tax arrive after the order
  (https://dev.to/medusajs/9-ux-best-practices-for-ecommerce-1oao, a commentator, not a study).
- *Marketplace:* seller name, legal type (trader or private), location, returns, history, condition grade with
  photographed faults.
- *Luxury:* measurements, materials, interiors, item in use, a price or at least a range without hover, no survey
  pop-ups, working store finder (https://www.nngroup.com/articles/luxury-principles-ecommerce-design/).

## 2.6 Structure and density

- SHOP-033 *Phone:* 2 columns for looks, 1 column list rows for facts (parts, grocery). Filter and sort bar sticky.
  Product page order: gallery, name and price, variant, delivery line, buy, then facts, then reviews. Sticky buy bar
  appears only after the main button scrolls away, and repeats price and chosen variant.
- SHOP-034 *Desktop:* fashion 3-4 columns with air; grocery 5-6 or rows; parts full-width table with left tree.
  Product page 55-60% gallery, 35-40% buy column that sticks.
- SHOP-035 J: home page shows the range fast. Real categories with real products beat one campaign; a returning
  buyer sees reorder or recently viewed first.

## 2.7 Look and feel

- SHOP-036 The product is the colour. Interface chrome stays quiet unless the shop's whole point is loudness. Type
  follows the goods: engineered goods want a plain grotesque with tabular figures; cloth, food and craft can carry a
  characterful display face at large sizes only. Prices always in the most readable face, never in script or thin.

Visual directions:

- SHOP-037 **Working catalogue.** White, panel `#F1F3F5`, ink `#15181C`, link blue `#0B4FB3`, sale `#B3001B`.
  Compact sans, 13-14 px table text on desktop, hairline rules, square images, zero marketing. Fits: parts, trade,
  stationery, electronics.
- SHOP-038 **Lookbook.** Off-white `#F7F5F2`, near-black `#161412`, grey `#6A625A`, no accent; colour comes only from
  photographs. Uneven grid with full-height images, small text, generous white, captions with fabric and maker. Fits:
  clothing, furniture, ceramics. Keep filters and prices plainly visible.
- SHOP-039 **Market stall.** Cream `#FFF8E7`, leaf ink `#23300F`, green `#2F6B1E`, ticket yellow `#FFD84D` for price
  tags, red-brown `#A3260F` for offers. Chunky rounded or slab display, cut-out produce, price tickets as the main
  graphic device, dense rows. Fits: grocery, bakery, garden, local shops.
- SHOP-040 **Loud drop.** Acid `#E3F25A`, black `#0A0A0A`, orange `#FF6A3D`. Oversized condensed type, hard edges,
  stickers, one product per screen, stark flash photography. Fits: records, sneakers, prints, games. Checkout goes calm
  and plain.
- SHOP-041 **Field guide.** Illustrated plates, labels with leader lines, serif names, numbered specimens, facts first.
  Fits: seeds, tea, outdoor kit, books, science toys.

## 2.8 Cliches to avoid

- SHOP-042 Full-width hero slider with "Shop now"; three columns of truck, padlock and headset icons; newsletter pop-up
  with 10% off before anything is seen; beige-serif "premium" look for every brand; rounded pastel cards for tools;
  star ratings all 4.9; "Trending now" with no basis; invented scarcity; stock photo of a smiling woman with bags;
  infinite carousels of near-identical tiles.

## 2.9 Trust, law, ethics

- SHOP-043 `[UK]` Urgency and discounts. CMA letter of March 2023 calls these likely to mislead: timers for offers that
  continue or are replaced by a similar one; basket timers that restart; low-stock claims when stock is coming; "10
  people viewing" when stock is plentiful; sales figures for other models or old periods; old prices that were brief,
  long ago or hardly ever paid; conditions such as minimum spend not shown with the offer
  (https://assets.publishing.service.gov.uk/media/64232b153d885d000cdadd30/OCA_business_open_letter_FINAL.pdf).
- SHOP-044 `[UK]` It is now enforced with fines. October 2026: Wayfair 4.8 million GBP over countdown "flash deals" whose
  products stayed at or below that price; Appliances Direct 1.2 million GBP over repeating timers and pre-selected paid
  installation and recycling; Gold's Gym over a joining fee left out of the price
  (https://www.mills-reeve.com/publications/the-price-isn-t-right-cma-fines-three-firms-over-misleading-sales-tactics/)
  [secondary].
- SHOP-045 `[EU]` Since 19 June 2026 online contracts with a statutory withdrawal right need an online withdrawal
  function: labelled "withdraw from contract here" or as clear, available and prominent through the whole period, then a
  "confirm withdrawal" step, then a dated receipt by email. Bespoke, perishable and sealed hygiene goods are outside it
  (https://www.gtlaw.com/en/insights/2026/5/eu-consumer-law-new-withdrawal-button-requirements-for-online-contracts)
  [secondary; Directive (EU) 2023/2673]. National timing varies.
- SHOP-046 `[EU]` A percentage or "price highlight" claim must be worked out from the lowest price of at least the
  previous 30 days (Court of Justice, C-330/23, 26 September 2024,
  https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152en.pdf).
- SHOP-047 `[UK]` Since 6 April 2025 fake reviews and hidden paid-for reviews are banned practices, and whoever publishes
  reviews must take reasonable steps to stop them (CMA208,
  https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf).
  `[US]` The FTC rule on fake reviews (16 CFR 465) took effect 21 October 2024, covers AI-written ones, and bars calling the shown reviews
  complete when bad ones were held back
  (https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials).
- SHOP-048 `[US]` The FTC's 2022 report groups dark patterns as: misleading and disguised ads; hard cancellation; buried
  terms and junk fees; tricking people into sharing data
  (https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers).
  Amazon's 2025 settlement (2.5 billion USD; press summary) requires a clear button to decline Prime and cancellation as easy as joining
  (https://fortune.com/2025/09/25/amazon-ftc-settlement-prime-automatic-renewal-lina-khan-dark-patterns/) [secondary].
  The FTC's separate "click to cancel" rule was struck down on procedure in July 2025; other US federal and state law
  still applies
  (https://www.wilmerhale.com/insights/client-alerts/20250801-eighth-circuit-vacates-the-ftcs-click-to-cancel-rule-but-federal-and-state-regulators-likely-to-remain-active).
- SHOP-049 `[UK]` Cookies and consent: the ICO and CMA name harmful nudges, confirmshaming, biased framing, bundled
  consent and bad defaults, and expect refusing to be as easy as accepting
  (https://www.drcf.org.uk/siteassets/drcf/pdf-files/harmful-design-in-digital-markets-ico-cma-joint-position-paper.pdf, read as a search summary; both
  regulators' sites refused the fetch).
- SHOP-050 `[EU]` The European Accessibility Act has applied to ecommerce since 28 June 2025; service firms with fewer than
  10 staff and up to 2 million EUR turnover or balance sheet are exempt
  (https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/).
- SHOP-051 `[IN]` The 2023 guidelines list 13 dark patterns; platforms were told in June 2025 to self-audit within three
  months; orders have covered memberships and donations added to baskets, tax added late and a repeating 24-hour timer
  (https://www.barandbench.com/law-firms/view-point/from-nudge-to-notice-what-indias-dark-pattern-orders-mean-for-digital-business)
  [secondary].

Honest alternatives:

- SHOP-052 "Only 1 left" -> "1 in stock, more expected 20 Jan". Timer -> "Sale ends Sun 24 Jan, 23:59" once, in text.
- SHOP-053 "No thanks, I hate saving" -> "No thanks". Pre-ticked warranty -> two unticked choices with price per year.
- SHOP-054 Subscription chosen by default -> one-off purchase selected; subscription shows price, frequency, how to stop.
- SHOP-055 Account wall -> guest; "Save these details for next time?" after the order.

## 2.10 Sample content

- SHOP-056 Shops: **Lindholt & Rao** (clothing), **Potluck Lane** (grocery), **Fixwell Parts** (appliance spares),
  **Nightjar Pressings** (records).
- SHOP-057 Clothing: "Harbour overshirt, moss - 84.00 GBP - 280 g brushed cotton, made in Porto - sizes XS S M L XL (XL out
  of stock, back about 20 Jan). Model is 183 cm, wears M." Review: "Sleeves run long. I am 170 cm and took S. - Danika, bought
  in Nov". Socks, 2 pairs 12.50.
- SHOP-058 Basket: 84.00 + 12.50 = 96.50; delivery 4.95; total **101.45 GBP**, includes 16.91 VAT; "Spend 23.50 more for free
  delivery"; arrives Tue 12 - Wed 13 Jan.
- SHOP-059 Grocery: "Rolled oats 1.2 kg - 2.10 - 1.75 per kg"; "Rolled oats 750 g - 1.50 - 2.00 per kg"; "Conference pears,
  loose, about 160 g each - 2.40 per kg"; slot "Thu 14 Jan, 18:00-19:00, 3.50"; "If sold out: replace with my choice / leave out".
- SHOP-060 Parts: "Door seal, fridge section, 1015 x 575 mm, push-in, white - fits Kelwick FF190, FF195, FF210 - part DS-1015W -
  31.20 - 14 in stock". Search hint: "Model number, for example FF190. It is on a label inside the door."
- SHOP-061 Messages: "Your card was declined. You have not been charged. Try another card or pay by bank." - "Moss in M sold
  out while you were choosing. M is left in Ink and Clay."

## 2.11 Acceptance checks

- SHOP-062 Without adding to the basket, can a buyer read the delivery cost, arrival date and returns rule on the product page?
- SHOP-063 Pick each unavailable variant: is it visible before opening anything and explained in words?
- SHOP-064 Buy as a guest with keyboard only: 8 or fewer typed fields, no account, amount on the pay button equal to the basket
  total?
- SHOP-065 Swap all product photos for another shop kind (shirts for bolts). If the layout still feels right, it is generic: redo it.
- SHOP-066 Reset the clock past every "ends" time: do the offers really end, and does each old price have a stored basis?

---

# 3. GOVERNMENT AND PUBLIC SERVICE

## 3.1 Who comes, and in what state

- GOV-001 They come because they must. There is no competitor to leave for, so failure shows up as phone calls, counter
  queues, paid agents, wrong applications and unclaimed money, not as a bounce rate.
- GOV-002 Situations: a birth, a death, lost work, moving home, a fine, a business licence, a storm. Mood runs from dull chore
  to real distress. J: write every page so it works for someone who is upset, tired and doing this once.
- GOV-003 Everyone means everyone: old phones, prepaid data, shared or library computers, low literacy, second language, screen
  readers, people acting for a parent. NN/g's older estimate put about 30% of web users in the low-literacy group and named
  government sites as ones that must serve them; a simplified site raised success for both low and high readers
  (https://www.nngroup.com/articles/writing-for-lower-literacy-users/, 2005: 46% to 82% and 68% to 93%).
- GOV-004 Device and entry: on GOV.UK in December 2025, 61% of visits were mobile, 38% desktop, 1% tablet; about two thirds arrive
  from outside search engines (https://insidegovuk.blog.gov.uk/2026/01/28/how-people-used-gov-uk-in-2025/). J: most people land deep
  inside, so every page must say whose site it is, what it is about and what to do, without the home page.
- GOV-005 Fear: getting it wrong and being punished, losing a deadline, a scam copy of the site, exposing private facts, being sent to
  another office.
- GOV-006 Three costs drive people away: *learning* (am I eligible, how), *compliance* (forms, proofs, time, fees), *psychological*
  (stress, stigma). US authors note tens of billions of dollars of help go unclaimed yearly
  (https://www.theregreview.org/2024/07/01/herd-moynihan-widman-identifying-and-reducing-burdens-in-administrative-processes/). J:
  score each screen against these three.

## 3.2 Core jobs in order

- GOV-007 1 Is this the real, right place -> 2 Does it apply to me -> 3 What will it cost, take and need -> 4 Answer questions -> 5 Give
  proof -> 6 Check and declare -> 7 Pay if needed -> 8 Get proof of submission -> 9 See status -> 10 Correct, appeal or renew.
- GOV-008 **The deciding screen is the question page** (one question, plainly asked, with an error that helps). Second is the start page:
  it saves or wastes the whole journey. The home page matters far less.

## 3.3 Axes

| ID | Axis | Score | Reason |
|---|---|---|---|
| GOV-009 | Stakes | 5 | Money, home, legal status, health |
| GOV-010 | Urgency | 3 | Deadlines and emergencies; else calm. Never manufactured |
| GOV-011 | Information density | 2 | Low per page; high only in registers, maps and staff tools |
| GOV-012 | Browse vs task | 5 | Almost pure task |
| GOV-013 | Emotional vs neutral | 1 | Steady and warm, never selling |
| GOV-014 | Novice vs expert | 1 | Once a year or once a life; agents and staff are the exception |
| GOV-015 | Visit frequency | 1 | Rare, so nothing may depend on memory |
| GOV-016 | Regulation | 5 | Accessibility, privacy, records, language and equality duties |

## 3.4 What must be visible, and when

- GOV-017 *Every page:* name of the body, that it is official and how to check, language switch, contact by more than one channel, plain
  title, last-updated date on guidance.
- GOV-018 *Start page:* what the service does, cost, time it takes, documents needed, other ways to apply, sign in or resume, one start
  button (https://design-system.service.gov.uk/patterns/start-using-a-service/).
- GOV-019 *Before effort:* anything that rules a person out comes first
  (https://www.gov.uk/service-manual/design/form-structure). A simple rule such as an age limit goes on the start page; complex rules go
  in a short checker (https://design-system.service.gov.uk/patterns/check-a-service-is-suitable/).
- GOV-020 *At each sensitive question:* why it is asked and who will see it.
- GOV-021 *Before submit:* every answer, each with a Change link, and a button that names the act ("Send application").
- GOV-022 *After submit:* reference, what happens next, by when, who to contact, a copy to keep.
- GOV-023 *Later:* status in words, date of last change, what the person must do now or "Nothing to do".

## 3.5 Domain components, field by field

### GOV-024 Identity strip
Emblem or name, a line saying it is official, expandable proof. `[US]` The USWDS banner says the site is an official US government site,
explains .gov/.mil and HTTPS, sits on every page after the skip link, uses fixed text, and must never be used on a non-government or test
site (https://designsystem.digital.gov/components/banner/). J: mock-ups and demos must use an invented body, never a real emblem.

### GOV-025 Start page
Title as the task ("Report a broken street light"), 2-3 short paragraphs, "You will need" list, "It costs 120", "Takes about 8 minutes",
start button, "Continue a saved application", other ways to apply. No hero image.

### GOV-026 Eligibility checker
3-7 simple questions, no personal data, result page: yes / no / maybe, reason, amount or cost, time, next step, and what else to try if no.
Do not ask again later for what was answered here.

### GOV-027 Question page
Back link at top, small section caption, question as the page heading and as the field label, one-line hint, input, "Continue" on the left.
No asterisks; write "(optional)". Try without a progress bar first and fix the order of questions; if one is needed keep it as simple as
"Question 3 of 9" and only if the count is reliable (https://design-system.service.gov.uk/patterns/question-pages). USWDS allows a step
indicator for linear forms of three or more stages, not where steps vary or can be done in any order
(https://designsystem.digital.gov/components/step-indicator/).

### GOV-028 Fields
- *Name:* ask only if needed; "Full name" in one long field fits most names; "Given names" and "Family name" for international users; no
  titles; spellcheck off (https://design-system.service.gov.uk/patterns/names/).
- *Known date:* three boxes day, month, year with an example; accept "jan"; never jump focus automatically
  (https://design-system.service.gov.uk/components/date-input/).
- *ID or account number:* accept spaces and dashes; show where to find it on the document.
- *Address:* postcode or locality lookup with manual entry always offered.
- *Money and measures:* unit shown outside the box; accept commas.
- *Radios* over drop-downs up to about 10 choices (J); include "I do not know" where honest.

### GOV-029 Document upload
Say what counts as proof with examples, accepted types, size, and "a phone photo is fine if all four corners show". Ask only if vital; let the
same file be reused. Errors name the fix: "The selected file must be smaller than 5MB", "must be a PDF or JPG", "is password protected"
(pattern: https://design-system.service.gov.uk/components/file-upload/). States: uploading with percent, scanning, received, unreadable
("We cannot read the date on page 2. Upload it again."), later-allowed ("Send this within 14 days").

### GOV-030 Error handling
Check on submit, not while typing; keep every entry; put "Error:" in the page title; summary at the top that takes focus and links to each
field; message beside each field; do not use validation to tell someone they are not eligible
(https://design-system.service.gov.uk/patterns/validation/). System fault: say it is our fault, whether answers were saved, when to return.
VA's rule: apologise if the agency caused it, neither blame nor apologise if the user did, always give a next step
(https://design.va.gov/patterns/help-users-to/recover-from-errors).

### GOV-031 Task list for long applications
Sections as verbs, any order where possible, few statuses: Completed (plain), Incomplete (tag), Cannot start yet (grey, not a link).
Completed is quiet so the unfinished stands out (https://design-system.service.gov.uk/patterns/complete-multiple-tasks/).

### GOV-032 Save, resume, time out
Save after each page. Resume by reference plus a second factor, or by sign-in. Warn at least 2 minutes before a time-out, allow extending, and
explain afterwards what was kept (https://design-system.dwp.gov.uk/patterns/manage-a-session-timeout). Show draft expiry; VA keeps drafts 60
days (https://design.va.gov/patterns/help-users-to/stay-informed-of-their-application-status). Shared computer: "Sign out and clear" button.

### GOV-033 Check answers and declaration
Grouped question and answer rows, Change links with hidden context for screen readers, skipped optional answers as "Not provided", return
straight here after a change (https://design-system.service.gov.uk/patterns/check-answers/). Declaration in plain words, once.

### GOV-034 Confirmation
Reference in large text, what happens next with dates, contacts, save a copy, useful links; people bookmark it, so keep it reachable
(https://design-system.service.gov.uk/patterns/confirmation-pages/).

### GOV-035 Status tracker
Vertical steps with dates: Received, Being checked, Action needed, Decided. Each says who has it and the normal wait. Only say "Received" when
it truly reached the record system; before that say "Submission in progress" (VA status URL above). Keep personal data out of notifications.

### GOV-036 Payment and dues
Bill split (tax head, period, rebate, penalty), total, due date, consequence stated flatly, part-payment and hardship route next to the pay
button, receipt number, "Paid, updates in 2 working days".

### GOV-037 Notices, offices, tenders, registers
Notice: date, who it affects, area, what to do. Office finder: address, hours today, lifts, documents to bring, queue or token. Tables: real
HTML, filter, sort, download as CSV; a PDF is an extra copy, never the only one.

### GOV-038 Service closed / not found / no results
Closed: when it returns, what happened to answers, another route; not "maintenance" and no red text
(https://design-system.service.gov.uk/patterns/service-unavailable-pages/). Search with no result: common tasks list and phone number.

### GOV-039 Emergency banner
Only for danger to life or large disruption: one line, time, area, what to do, link. Above everything. Removed when over. Nothing else may
borrow its colour.

## 3.6 Structure and density

- GOV-040 *Phone first:* single column, 16-19 px body, full-width controls, big radios with whole-row hit area, no carousels, works on slow
  links and without scripts for the core form.
- GOV-041 *Desktop:* the same column at about two-thirds width; do not fill the space. A right column only for help or related links.
- GOV-042 *Home page:* search, 6-10 top tasks as text links, services by life event, notices, contact. Not departments, not portraits. Boston
  regrouped nearly 50 departmental microsites by topic and life moment and piloted it for six months
  (https://www.ideo.com/case-study/bostons-new-citizen-centered-site). VA.gov put forward about 20 tasks that covered 80% of use
  (https://qz.com/1464919/new-veterans-affairs-site-va-gov-avoids-healthcare-gov-disaster) [press, search summary].
- GOV-043 *Officer and agent tools are a separate product:* dense tables, keyboard shortcuts, bulk actions, expert labels. Never reuse the
  citizen layout for them, or the reverse.

## 3.7 Look and feel

- GOV-044 Type: one highly legible sans with full script coverage; weights and size carry hierarchy. Words target: GOV.UK practice aims at
  reading age 9, even for expert readers (https://design.homeoffice.gov.uk/accessibility/written-content/readability).
- GOV-045 `[IN]` Two scripts change the layout: the UX4G system uses Noto Sans for Hindi and English and asks for line height 1.8 for Devanagari
  against 1.5 for Latin (https://www.ux4g.gov.in/foundations/typography). J: this applies equally to Marathi. Test every button and tab in the
  longer language; do not shrink text to fit.
- GOV-046 Color: one action color, one link color, a strong focus color, red for errors only. Images: real places and staff, maps, document
  samples; no stock smiles, no portraits of office holders in the task path.
- GOV-047 The Home Office posters add: muted colours, short sentences, literal button labels, no idioms; enough time and a clear account of what
  happens next for anxious users; phone never the only contact route
  (https://accessibility.blog.gov.uk/2016/09/02/dos-and-donts-on-designing-for-accessibility/).

Visual directions (check first whether a mandatory house system exists; if so it wins):

- GOV-048 **Plain service.** White, ink `#1A1A1A`, link `#00508A`, action green `#1B6B3A` with white, focus yellow `#FFD500`, error `#B00020`.
  Large black headings, thick borders on inputs, no cards or shadows. Fits: national transactions. Do not clone GOV.UK: its GDS Transport font
  is for service.gov.uk services and others are told to choose another typeface
  (https://design-system.service.gov.uk/styles/typeface/).
- GOV-049 **Neighbourhood.** Warm paper `#FAF7F0`, dark leaf `#22301F`, teal `#0F5C63`, brick `#9A3412`. Friendly humanist sans, local line
  drawings or real street photographs, map as a first-class element, service tiles with verbs. Fits: town councils, libraries, parks, transit.
- GOV-050 **Public record.** Cool grey `#F4F6F8`, ink `#17212B`, violet `#5B2A6F`, grey `#4A5662`. Text serif for headings, sans for data, wide
  tables, permanent references, printable. Fits: courts, statistics, registers, archives, tenders.
- GOV-051 **Two-script counter.** White, brown-black `#20160F`, burnt orange `#8A3A00`, sand `#FFE9C7` panels. Scripts side by side at equal
  weight, numbered steps like a counter board, big pictograms with labels, phone and office always present. Fits: municipal bodies in
  multilingual regions with many first-time users.
- GOV-052 **Alert mode.** A stripped, near text-only skin for storms and outages: time stamp, area, instruction, map image with text twin, under
  50 KB (J). Fits: civil protection; keep it ready beside any of the above.

## 3.8 Cliches to avoid

- GOV-053 Columns, flags and gavels; a hero carousel of leaders and inaugurations; scrolling news ticker; blinking "NEW"; "Welcome to the official
  website of"; mission statement on the home page; department org chart as navigation; 40 footer logos; visitor counter; accessibility overlay
  widget in place of accessible pages; scanned PDF notices; SaaS-style gradient hero with "Get started free".

## 3.9 Trust, law, ethics

- GOV-054 `[UK]` Public bodies' websites and apps must meet WCAG 2.2 AA and publish an accessibility statement that is reviewed; outsourcing does
  not move the duty; "disproportionate burden" needs a written assessment
  (https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps).
- GOV-055 `[US]` State and local government web content and apps must meet WCAG 2.1 AA. An April 2026 rule moved the dates to 26 April 2027 for
  populations of 50,000 or more and 26 April 2028 for smaller ones and special districts
  (https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm). A lawsuit over the delay was reported; recheck.
- GOV-056 `[IN]` GIGW follows WCAG 2.1 AA and covers quality, accessibility, security and lifecycle; it lists content only in English as a risk
  (https://guidelines.india.gov.in/focus-areas/). The central government's brand manual (DBIM) adds palettes, Noto Sans, emblem rules, a standard
  header and a footer with required items (summary slides:
  https://www.itu.int/en/ITU-T/academia/kaleidoscope/2024/Documents/S6.3%20Alka%20Mishra.pdf). Whether a state or city body is bound was not
  confirmed: ask the client.
- GOV-057 `[US]` USWDS principles: real user needs, earn trust, accessibility, continuity, listen
  (https://designsystem.digital.gov/design-principles/).
- GOV-058 `[UK]` Private sites that sell help with official services must not suggest they are official
  (https://www.asa.org.uk/News-resources/Hot-Topics/Copycat-websites.aspx). J: refuse to design a private service that borrows government looks.
- GOV-059 Privacy: collect only what a listed reason supports. The GOV.UK question protocol asks for each item: why, who needs to give it, how it
  is checked, how it is kept safe (form structure URL above).

Bad patterns common here, and the honest alternative:

- GOV-060 Help hidden to save money ("You may be eligible for relief" on page 14) -> relief beside the amount due.
- GOV-061 Threat-first letters and screens -> what is owed, by when, how to get help, then consequence.
- GOV-062 Forced account for a one-off report -> guest route with reference number.
- GOV-063 Phone number hidden to cut calls -> show it with hours and wait.
- GOV-064 "Resolved" set when only forwarded -> state the true status and reason.
- GOV-065 Asking again for data already held -> show it, let the person confirm or correct.

## 3.10 Sample content

- GOV-066 Bodies: **Nandgiri Municipal Corporation** (two scripts), **Varsholm Borough Council**, **Office of Household Support**.
- GOV-067 Start page: "Correct a name on a birth certificate. For births registered in Nandgiri. Costs 50 rupees. Takes about 10 minutes. You will
  need: the certificate number, a photo ID of one parent, one school or hospital record. You can also apply at any ward office, 10:00-17:00."
- GOV-068 Question labels: "What is the certificate number? It is at the top right, for example NMC/2019/04417" - "Which name is wrong? Child / Mother /
  Father" - "Write the name exactly as it should appear" - "How should we contact you? Text message / Phone call / Letter".
- GOV-069 Bill: "Property tax 2026-27, property 14-B-2208: general tax 4,180, water 1,200, waste 640, total 6,020. Pay by 30 June: 5% off general tax
  (209), so 5,811. Cannot pay in one go? Ask for instalments."
- GOV-070 Status: "NMC-BC-26-00918. Received 9 Dec. Being checked by Ward 6 office. Most take 12 working days. Nothing to do now."
- GOV-071 Errors: "Enter the certificate number" - "Date of birth must be in the past" - "We could not take your payment. Your bank has not been charged.
  Try again or pay at a ward office." - "Reason we need this: to send the corrected certificate only to a parent."

## 3.11 Acceptance checks

- GOV-072 Read any page aloud to someone outside the office: can they say what to do next in 10 seconds? No department names needed?
- GOV-073 Finish the main form on a 360 px phone, 3G speed, keyboard or screen reader only, in each language, with 200% text.
- GOV-074 Is every reason for refusal, every fee and every needed document visible before question 1 or in the checker?
- GOV-075 Close the browser half way and return: are the answers there, and does the page say so?
- GOV-076 Submit five wrong answers: does each message name the field and the fix, with entries kept, and is red used nowhere else?

---

# 4. BETTING AND GAMBLING

## 4.0 Before designing anything

- BET-001 Gate: ask which jurisdiction, which licence, which products (sports, exchange, casino, slots, lottery, bingo) and which age. If there is no
  licence or no answer, build only a play-money or information demo with no deposit path, and say so.
- BET-002 `[IN]` Online real-money games are banned: the Promotion and Regulation of Online Gaming Act, 2025 has been in force since 1 May 2026 and
  removes the skill versus chance distinction; a Supreme Court challenge was still pending on the page read
  (https://www.scobserver.in/cases/challenge-to-the-promotion-and-regulation-of-online-gaming-act-2025/). So no live-money betting design for Indian
  users. Rules on advertising such games were not verified: check before any promotion.
- BET-003 Ethical stance for the skill: this is the one domain where a "better converting" screen can harm people. Protective parts are main
  components, designed first and at full quality, never footer links. Where commercial wishes and player protection conflict, protection wins.

## 4.1 Who comes, and in what state

- BET-004 Great Britain, 2025 survey: 47% of adults gambled in the past 4 weeks; without lottery-only players 27%, and 16% did so online. Reasons at
  least sometimes: chance of big money 84%, fun 69%, make money 57%, exciting 53%. Only 42% rated their last experience positively
  (https://www.gamblingcommission.gov.uk/report/gambling-survey-for-great-britain-annual-report-2025-official-statistics/gsgb-annual-report-2025-gambling-participation-and-experience-of-gambling).
- BET-005 About 2.7% scored 8 or more on the problem gambling scale, roughly 1.3 million adults
  (https://www.gamblingcommission.gov.uk/statistics-and-research/publication/gambling-survey-for-great-britain-annual-report-2025-official-statistics,
  read as a search summary). J: on a site with 100,000 users that is thousands of people. Design for them by default, not as an edge case.
- BET-006 Situations: Saturday multiple with friends; a race in four minutes; in-play on a sofa with a second screen; late at night alone after a loss;
  a weekly lottery habit. Phone in hand for most (UNVERIFIED). Mood swings from fun to agitated within a minute.
- BET-007 Fear: bet not accepted, wrong stake, odds changed unseen, money stuck, account blocked at withdrawal, partner finding out, losing control.
- BET-008 What makes good customers leave: slow or refused withdrawals, documents demanded only after a win, unclear bonus terms, being chased by
  messages. Problem customers find it hard to leave, and leaving must be made easy.

## 4.2 Core jobs in order

- BET-009 1 Prove age and identity -> 2 Set a limit -> 3 Deposit -> 4 Find the event -> 5 Read the market -> 6 Build the slip -> 7 Check cost and place ->
  8 See it settled -> 9 See real net position -> 10 Withdraw -> 11 Pause or close.
- BET-010 **The deciding screen is the bet slip**, where money is committed. The second is **My activity**, where the person sees the truth about
  spending. Judge the site by both.

## 4.3 Axes

| ID | Axis | Score | Reason |
|---|---|---|---|
| BET-011 | Stakes | 5 | Real money lost fast; harm to health and family |
| BET-012 | Urgency | 5 | Real: start times and live odds. All added urgency is forbidden here |
| BET-013 | Information density | 5 | Dozens of markets, prices changing; lottery is 1 |
| BET-014 | Browse vs task | 4 | Find event, act; casino lobbies push to browse |
| BET-015 | Emotional vs neutral | 5 | Excitement comes with the sport; the interface must cool it |
| BET-016 | Novice vs expert | 4 | Regulars read odds fluently; newcomers do not know "each way" |
| BET-017 | Visit frequency | 5 | Weekly to many times a day |
| BET-018 | Regulation | 5 | Licence conditions reach down to single interface parts |

## 4.4 What must be visible, and when

- BET-019 *Entry, before play or prices:* age mark, licence name and number, safer gambling link. An audit of 10 large UK sites in 2022 found no age reminder on
  entry before registration, and safer gambling and support links usually only after scrolling
  (https://www.drugsandalcohol.ie/36562/1/Behavioural-Risk-Audit-of-Gambling-Operator-Platforms-findings-report-July-2022.pdf).
- BET-020 *Before first deposit:* limit setting as the default path; documents that may be asked for; withdrawal times and any minimum.
- BET-021 *On every screen when signed in:* balance, net position for the session or day, time in session, one-tap access to limits and break.
- BET-022 *On a market:* start time in the user's zone, market name in words, odds in the chosen format, whether suspended, link to rules.
- BET-023 *On the slip before placing:* selection, market, event, odds, stake per bet, **total stake**, what comes back if it wins (stake shown apart from profit),
  what is lost if not, how price changes are handled, remaining limit.
- BET-024 *After placing:* reference, time, accepted odds, "Accepted" as distinct from "Sent". No offer of another bet.
- BET-025 *Any game of chance:* how it works, chance or house edge, before the first stake.

## 4.5 Domain components, field by field

### BET-026 Event row
Kick-off or off time ("Today 19:45", "Live 63'"), competitors in words, score if live with last-update stamp, 2-3 odds buttons, "42 more markets". No pulsing. States:
scheduled, live, suspended, delayed, finished, abandoned ("Bets void, stakes returned").

### BET-027 Odds button
Two parts: selection label and price. Minimum 44 px high, tabular figures, fixed width so that numbers do not jump. Formats: decimal 2.45, fractional 29/20, American
+145, chosen once and used everywhere, and offer "about 41% implied, includes our margin" on demand.
- States: *default*; *in slip* (filled plus tick, `aria-pressed`); *price moved* (new figure, small up or down arrow with text for screen readers for about 5 s, no flashing);
  *suspended* (price hidden, "Suspended" or a lock with text, not tappable, keeps its place); *unavailable* (dash); *loading* (blank box, never an old price without a mark);
  *connection lost* ("Prices paused 14 s ago" and betting disabled).
- J: use the same neutral colour for all prices. Never highlight one as "hot".

### BET-028 Racecard row
Number and silks, horse, form figures with key, age and weight, jockey, trainer, draw, rating, price now, price history as text. Offer a simple and a full view: Racing Post did
this because newcomers found the classic card hard, building a view that turns key facts into a few scores
(https://www.racingpost.com/welcome-to-racing/news/smart-view). Non-runner: struck through, "Non-runner", deduction rule linked.

### BET-029 Exchange market
Back and lay columns with price over available amount; the common convention is blue for back, pink for lay
(https://www.sportinglife.com/free-bets/guides/betfair-exchange-education/placing-a-back-bet). Label both in words too. Show **liability** in the slip for a lay, larger than the
possible win. States: unmatched, part matched "12.00 of 20.00", cancelled, suspended.

### BET-030 Bet slip
Fields: remove (x) at normal contrast; selection, market, event and time; price with moved mark; stake box **empty** by default with the currency outside it; type of bet with plain
explanation ("Double: both must win"); lines x unit stake = total; "If it wins you get 12.25 (7.25 profit + your 5.00 stake). If not, you lose 5.00."; limit left this week; price
rule; button "Place bet, 5.00 GBP"; equal-size "Not now".
- `[GB]` Customers must be able to choose whether to accept price changes either way; an account default may not accept every change; if declined, a changed bet is offered again before
  acceptance; stake, selections, odds and total must be clear before commitment (RTS 2A-2C,
  https://www.gamblingcommission.gov.uk/manual/remote-gambling-and-software-technical-standards/rts-2-displaying-transactions).
- Options in words: "Ask me every time" (default, J) - "Accept only better odds".
- Audit contrast: estimated returns were set larger than the stake, 8 of 10 sites allowed one-click betting, 6 of 10 prompted another bet at once (audit URL above). Do the opposite: cost and
  return equal in size, a review step, calm receipt.
- States: *price changed* ("2.45 is now 2.30. You would get 11.50. Accept / Remove"); *suspended* ("This market is closed for now. Your bet was not placed."); *stake over limit* (amount left,
  link to limits, no link to raise it on the spot); *insufficient balance* (say so; do not open a deposit sheet with a preset amount); *pending live delay* ("Checking, up to 5 s");
  *rejected* (reason, no money taken); *accepted*; *expired session* (slip kept, prices refreshed, nothing sent).

### BET-031 Deposit
Free-text amount, no preset chips, no "most popular", limit left shown, card or bank only as licensed, confirm. No reward for depositing more. The audit found default quick-deposit amounts
above the minimum on at least 4 of 10 sites.

### BET-032 Deposit limit setter
Fields: amount (free text), period (day, week, month), start time, plain preview "You can put in up to 40.00 each week, starting now". Lower: works at once. Higher: "Starts Thu 14 Jan 19:20 if you
confirm then".
- `[GB]` RTS 12: prompt at registration or first deposit; setting a limit is the default and declining needs an act; free-text box; account-wide; day, 7 days and month; only gross limits may be called
  "deposit limits" and need at least equal prominence; reachable from home page and deposit page in few steps; decreases immediate; increases need at least 24 hours and a second confirmation; review prompt at least
  every 6 months (https://www.gamblingcommission.gov.uk/manual/remote-gambling-and-software-technical-standards/rts-12-financial-limits). The naming rules started 30 September 2026
  (https://www.gamblingcommission.gov.uk/news/article/implementation-extension-for-new-deposit-limit-requirements).
- Evidence: in a trial with 45,000 bet365 customers invited, replacing a drop-down that reached 100,000 GBP by a free-text box cut average limits by 46%
  (1,731 people set one)
  (https://www.gambleaware.org/media/dg5hsgpb/remoteinterventions-gambling-anchoringreportfinal.pdf). Suggested amounts act as anchors.

### BET-033 Session strip and reality check
Strip: "In session 00:42:10 - net -14.50". Check: blocks play until answered; shows time and net result; actions in this order: "Take a break", "See my activity", "Log out", "Keep playing", all same size.
- `[GB]` Casino products must show elapsed time and net position for the whole session (RTS 13C, 2E). Reality checks: customer sets frequency, must acknowledge, any default must be the
  shortest option, offer exit and link to history (https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-13-time-requirements-and-reality-checks).
  The 2022 audit found defaults set at the longest option, 4 hours.

### BET-034 Break and self-exclusion
One page, reachable in one tap, no login puzzle, no "Are you sure you want to miss out?". Choices as plain cards: *Time-out* 24 hours, 1 week, 1 month, other up to 6 weeks; *Self-exclude* from this
site; *Exclude from all licensed sites* with link; *Close account*. Then say what happens to open bets, balance and messages, when it ends, and give a helpline.
- `[GB]` Time-out of 24 hours, one week, one month or as asked up to six weeks (LCCP 3.3.4,
  https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-3-4-remote-time-out-facility). Self-exclusion must be available automatically online as well as by staff; account
  closed, funds returned, marketing stopped within two days (LCCP 3.5.3, https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-5-3-remote-sr-code). The national scheme GAMSTOP offers 6
  months, 1 year or 5 years as minimum periods that cannot be cut short (https://www.about.gamstop.co.uk/terms-of-use).

### BET-035 My activity
Top: "This month: put in 60.00, took out 22.50, net -37.50, 5 h 20 min". Then day-by-day list, by product, export. Losses in the same size and place as wins. Never a "biggest win" banner alone. Send receipts for
deposits and bets: the audit received none, while 80% of emails were offers.

### BET-036 Age and identity check
Name, address, date of birth, then electronic check, then document upload with reason and time. `[GB]` Age must be verified before deposit, before free-to-play versions and before gambling (LCCP 3.2.11,
https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-2-11-remote-sr-code); identity before gambling, and no new demands at withdrawal that could have been made earlier (17.1.1,
https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/17-1-1-customer-identity-verification). An "I am 18" checkbox is not a check. States: checking, passed, needs document, failed with human
contact, under age (stop, refund, help link).

### BET-037 Withdrawal
Same prominence as deposit. Amount, method, arrival date, no upsell. `[GB]` Once requested it cannot be reversed or offered back (RTS 14B). States: requested, sent, arrived, needs something from you.

### BET-038 Game of chance frame
`[GB]` RTS 14: at least 2.5 s per slot game and 5 s per other casino game; one press per game; no turbo, quick spin or slam stop; no multi-game play; no celebration when the return is not above
the stake (https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-14-responsible-product-design). Autoplay is banned for all online products (RTS 8A). No false near-miss displays, no
adaptive odds (RTS 7,
https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-7-generation-of-random-outcomes). Slot stakes are capped at 5 GBP, and 2 GBP for ages 18-24
(https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/online-slots-stake-limit-guidance).
- Result line in plain money: "You bet 1.00 and got 0.40 back. Down 0.60." No coins, no "WIN". A review of 51 studies tied losses dressed as wins to people overrating what they win
  (https://pmc.ncbi.nlm.nih.gov/articles/PMC5663799/); evidence on near misses is mixed (https://pubmed.ncbi.nlm.nih.gov/31522339/); both read as search summaries.
- Odds line: "Players lose 7 for every 100 bet on average, over millions of spins. You can lose more, and faster." In an experiment with 5,311 UK adults a loss-framed, prominent wording raised full understanding from 11% to
  14% and cut choosing to play from 75% to 68%, while return-to-player wording reduced understanding; some then wrongly thought 7 was the most they could lose, hence the last sentence, which is mine
  (https://www.bi.team/wp-content/uploads/2022/05/2022-05-Comprehension-of-gambling-odds-BIT-experimental-results.pdf).

### BET-039 Offers
Only opted-in; terms next to the claim in same-size text: what you must stake, by when, which bets, the most you can get. No timers. `[GB]` Since 19 January 2026 one offer may not mix product types
(https://www.gamblingcommission.gov.uk/blog/post/socially-responsible-incentives-what-operators-need-to-know) and wagering conditions are capped at 10 times the bonus
(https://www.gamblingcommission.gov.uk/news/article/gambling-promotions-to-be-safer-and-simpler). Marketing consent is asked per product and per channel since 1 May 2025
(https://cms.law/en/gbr/legal-updates/gambling-commission-publishes-update-to-new-direct-marketing-requirements) [secondary]. None on limit, break or help pages: 6 of 10 audited sites did show them there.

### BET-040 No results, empty, outage
Search: "No event called 'skarne'. Did you mean Skarnes?" Empty slip: "Tap a price to add it." Nothing on today: say so; do not fill with virtual games. Outage: prices blanked, open bets listed from last safe
copy, how settlement will work.

## 4.6 Structure and density

- BET-041 *Phone:* event list, bottom bar with Sports, Live, Slip (count), Activity, Limits. Slip as a sheet that covers less than the full screen, with the total stake always visible. One market group open at a
  time. Thumb zone holds navigation, not "Place bet" alone on the edge: separate it to stop mistaken taps.
- BET-042 *Desktop:* left tree of sports, centre markets table, right slip that sticks. Safer gambling and activity live in the top bar beside the balance, not the footer.
- BET-043 High density is right for markets and racecards; the slip, limits and activity screens drop to calm, low density. The change of pace is deliberate.
- BET-044 Lottery and charity draws are another product: one simple ticket form, large numbers, draw date, odds, cost per year ("2 lines a week at 2.00 each is 208.00 a year").

## 4.7 Look and feel

- BET-045 Type: tabular figures everywhere, clear at 13-15 px. Motion: only to show that a value changed. Sound: off. Colour: price direction never only red/green; "Place bet" must not outshine the stake or
  "Not now". Images: sport itself as reportage, real venues; no cash, no champagne, no cheering winners, nobody who looks young, no cartoons that attract children.
- BET-046 `[GB]` Advertising code: ads must be socially responsible, must not strongly appeal to under-18s (for example star footballers), and nobody who is or looks under 25 may play a
  significant part (https://www.asa.org.uk/news/keeping-gambling-advertising-responsible-and-protecting-young-people.html). Guidance also warns against undue
  urgency such as "Bet Now!" during live events (https://www.asa.org.uk/news/tougher-standards-on-gambling-advertising-announced.html).

Visual directions:

- BET-047 **Form guide.** Newsprint `#FFFCF2`, ink `#1C1C1C`, racing green `#0B5D3B`, dark red `#8A1C1C`, grey `#5C584E`. Condensed newspaper sans with a sturdy serif for race titles, tight columns, thin rules, silks as the
  only colour spots. Fits: racing, greyhounds, statistics-led betting.
- BET-048 **Trading desk.** Cool white `#F5F7FA`, navy ink `#12202E`, back `#A6D8FF`, lay `#F9C5D1`, slate `#4C5B6A`. Compact neutral sans, grid of equal cells, keyboard use, no imagery. Fits: exchanges, expert users.
- BET-049 **Night fixture.** Blue-black `#101820`, off-white `#F2F5F7`, floodlight amber `#F2B705`, mist `#A7B3BD`. Scoreboard numerals, wide rows, match photo only in the event header. Fits: evening football, basketball,
  live play. Keep limits and activity pages light and plain. Avoid neon green.
- BET-050 **Draw hall.** White, aubergine `#1F1235`, teal `#0E6E78`, pale yellow `#FFE27A`. Rounded friendly sans, big number balls as flat discs, community photographs, one task per page. Fits: lotteries, charity raffles,
  bingo clubs.
- BET-051 **Members' club.** Off-white, single deep colour, book-like serif, small stakes pools among friends, league tables, season view; slow pace, weekly deadline. Fits: pools, prediction leagues with low or no stake.

## 4.8 Cliches to avoid

- BET-052 Black plus neon green or gold; 3D coins, chips, slot reels, confetti; giant "BET 10 GET 50" hero; blinking "LIVE" everywhere; countdown to an offer; ticker of other people's wins; women as decoration; lion or crown
  logos; "Hot", "Boost", "Banker" labels on prices; safer gambling as grey 10 px footer text; gambling dressed as investing or as a skill you can master.

## 4.9 Trust, law, ethics

- BET-053 `[GB]` Information on limits, reminders, self-exclusion and help must be readily available to all customers, not only those with problems (LCCP 3.3.1,
  https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-3-1-responsible-gambling-information). In-play pages must say that broadcasts may be delayed and others may know more
  (RTS 15A, https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-15-in-play-betting).
- BET-054 `[NL]` Since October 2024 deposits of 300 EUR a month (ages 18-24) or 700 EUR (older) trigger an ability-to-pay check, and further deposits are blocked that month if
  the person cannot afford them
  (https://igamingbusiness.com/legal-compliance/regulation/nl-regulator-sets-e300-deposit-limit-for-players-aged-18-24/) [secondary].
- BET-055 `[DE]` A cross-operator limit of 1,000 EUR a month is tracked centrally; deposits stop when it is reached
  (https://sbcnews.co.uk/social-responsibility/2026/07/23/lugas-ggl-interstate-2026/) [secondary, search summary]. A 24-hour panic button is reported by an operator only: `UNVERIFIED`.
- BET-056 `[AU]` The national framework for online wagering has 10 measures, among them setting or declining a deposit limit at sign-up, easy limit tools, common warning messages, staff training and the BetStop national register
  (https://dss.gov.au/gambling/gambling-reforms; https://www.infrastructure.gov.au/media-communications/media-gambling-laws-regulation/gambling/betstop-national-self-exclusion-register, read as search
  summaries).
- BET-057 `[US]` Rules are set by each state. A 2024 comparison found 29 jurisdictions require self-limit tools and none makes limits compulsory for players
  (https://ncpgambling.org/wp-content/uploads/2024/09/NCPG_Vixio-U.S.-States-Online-Sports-Betting-Regulations.pdf, read as a search summary). Helpline text and age (often 21) vary: `UNVERIFIED` per state, look up each.

Dark patterns found in the 10-site UK audit (2022) and the honest alternative:

- BET-058 Easy to join, hard to leave (6 of 10 needed customer support to close; 7 of 10 could be reopened very easily) -> close in the account menu, same number of steps as joining, stays closed.
- BET-059 Tools take 3 more steps than a bet on average -> limits in the main bar, two steps.
- BET-060 Minimum balance to withdraw (8 of 10) -> withdraw any amount.
- BET-061 Scarcity and popularity claims, flashing icons (6 of 10) -> start time as a plain fact.
- BET-062 Default game stake above minimum (7 of 10) -> empty box or the minimum.
- BET-063 "Won 0.10" after a 0.20 stake -> "Down 0.10".
- BET-064 Auto sign-up to sister brands (5 of 10) -> separate, unticked choice.
- BET-065 Chasing messages after a loss or a break ("We miss you") -> silence, or a spending summary.
- BET-066 "Cash out now" glow -> same style as other actions, showing the price given up.

## 4.10 Sample content

- BET-067 Brands: **Ledgerfield** (sports), **Pickwell Exchange**, **Tern Lottery** (charity). Teams and horses invented.
- BET-068 Match: "Skarnes v Port Ellery, Sat 16 Jan, 17:30. Match result: Skarnes 2.45, Draw 3.30, Port Ellery 3.05." Implied 40.8 + 30.3 + 32.8 = 103.9%, so the built-in margin is about 3.8%.
- BET-069 Slip: "Skarnes to win, match result, 2.45. Stake 5.00. If it wins you get 12.25 (7.25 profit + 5.00 stake). If not, you lose 5.00. Limit left this week 35.00." After change: "2.45 is now 2.30. You would get 11.50."
- BET-070 Racecard: "15:20 Ashcombe, 1m 2f, good to soft, 6 runners: 1 Marrow Lane 3.50, 2 Tidewrack 4.00, 3 Quiet Bishop 5.50, 4 Saltmarsh Boy 7.00, 5 Old Compass 9.00, 6 Fen Lantern 13.00". Form "2-1431", key: "- marks a new
  season, 1 is a win, 0 is tenth or worse" (UK convention, `UNVERIFIED`).
- BET-071 Reality check: "You have been here 1 hour. You are down 14.50. Take a break / See my activity / Log out / Keep playing."
- BET-072 Limit: "How much can you afford to put in each week? Most people pick an amount they would not miss." - "Lowering takes effect now. Raising waits 24 hours."
- BET-073 Help line text: name of the national helpline for the jurisdiction, number, hours, "free and confidential". Use the real current one at build time; do not invent it.

## 4.11 Acceptance checks

- BET-074 Count steps from the home page: setting a limit, taking a break and withdrawing each take no more steps than placing a bet?
- BET-075 On the slip, are total stake and possible loss at least as prominent as possible return, is the stake box empty, and does nothing invite another bet after placing?
- BET-076 Force price change, suspension, lost connection and session expiry with a full slip: is any bet ever placed at a price or time the user did not accept?
- BET-077 Search the build for timers, "hurry", "last chance", "hot", "boost", confetti, win sounds, preset deposit chips, autoplay: zero hits, or each one defended in writing.
- BET-078 Play until net negative: does every screen, email and history view say so plainly, with the loss shown as large as a win would be?

---

# 5. The same part in four domains (use to test for sameness)

| Part | Flight | Retail | Government | Betting |
|---|---|---|---|---|
| Atom | Fare row | Product tile or spec row | Question | Odds button |
| Home page leads with | Search form | Range or reorder | Task links and search | Today's events with limits in view |
| List density | High, aligned times and prices | Low to very high by shop kind | Low | Very high |
| Price | Total for party with bags | Item, unit, delivery | Fee stated before start | Stake, return and loss equal |
| Main colour job | Mark time status and choice | Step back behind product | Mark action, focus, error | Mark state change, calmly |
| Images | Places, only while inspiring | The product, many | Almost none; documents, maps | Almost none; sport in headers |
| Urgency allowed | Real fare hold, real seats | Real cut-off and stock | Legal deadlines, danger | Start time only |
| Confirm step | Names, dates, total | Address, total | Check answers | Stake and possible loss |
| Success page says | Reference, next deadline | Arrival date | What happens next, by when | Accepted price, then stop |
| Worst failure | Wrong name or hidden fee | Wrong size, late parcel | Wrongly refused or misled | Harm from losing control |
| Tone | Exact, reassuring | Fits the goods | Plain, warm, never selling | Flat, adult, no hype |

- FLY/SHOP/GOV/BET check (no ID, J): put greyscale screenshots of the four side by side with logos hidden. A stranger should name each domain from structure alone.

# 6. Source log

- Read directly on the regulator's or publisher's page or in the extracted PDF: CMA209, CMA urgency letter, US DOT proposal of 1 July 2026, EU 2026/2202 (final Council text; EUR-Lex for the application date), EU court
  C-330/23 press release, BIT audit 2022, BIT odds study 2022, Gambling Commission RTS 2, 3, 7, 12, 13, 14, 15 and LCCP 3.2.11, 3.3.1, 3.3.4, 3.5.3, 17.1.1, GOV.UK Design System patterns, USWDS, WCAG 2.2.1, Baymard free
  articles, NN/g articles.
- Pages were read through a summarising fetch tool unless a PDF was extracted, so check exact wording before quoting law.
- "Search summary": page not opened, known from search results only. `[secondary]`: law firm or press, not the regulator. Confirm both at the source first.
- Also from search results only, not tagged inline: sportinglife.com (BET-029), wilmerhale.com (SHOP-048), reedsmith.com (below), the 16 CFR 465 start date (SHOP-047).
- Baymard: only free pages. Flight-specific guidelines and most benchmark detail are paywalled and are not represented here.
- Not reached: transportation.gov (403), federalregister.gov and ecfr.gov (block automated access; used govinfo.gov and Cornell LII), help.racingpost.com (403), one racingpost.com article (server error), ico.org.uk and drcf.org.uk
  (403), bailii.org (403), dss.gov.au and infrastructure.gov.au (403), sbcnews.co.uk (403), pmc.ncbi.nlm.nih.gov (browser check), link.springer.com (redirect wall), India DBIM manual
  PDF (too large; used a slide summary), india.gov.in DBIM page (error), GOV.UK writing guidance (moved; index only), NN/g has no airline-specific free article found.
- Open legal points to recheck: US DOT fare-prominence rule outcome; India Supreme Court on the gaming act; UK CMA family-seating case; UK subscription rules (expected spring 2027,
  https://www.reedsmith.com/articles/dmcc-subscription-rules-delayed-to-spring-2027-key-takeaways-from-the-consultation-response/); US ADA Title II litigation.

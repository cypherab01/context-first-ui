# Flight and travel booking

**Users, situation, fear.** Four people share one site: the price hunter (flexible dates, many searches), the fixed-date traveller (wedding, funeral, school holiday), the business traveller (time over price, knows the codes), the passenger on the day (one hand, weak signal, needs gate or pass). Often someone books for others. Hopeful at "where", tense at "which", anxious at "pay". Fears: wrong date, misspelt name, hidden bag fee, a price that jumps, a missed connection.

**Deciding screen.** The results list. Price, times, stops and bags are weighed there. Most effort goes into one result row and its filters.

**Axes.** Stakes 4, Urgency 3 (5 on travel day), Density 4, Task 4, Neutral 3, Expert 2, Frequency 2, Regulation 4.

**Must show, and when.**
- Before the search: the form itself, not a landscape.
- On every row without a tap: total price including taxes and unavoidable fees, and for how many people; departure and arrival with `+1`; duration; stops with airport and layover in words; operating airline when different; which bags are included.
- Bags once at search, then **every** price restated to include them. The strongest single thing a booking site can do.
- At fare choice: change fee, refund as money or voucher, bag size and weight, seat, in words, per fare.
- From fare to payment: a trip summary with a running total; every added line visible.
- Before pay: names as on the ID, weekday and month spelled out, terminals, total, currency, what happens if plans change.
- After pay: reference in large selectable text, next deadline, calendar file, how to cancel.

**Components.**
- *Search*: trip type, from and to (city, airport, code, misspelling), swap, dates (typed or picked), people, cabin, bags. Stays editable on the results page as one line: "KTM-DOH, Sun 14 Mar 2027, 1 adult, Edit".
- *Result row*, reading order: times and airports, duration with stops, airline and number, bags with words, price block right-aligned with "Choose" (not "Book" until it books). Say "with all taxes", the bags and, for night departures, when to be at the airport in every row, not once at the top; people read rows, not notes. A "lowest price" mark carries its catch in the same breath ("Lowest price, overnight wait"), and the lowest direct flight gets a mark too. Warnings: overnight wait, airport change, self-transfer, visa needed for transit.
- *Filters*: every price on a date strip says what it is for (lowest of all, or lowest direct), the same for each date. Stops, bags, price, departure window, airline, duration; counts per value; chips; "Show 23 flights". Say what "Best" means.
- *Fare families*: three or four columns, equal visual weight, only differences highlighted, two at a time on phones.
- *Passenger form*: "Given names, exactly as in passport"; one-word names, long names; show how it will print; assistance free and optional; easy typo correction.
- *Seats*: plan plus a list version; "Seat me for free" as visible as the paid choice.
- *Extras*: one page, nothing selected.
- *Trip card*: next action first, works offline.

**Awkward states.** Partial results still arriving (do not reorder under the finger: "12 new results, show"), price changed (old, new, nothing charged yet), sold out while looking, an airline that did not answer, no flights (name the constraint, offer nearby dates and airports with counts), session expired (keep search and names, re-price), date passed, two flights with near-identical times.

**Structure.** Phone: summary bar, date strip, rows as compact as the reader allows (two or three in view for first-time flyers, four or five for people who compare often), times and price largest, filter and sort in a labelled bar at the bottom (a deliberate departure from the usual top position, since the date strip needs it), price always on the same edge, details open in place. Desktop: filter column, list, optional trip summary. No photo cards in results; they halve what can be compared. Only the inspiration page may be loose and visual.

**Directions.**
- A. Gate board: full-width rows, strong figures, one signal color for the thing to act on. For travel day, trackers.
- B. Printed timetable: columns, hairlines, small neutral type, time as the grid. For comparison and rail plus air.
- C. Tile kit: flat tiles each holding a word, price or pictogram, humor in the copy; results still collapse to plain rows. For low-cost leisure.
- D. Counter clerk: one plain question or answer at a time, large type, local languages, a phone number that a person answers. For first-time flyers and people booking for a relative.
- E. Map first: prices sit on places, the list is a side sheet. For regional networks and "where can I go".

**Feeling.** For many people this ticket is a big day: a first job abroad, a wedding, going home. The page may be warm and proud of where its people come from, in the header, the date strip and the wording; the rows stay sober.

**Avoid.** Plane-window hero with a floating white search card; sky-blue gradient; dotted arc with a tiny plane; "Your journey begins here"; "Why book with us" icon cards; boarding-pass shape for everything; a chatbot before the search.

**Duties and dark patterns** (gathered December 2026; check again)
- EU and UK: final price with all unavoidable charges at all times; extras opt-in only. https://www.legislation.gov.uk/eur/2008/1008/article/23
- EU from 23 Oct 2027: fares including one cabin bag shown by default, personal item free, one free name correction. https://eur-lex.europa.eu/eli/reg/2026/2202/oj
- US: advertised fare must be the entire amount; opt-out extras banned. https://www.law.cornell.edu/cfr/text/14/399.84 24-hour hold or free cancellation when booking a week ahead. https://www.law.cornell.edu/cfr/text/14/259.5
- India: action taken over pre-ticked extras and guilt-worded refusals (secondary source).
- Other countries, including Nepal and the Gulf states: not researched here; look them up.
- Seats "left at this fare" only from inventory. No viewer counts. No "not recommended" dialog against the cheapest fare. Timers only for a real hold, with a warning and an extension.
- Migrant workers and first-time flyers are often overcharged by agents: show the airline's price, the agency fee as its own line, licence number, and a printable itinerary.

**Checks.**
1. From any row, without a tap: total for the party, bags, stops, arrival day.
2. Cheapest fare, all extras refused: the pay page shows exactly the amount from the row.
3. Changing one date keeps route, people, bags and filters.
4. Price change, sold-out and expired session each say what happened, what it costs now, and keep typed names.
5. Every urgency or "recommended" text traces to live data or a stated reason.

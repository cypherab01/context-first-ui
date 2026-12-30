# Design: Mudlark & Daughter, breakfast bowl page

This file holds the design decisions for this project. Read it before changing any interface. Change it when a decision changes, with a reason.

## Who and what
- Person: someone who has seen or held one of the bowls (a friend's kitchen, a market) and is on their phone, half decided, wanting one to four.
- Main job and deciding screen: choose a glaze, know the size and the full cost, order. This page is the deciding screen.
- Fears, and what answers them: too small or too big (measured drawing, line-up with a mug and an egg); colour not as shown (stated plainly, with an offer to send a phone picture); arrives broken (replace or refund, under the button); the wanted glaze is gone (said on the glaze itself, with a way to be told).
- Posture: browse and buy. The basket is a brief visit.
- Axes that matter: neutral 2 (wanted for how it looks), stakes 2, density 2, first visit.
- Assumed, not confirmed: UK studio and UK buyers. Everything with red dots on the page.

## Direction
- Idea in one sentence: the bowl is recorded the way potters and archaeologists draw pots, cut in half on the left and whole on the right, standing on the line where the page changes colour.
- Where it comes from in the subject: mudlarks collect pottery from river mud, and finds are published as half-section drawings. The same drawing answers what a buyer without a photograph needs: size, depth, wall, foot. The glazes are shown as test tiles, which is how potters keep them. The ground colour is London clay, blue-grey when freshly dug.
- It is: measured, plain, sturdy. It is not: rustic, precious, antique.
- The one memorable thing: the big half-section bowl with the name and the price standing on the same line. Everything else stays quiet.
- Rejected, and why:
  - Photo gallery left, buy column right, on cream with a serif: the usual answer, and its main element would have been an empty grey box.
  - Kiln log (page ordered by firing: in stock, in the kiln, next): truest to small batches, but it needs dates and batch sizes we do not have, and it puts the studio's story before the buyer's choice.
  - Order slip (a count beside each glaze, no basket): quickest for a mixed set, but breaks the "add to basket" people expect once the shop has a second product.
- Departures from convention, with reason: no arrival date on the page, because post days are unknown and a computed date would be a false promise. The first glaze is preselected so the bowl is never shown bare; the chosen glaze is named under the drawing, on the tile and in the basket.

## Tokens
Source of truth: `styles.css`, `:root`
- Type: Annapurna SIL (SIL Open Font License, files and licence in `fonts/`), regular and bold only. Low contrast and blunt ends, sturdy at 14px and at 60px. Considered and dropped: Mukta (clear, but reads as an app), Century Schoolbook (school book). Latin and Devanagari covered. Sizes 14, 16, 20, 28 and the name at 36, 52 or 60.
- Color: ground `--clay`, page `--clay-pale`, three ink levels, no brand accent. Strong colour comes only from the glazes. `--pencil` red is for unconfirmed facts and errors, nothing else.
- Space: 4 8 12 16 24 32 48 64 96. Inside a group 8 to 16, between groups 24 to 32, between sections 64.
- Shape: 3px corners, no shadows (the inner ring on the chosen glaze is drawn with box-shadow). Rules 1px, table lines 2px.
- Width: page 1200, text 544, basket 448.
- Motion: glaze colour changes over 320ms, buttons over 160ms. Nothing else moves; none with reduced motion.
- Theme: light only. Colours must be judged in daylight terms.

## Layout
- Phone: name and price, drawing, glazes, how many, button, terms, then facts. A buy bar appears once the button has scrolled away.
- Wide: the drawing's centre line runs on down the page. Left of it is what the bowl is, right of it is choosing and buying; further down, question left and answer right.
- From 1088px the name, bowl and price stand on one line. Below that, name and price sit above the bowl.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Half-section drawing | size, depth, wall, glaze | one per product; 1 unit = 1 mm | three glazes |
| Test tile | show and choose a glaze | glazes only, not other options | rest, hover, focus, chosen, sold out |
| Stepper | how many | small counts; typing allowed | rest, focus, wrong value, more than 6 |
| Buy bar | keep price and action in reach | phones only | in stock, sold out |
| Basket panel | check, change, send | | empty, filled, removed with undo, sold out since, sent |
| Line-up | size by comparison | everything at one scale | |
| Photo slot | reserve a photograph | hidden from customers while empty | empty (draft), filled |

## Words
- Voice: two people talking plainly. "We", short sentences, no praise of our own work.
- Names we use: bowl, glaze, firing, basket. Not: piece, colourway, drop, cart.
- Formats: £38, £5.50, "15.5 cm", "400 ml".

## Images and icons
- No icons. No stock pictures. Drawings only for size and glaze; they do not pretend to be photographs.
- When photographs exist: put an `<img>` in a slot in "Photographs". The section and picture appear for customers and the "haven't photographed" line goes by itself. Then move that section above the line-up. Keep the drawing for size.
- Still needed from the owner: the four pictures described in the slots.

## Rules of this domain
- Must be visible before anything is added: price, delivery cost, posting time, stock of each glaze, returns.
- Legal points, from general knowledge and not checked against the current text: UK 14-day right to cancel for distance sales; seller carries the risk until delivery; name and postal address must be shown.
- Never: countdowns, "only 2 left" unless counted, stock pictures of other people's bowls.

## Acceptance checks
1. Delivery cost, posting time and returns are readable without adding to the basket.
2. The sold-out glaze is visible and explained before it is pressed, and still leads somewhere.
3. The amount on the order button equals the basket total.
4. With another shop's product in place of the bowl, the page stops making sense.

## Open
- Glaze names, colours and descriptions, all measurements, weight, clay, care, delivery, posting time, return postage, email and postal address are guesses. Capacity (700 ml), the 400 ml line, weight and stack height were calculated from the drawn profile, so they change when the real measurements arrive, and the paths need redrawing.
- Orders leave by email. Paste a checkout link into `CHECKOUT_URL` in `script.js` to replace that; the link does not yet pass on which glazes were chosen.
- Stock is changed by hand in `index.html` after each firing.
- Not tested: a real phone, a screen reader, Safari, Firefox.

## Changes
- 2026-12-23: first version.

# Design: Mudlark & Daughter, breakfast bowl

Read this before changing the page. Change it when a decision changes, with a reason.

## Who and what
- Person: someone who has seen the studio's work once (a market, a friend's kitchen, a post), is on a phone in the evening, and is choosing one bowl for their own breakfasts or as a present. Not a collector.
- Main job and deciding screen: pick a glaze and ask for it. All of it happens in the first section.
- Fears, and what answers them: it looks different in life (drawings labelled as drawings, a photo of the actual bowl before paying); it is the wrong size (measured drawing beside a tin of beans); it arrives broken; delivery is a surprise (£42.95 delivered, stated beside the button).
- Posture: browse and buy, one product.
- Axes that matter: emotion 4 (people buy what they can imagine using), stakes 2, frequency 1.
- Assumed, not confirmed: UK studio (pounds); no shop system, so orders go by email; glaze names; measurements; delivery £4.95; dishwasher and microwave; the email address; that the studio will photograph the actual bowl before payment.

## Direction
- Idea in one sentence: the picker is the kiln shelf. The three bowls stand on it, and the sold-out one is only an outline, because it has not been fired yet.
- Where it comes from: shelves stacked in a small kiln; the half-cut, half-outside pot drawings archaeologists make, which is how pots from river mud are recorded. That fits a studio called Mudlark.
- It is: warm, generous, plain-spoken. It is not: precious, minimal, rustic.
- The one memorable thing: large stippled bowls, coloured in when they can be bought.
- Rejected: (1) one bowl on the left, buy box on the right, cream paper and a thin serif: any pottery could have it. (2) One bowl from straight above filling the screen: beautiful, but hides the comparison between glazes; kept as the third section. (3) The whole page as an archaeological record sheet: exact and cold; kept as the size drawing.
- Departures from convention: the glaze picker comes before the text and is the main picture.

## Tokens
Source of truth: `tokens.css`
- Type: URW Bookman, Demi for headings, prices, names and buttons, Light for everything else. Chosen because it is round, sturdy and warm, like a 1970s cookery or pottery handbook. Considered and dropped: C059 (schoolbook, too official), Ubuntu Sans (says software). Latin script only. Sizes 15, 17, 20, 22, h2 30 to 48, title 48 to 112. Button words get 3px more above than below, because this face sits high.
- Colour: ground butter `#f4db85`, tried against jug blue, firebrick pink and marmalade on the real first screen; butter was the one that said morning and let all three glazes stand out. Milk `#fdfaf0` for reading, jug blue `#b9d2d6` for the table seen from above, treacle `#2b1710` for ink, buttons and footer. Ink on butter is about 12:1. The glazes bring the colour, so controls stay ink.
- Space: 4 8 12 16 24 32 48 64 96. Margin 20 to 80.
- Shape: 6px corners on things that can be pressed. No shadows except those drawn in the pictures.
- Motion: one moment. The sold-out bowl colours in when chosen (420 ms), off when reduced motion is asked for.
- Theme: light only. It is a breakfast page.

## Layout
- Phone: three shelves stacked, bowl left, name and stock right. A bar with glaze, price and button stays at the bottom while the main button is out of view.
- Wide (from 768): one long shelf across the window, names on the shelf's front edge, first and last bowl on the text margins. Order details below in two columns, three from 1024.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| Shelf | choose a glaze | 2 to 4 glazes of one pot | in stock, sold out, chosen, hover, keyboard focus |
| Order block | price, promise, action | once per page | in stock, sold out, message opened, copied, copy refused |
| Order bar | same action within reach | phones only | in stock, sold out, hidden |
| Measured drawing | size and wall thickness | every pot; same scale, same tin | follows the chosen glaze |

## Words
- Voice: two people talking plainly. "We", not "the studio". No adjectives a buyer could not check.
- Glaze, firing, kiln are fine. Not "colourway", "drop", "restock".
- Money £38 in display, £42.95 in sums.

## Images
- Drawings now: flat glaze colours under brown ink dots. All views come from one bowl profile, so they agree with each other and with the measurements. If the real bowl has another shape, they need drawing again.
- Needed from the studio, window light from the left, plain pale surface:
  1. each glaze from slightly above the rim (replaces `img/shelf-*.webp`, cut out)
  2. each glaze from straight above, empty (replaces `img/top-*.webp`)
  3. one held in two hands, or with breakfast in it (new)
- Keep the measured drawing after the photographs arrive.

## Rules of this domain
- Delivery price, returns and stock are visible before anything is pressed.
- Checked from general knowledge of UK consumer law, not verified with a source: 14 days to cancel a distance sale, refund including standard delivery; goods broken in the post are the seller's to put right.
- Never: a made-up firing date, "only 2 left" without a real count, reviews nobody wrote.

## Acceptance checks
1. A buyer can say what the bowl costs to their door without pressing anything.
2. The sold-out glaze is clear from the picture alone, and can still be asked for.
3. Someone with no email app can still order.

## Open
- Every `CHECK` comment in `index.html` and `page.js`. When they are settled, delete the "Draft page" line.
- Firing date: put it beside "Sold out until the next firing" as soon as there is one.
- Payment link or shop system: change the two order links in `page.js`.
- URW Bookman is under the AGPL (`fonts/COPYRIGHT.txt`). Serving it is allowed with that file kept beside it; swap it if you would rather have a commercial or OFL face.

- Known limit: on a 320px screen with text alone doubled, the glaze names run past the right edge. Page zoom, and doubled text from 375 up, are fine.
- Not tested: a real phone, a screen reader, Safari, Firefox, and a successful clipboard copy (only the refused case was seen).

## Changes
- 23 December 2026: first version.

# Shop and ecommerce

**First decide the kind of shop.** Structure follows from it.

| Kind | Buyer's question | Deciding page | Structure |
|---|---|---|---|
| Fashion, home, beauty, craft | Will it suit, will it fit? | Product page | large images, few facts first, size help |
| Grocery, pharmacy, refill | Same as last time, quickly | Basket and reorder list | dense rows, steppers in the list |
| Parts, tools | Is it the exact right one? | Filtered table | spec table, model lookup, tiny images |
| Electronics, appliances | Which of these three? | Comparison | specs, compare, delivery and removal |
| Gift | Will it arrive by Friday? | Product page | date, message, guest checkout |
| Marketplace, second-hand | Can I trust the seller? | Listing | seller facts, photos of faults |
| Drop, collectible, art | Is it real, can I still get it? | Item page | edition facts, provenance, fair queue |

**Users, situation, fear.** Someone who knows what they want, someone browsing, someone comparing, a bargain hunter, a one-time gift buyer: name the top two and design for them. Fears: wrong size, looks different in life, hidden delivery cost, late arrival, difficult returns, card theft. Main reasons for leaving at checkout: extra costs, slow delivery, distrust, forced account, length.

**Axes.** Stakes 2, Urgency 2, Density 3 (1 for luxury, 5 for parts and grocery), Task 3 (fashion 2, refill 5), Neutral 2 (parts 5), Expert 3, Frequency 3, Regulation 3.

**Must show, and when.**
- List: image in a fixed ratio, name as "what it is, key difference", price (unit price where packs differ), variants, honest stock gaps.
- Product page, first screen: name, price with tax status, variants with stock, delivery cost, arrival **date**, returns in one line, buy button.
- Basket: variant and picture, line price, delivery, total. No surprise later.
- Checkout: guest first, amount on the pay button, summary reachable.

**Components.**
- *Tile*: whole tile one link; at most one badge and only a true one. Sold out stays, with "Tell me when back".
- *Variant picker*: visible buttons, not a dropdown; swatch plus name; unavailable ones struck through, explained in words, still selectable for a notice. Never change a chosen size silently. Buying without a choice moves to the picker and says so.
- *Gallery*: whole, in scale (hand, room, person), detail, back. Real thumbnails on phones.
- *Price*: old price only with its basis ("lowest in the last 30 days").
- *Delivery line*: "Get it Tue 12 to Wed 13 Jan, £4.95. Return within 30 days, free." If posting days are not known, state only what is ("UK delivery £4.95") and ask the owner; do not make up a date.
- *No shop system yet*: order by email or payment link, said plainly at the button; no pretend basket.
- *Basket*: minus and plus with a typed field, remove with undo.
- *Checkout*: seven or eight typed fields; one name field; billing same as delivery.
- *Reviews*: spread, filter, fit scale, how they were collected. None yet: say nothing, or say "No reviews yet".
- *Grocery*: usual items, slot picker before filling the basket, substitution choice per item. *Parts*: find by model number with a picture of where it is printed.

**Awkward states.** One item in the shop; 4,000; no photo yet; last one; back-order with a date; price changed since added; item gone from the basket; discount code refused; card declined (nothing charged, everything kept); partial shipment; address outside delivery area.

**Structure.** Phone: two columns for looks, rows for facts; buy bar appears when the main button scrolls away and repeats price and variant. Desktop: gallery a little over half, buy column that sticks; parts as a full-width table. Home shows the real range quickly.

**Directions.**
- A. Working catalogue: compact, ruled, square images, no marketing. Parts, trade, stationery.
- B. Lookbook: uneven grid, full-height pictures, small captions with material and maker, color only from photographs. Prices and filters stay plain to see.
- C. Market stall: chunky type, price tickets as the main device, dense rows. Grocery, bakery, garden.
- D. Loud drop: oversized type, hard edges, one product per screen; checkout goes calm.
- E. Field guide: plates, leader lines, numbered specimens, facts first. Seeds, tea, tools, books.
- F. Workshop: process, batch, maker and material lead; what is finished, in progress, sold and coming. Small makers.

**Feeling.** People buy what they can imagine having. The thing itself, whole and beautiful, is the largest element, and color and type take its temperature. Facts support the wish; they do not replace it.

**Avoid.** Hero slider with "Shop now"; truck, padlock and headset icons in a row; newsletter pop-up before anything is seen; beige serif "premium" for every brand; all ratings 4.9; "Trending" without basis.

**Duties and dark patterns** (gathered December 2026; check again)
- UK: total price including mandatory charges; urgency claims, resetting timers and fake stock are enforced with fines. https://assets.publishing.service.gov.uk/media/691b10065a253e2c40d705d9/Price_transparency_-_CMA209_.pdf
- EU: discount measured from the lowest price of the previous 30 days; online withdrawal function through the withdrawal period (secondary); accessibility law applies to shops above micro size, https://eur-lex.europa.eu/eli/dir/2019/882/oj ; build to AA anyway. Discount rule: https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152en.pdf
- UK and US: fake or bought reviews are banned. https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf
- India: 13 listed dark patterns, including items added to the basket.
- "Only 1 left" becomes "1 in stock, more expected 20 Jan". Subscription is never the default. Account is offered after the order.

**Checks.**
1. Delivery cost, arrival date and returns rule are readable on the product page without adding to the basket.
2. Every unavailable variant is visible and explained before anything is opened.
3. Guest purchase by keyboard: eight or fewer typed fields, pay button equals basket total.
4. Swap the products for another kind of shop. If the layout still feels right, it is generic.
5. Every "ends" and every old price has a real basis.

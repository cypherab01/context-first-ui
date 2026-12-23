# Looking and fixing

Code cannot show whether a design works. Render it, look, name the fault, fix, look again. At least two rounds; the first round always finds something, so if it finds nothing you did not look.

## Round structure

1. `node <skill>/scripts/inspect-page.mjs <page> --out <folder>` for each main page. Fix every error. Judge every warning.
2. **Open the screenshots and look at them**, phone first. Then the passes below.
3. Write the three worst faults as: what is wrong, for whom, which rule. Fix those. Not the easiest three, the worst three.
4. Render again and compare with the previous round. Did a fix break something else?
5. `node <skill>/scripts/check-tokens.mjs <source>` and settle what it lists.

Without the scripts: use any browser tool available at 375, 768 and 1440 wide. Without any browser: say in the report that nothing was seen rendered, and which checks are therefore open.

## Passes

Do them one at a time. A single general look finds only what is loud.

**As the person** (from the brief, in their situation)
- First screen, five seconds: what is it, what can I do, what do I look at first?
- Walk the main path. At each step: what do I need to know to go on, and is it here? What would I fear?
- Open a deep page directly: whose site, where am I, what next?
- What would I ask support about?

**As a designer**
- Blur test: one leader, then an order. Anything shouting without reason? Count the things the eye stops at: more than about five in one view, merge into groups before changing any style (dense tools count groups, not controls).
- First screen on the phone: how far down does the thing people came for start?
- Spacing: inside tighter than between, everywhere. Any gap that lies?
- Edges: draw the left edges. Any strays?
- Type: count sizes and weights. Any two that nearly match?
- Color: what does the accent point at? Is it still special?
- Boxes: which border, card or shadow can go?
- Rhythm down the page: any three sections in a row with the same shape?

**As someone deciding whether to stay**
- What do I feel in the first two seconds? Is it what the brief wanted?
- Would I want this thing, trust this service, enjoy coming back? What on the page does that?
- Put it next to the best page in the field. Which one looks alive?

**As a skeptic**
- Swap test, neighbor test, and the list of tells in `direction.md`.
- What is on the page because pages usually have it? Remove it.
- Which words would fit any company? Rewrite with a fact or delete.
- Anything invented?

**As someone it was not made for**
- Keyboard only, 200% text, 320px, high contrast, one hand, sunlight, slow network, another script, a long name.

**As the domain** (acceptance checks from the domain file or your own three)

**The awkward states** (`interaction.md` section 7): show at least the ones likely in the first week of use.

## Ranking faults

| | Everyone hits it | Some paths | Rare |
|---|---|---|---|
| Cannot finish the task, or harm | fix now | fix now | fix now |
| Finishes with trouble | fix now | fix | note |
| Looks wrong, no effect on the task | fix | note | note |

A look that is off on the first screen counts as "everyone".

## Reviewing somebody else's interface

Same passes, on their rendered pages. Report ranked by the table, each with the place, the effect on the person, the rule, and the smallest fix. Prefer in this order: remove, change words, change order, change prominence, restyle, rebuild. Keep what works and say what it is. Do not restyle to your own taste. An expert look is not a user test; say so.

## Improving an existing product

- Take the "before" first: screenshots, steps and fields on the main path, script results.
- People have learned the present layout. Fix faults in place; move things only for a clear gain.
- Fix at the level that owns the fault: a broken card is fixed in the card, not on one page.
- Collect the variants in use (buttons, greys, sizes, radii). Merge near-duplicates into tokens as you touch them; do not refactor everything unasked.

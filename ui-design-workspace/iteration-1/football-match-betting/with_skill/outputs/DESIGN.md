# Design: Touchline match page

This file holds the design decisions for this project. Read it before changing any interface. Change it when a decision changes, with a reason.

## Who and what
- Person: someone who bets a few pounds on football most weekends, on the sofa with the match on TV, phone in one hand. Knows the game well and odds fairly well. Half watching.
- Main job and deciding screen: take a price they have just seen, or decide not to. The bet slip.
- Fears, and what answers them: "the price changed and I did not see it" (it asks, with old and new return); "did it go on?" ("Not placed yet", then "Bet accepted" with a reference); "how much am I down?" (time and result always on screen).
- Posture: brief visit repeated for 90 minutes. Markets are dense; slip, limits and breaks are roomy.
- Axes that matter: stakes 5, urgency 5 (real), density 4, regulation 5, emotion kept out of the interface.
- Assumed, not confirmed: Great Britain; customer signed in; single bets only on one match; fractions first, decimals one tap away; default limits, balance and seeded bets are samples; the feed sends score, clock, events and prices together.

## Direction
- Idea in one sentence: the score is the column header. Leeds on the left, neither side in the middle, Everton on the right, from the score down to the last market.
- Where it comes from in the subject: a match has exactly three outcomes, so its prices do too. The touchline is the line between the match and us; here it is also the clock. Played is solid chalk, still to come is dashed, like the technical area marking.
- It is: plain, quick, level. It is not: a casino, a trading screen, a newspaper.
- The one memorable thing: the three columns under the giant score, and the chalk line that fills as the match runs.
- Rejected, and why:
  - Dark live board with tabs, accordions and color flashes. The first idea, and every competitor's. Keeps people watching flicker, hides markets behind tabs.
  - Pools coupon: one ruled sheet of every price in table rows. True to British football betting, dense, calm. Loses the state of the match, which decides every price here.
- What it gives up: markets without two sides (players, corners by range) will need another layout. A wide screen shows fewer markets than a packed grid.
- Departures from convention, with reason: no green, red or navy as house color, because those belong to the trade; no blue, yellow or white, because those are the two clubs'. Price moves have no good or bad color, because a longer price is good for one person and bad for the next.

## Tokens
Source of truth: `tokens.css`
- Type: Mukta 400 and 700, self-hosted, Latin subset, tabular figures by default (34 KB each, `fonts/OFL.txt`). Considered the system font (different design on every phone) and Ubuntu Sans Condensed (too tied to another brand, licence complicates subsetting). Sizes 12, 14, 16, 20, 22 (prices), 24, and the score.
- Color: aubergine `--night` for the match side, pale `--ground` for our side, `--ink` text. `--bib` orange means "yours" and nothing else: bibs exist so nobody on the touchline is mistaken for either team. `--wrong` red only for input errors.
- Space: 2 4 8 12 16 24 32 48 64. Inside a price cell 2, between cells 2, between markets 24.
- Shape: radius 3px. Solid edge or fill means open; dashed means not open yet, paused or missing.
- Width: page 84rem, slip 21rem, match facts 16rem.
- Motion: only the sheet (220 ms) and the sticky score. Prices never flash or slide. A moved price shows an arrow and the old price for 7 seconds.
- Theme: light. Dark is not built; the tokens are ready for it.

## Layout
- Phone: score, prices, match so far, foot. Fixed bar with limits, my bets, slip. Slip and bets are sheets of at most 85% height. Below 900px.
- Wide: match so far, prices, slip beside each other. Slip sticks and its buttons are always in view. From 900px two columns, from 1200px three.
- Grid: every price row is `.cols`, the same three equal columns as the score and the sticky bar. Left edge of text is cell edge plus 12px, everywhere.

## Components
| Name | Job | When to use, when not | States built |
|---|---|---|---|
| `.odd` | one price | always name plus price | open, hover, pressed, focus, picked, moved, paused, closed |
| `.fixed` | middle cell when there is nothing to back | the goal line, "stake back" | one |
| `.pick` | one bet on the slip | never prefill the stake | no stake, stake, error, price changed, paused, market closed, checking |
| `.out` | what you get, what you lose | both the same size, always together | one |
| `.panel` | slip, my bets | sheet on phones | empty, cleared with undo, filled, accepted, signed out |
| limit form | loss and deposit limits | same component for both | now, lower, higher, set, error |
| time check | break in play at the customer's interval | four equal buttons | one |

## Words
- Voice: short, level, exact. Says what happened and what did not ("Not placed, no money taken").
- Names we use: pick, price, stake, slip, limits and breaks, time check, paused, closed. Not: selection, odds, wager, suspended, hot, boost, banker, cash in.
- Formats: £5.00 always two decimals; 63' for match minutes; −£5.00 with a real minus; scores Leeds first.

## Images and icons
- None. No crests or player photos: they need rights. Three tiny glyphs (tick, up, down).

## Rules of this domain
- Must be visible: 18+, licence and "Safer gambling" at the top; time in session, settled result and the way to limits at all times; delay notice above the first price.
- A stake typed locks the price. Any change after that must be accepted, unless the person chose "take a higher price". There is no "accept any price" option.
- Legal points (Great Britain, checked 23 December 2026 on gamblingcommission.gov.uk): RTS 2 price changes and what the slip shows; RTS 12 limits lower at once, higher after 24 hours and a second yes; RTS 15 delay notice. Not checked: RTS 13, time-out and self-exclusion conditions, wording of the licence statement. Have compliance confirm all of it.
- Never: countdowns, preset stakes or deposits, "hot" or "boost", win animations, other people's bets, a way to raise a limit from the slip, an invitation to bet after a bet.

## Acceptance checks
1. Limits are one tap from anywhere on the page, a break two more. Passed. (Withdrawing is on another page, not built.)
2. Stake box starts empty; loss is as large as return; nothing invites another bet afterwards. Passed.
3. Price move, pause and lost connection during checking place nothing and take no money; three fast taps place one bet. Tested in Chrome. Signed out with a full slip keeps the slip. Passed.

## Open
- Licence number, company name and address.
- Site navigation and the way back to the live list: those pages do not exist yet, so there is no link to them.
- "Log in" in the prototype signs straight back in. No real authentication.
- Deposit limits are weekly only here; the rules also ask for 24 hours and one month.
- Not tested with a screen reader or on a real phone keyboard. At 320px wide with text at 200% the page scrolls sideways by 18px; at 375px it does not.

## Changes
- 2026-12-23: first version.

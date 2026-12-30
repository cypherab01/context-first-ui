# Design: Touchline, live match page

Read this before changing the interface. Change it when a decision changes, with a reason.

## Who and what
- Person: someone watching Leeds v Everton on a sofa or in a pub, phone in one hand. Knows football and fractions, wants one small single, has a few seconds of attention at a time.
- Main job and deciding screen: put a stake on one selection at a price they have seen, in the bet slip.
- Fears, and what answers them:
  - "The price changed and I did not see it": the slip stops, shows both prices and both returns, and asks.
  - "Did it go on?": "Sent to be checked. Not accepted yet." is never confused with "Bet accepted", which has a reference and a time.
  - "What do I need now?": every selection says so in words, from the present score.
  - "I have lost track": time here and net result are in the header, with limits and breaks beside them.
- Posture: brief visit, repeated. Markets are dense; slip, limits and breaks are white, roomy and calm.
- Axes that matter: stakes 5, urgency 5, regulation 5.
- Assumed, not confirmed:
  - Leeds lead 1-0 at 63 minutes; Everton equalise in the 64th in the demo. No real match is described.
  - Signed-in customer, balance £42.60, £5.00 down on this visit, sample limits. All sample data.
  - Fractions are the default, decimals one tap away. Bets settle at the fraction.
  - Selections from one match are separate singles; no bet builder, no cash out (neither was asked for).
  - Smallest stake 10p. In-play acceptance takes up to 5 seconds.

## Direction
- Idea: **as it stands**. Each selection is a line that says what it needs from this score ("Needs 1 Everton goal", "Wins as it stands"), with one column of prices down the right edge. The score sits in that same column.
- Where it comes from: how people talk about a match in progress, and the Saturday evening results papers, which many British cities printed on pink or green paper. The match clock runs along a touchline, Leeds above it, Everton below.
- It is: plain, quick, legible. It is not: a casino, a trading screen, an old newspaper.
- The one memorable thing: the needs lines, which rewrite themselves when a goal goes in.
- What it gives up: fewer prices per screen than a three-across grid. Rows are taller because they carry a sentence.
- Rejected:
  - Scoreboard: large centered score, tabs, three price boxes across. The first idea, and what every live page already is.
  - Trading grid: every market at once in equal cells with price history. Fast for experts, unreadable on a phone in a pub, and it dresses betting as investing.
- Departures from convention: three-way results are stacked, not side by side. The page is pink, not green or navy.

## Tokens
Source of truth: `tokens.css`
- Type: Touchline Sans, which is Ubuntu Sans cut to Latin (Ubuntu Font Licence, file in `fonts/`). One family, two voices: narrow at weight 800 for score, clock, prices and name; normal width at 450 and 700 for the rest. Figures are all one width. Sizes 12 14 16 20 24 48.
- Color, one job each:
  - paper (pink): the page. Darker paper: header, footer, prices that cannot be taken.
  - white: you can act on this. Prices, slip, panels.
  - pen (blue): yours. Chosen price, slip bar, Place bet. Never on anything else.
  - card (yellow): stop and read. Paused betting, price changes, refusals.
  - alert (red): field errors only, always with words.
  - No team colors, no green and red for price moves: a move is a direction, not good or bad news.
- Shape: 4px corners, no shadows except the phone sheet, rules only inside white panels.
- Space: 4 8 12 16 24 32 48. Margin 16 on phones, 32 from 768.
- Motion: sheet and panel slide in; a changed price nudges up to make room for "was 6/4" for 9 seconds. Nothing flashes, nothing pulses.
- Theme: light only. A dark one is open, see below.

## Layout
- Phone: header, score and line, state, your bets, markets, facts. Slip bar at the bottom once something is chosen, slip as a sheet of at most 84% height. A one-line score sticks to the top while scrolling and turns yellow when betting is paused.
- 768 and up: slip stands on the right and stays in view.
- 1200 and up: match on the left, markets in the middle in two columns, slip on the right.

## Components
| Name | Job | States built |
|---|---|---|
| Selection row, cell | one price to take | rest, hover, focus, chosen, moved, paused, closed, won or lost, connection lost, on a break |
| Slip bet | stake, loss, return | empty, typed, error, price moved, paused, market gone, checking, refused, accepted |
| State box | what just happened, how old the data is | open, possible goal, goal, ruled out, connection lost, full time |
| Your bets | accepted bets, same row shape | open, won, lost, stake back |
| Limits and breaks | activity, break, limits, time check, help | signed in, signed out, on a break, raise waiting |
| Time check | time and net result | four equal buttons |

## Words
- Bet, stake, price, slip. Not wager, odds boost, banker, punt.
- "Paused" while a goal is checked, "closed" when a market is over.
- Money always £0.00. Losses are "£5.00 down", wins are "£1.66 up", same size and color.
- The slip does not repeat "Wins as it stands": next to Place bet it would read as encouragement.

## Rules of this domain
- Before placing: selection, market, price, stake, total stake, loss, return with profit and stake apart, loss limit left. The stake box starts empty.
- Price changes: ask every time by default, either direction. The customer may choose to take better prices without being asked. Never "accept any" by default.
- After acceptance: reference and time, one button, "Done". Nothing invites another bet.
- Checked on 23 December 2026 on the Gambling Commission site: RTS 2 (what is shown, price changes), RTS 12 (deposit limit means gross deposits and is at least as prominent as other limits; 24 hours, 7 days, 1 month; lower at once; higher after 24 hours and a second yes).
- Taken from general guidance, not opened today: RTS 13 time checks, RTS 15 delayed data, time-out lengths.
- Never: countdowns, "hot", boosts, preset stakes or deposits, other people's wins, sounds, a link to raise a limit from the slip.

## Acceptance checks
1. Goal, lost connection or logout during the 5-second check: bet refused, balance unchanged. Tested.
2. Pressing Place bet three times places one bet. Tested.
3. Limits and breaks is one tap away in every state of the page, two while the phone slip is open over it. Tested.
4. A slip restored after reload with an old price asks before anything is sent. Tested.

## Open
- From the owner: Gambling Commission account number (footer says "to be added before launch"), house rules text, minimum and maximum stakes, real feed, login, withdrawal and self-exclusion pages (all lead to `not-built.html`).
- The helpline number was confirmed only through search results; GamCare's own page refused the check. Confirm before launch.
- "Log in" restores the sample customer without a form.
- Player markets left out: they need a squad feed.
- No dark theme. No test with a screen reader or on a real phone.
- `CHECK:` compliance must read every line of the slip, the limits panel and the footer.

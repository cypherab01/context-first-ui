# Betting and gambling

**Before designing.** Which country, which licence, which products (sports, exchange, casino, slots, lottery, bingo), which minimum age? Without a licence or an answer, build only a demo without deposits and say so. Some countries ban online money games altogether (India since 2025 law); check first.

**Stance.** The one domain where a screen that "converts better" can hurt people. Limits, breaks and activity are main components, designed first and at full quality, never grey footer links. When commercial wishes and player protection conflict, protection wins.

**Users, situation, fear.** Saturday multiple with friends; a race in four minutes; live match on the sofa with a second screen; late at night alone after a loss; a weekly lottery habit. Phone in hand. Mood swings within a minute. Fears: bet not accepted, wrong stake, odds changed unseen, money stuck, losing control. A small but large-in-number share of customers is being harmed; design for them by default.

**Deciding screens.** The bet slip, where money is committed. Then "My activity", where the person sees the truth.

**Axes.** Stakes 5, Urgency 5 (real: start times and live prices; all added urgency is forbidden), Density 5 (lottery 1), Task 4, Neutral 5 for the interface although the sport is not, Expert 4, Frequency 5, Regulation 5.

**Must show, and when.**
- On entry: age mark, licence, safer-gambling link, without scrolling to the footer.
- Signed in, on every screen: balance, net position for the session, time in session, one-tap way to limits and breaks.
- On a market: name in words, odds in one chosen format (fractions are the habit in Britain and Ireland, decimals in most of Europe and Australia, American in the US; offer a switch that never empties the slip), suspended or not, rules link; live data may be delayed.
- On the slip before placing: selection, market, event, odds, stake, **total stake**, return if it wins (stake and profit apart), **what is lost if not**, how price changes are handled, limit left.
- After: reference, time, accepted odds. "Accepted" is not "Sent". No invitation to bet again.

**Components.**
- *Event header*: score, minute, how old the data is, what just happened. *Event row*: time, sides, two or three prices, "42 more markets".
- *Market*: outcomes that belong together sit in one row (three across for home, draw, away; two for over and under), because regulars scan sideways and compare; one outcome per line only for long lists such as scorers. Six or more prices are visible on the first phone screen.
- *Odds button*: name and price, at least 44px high, fixed width, tabular figures. States: default, in slip (filled plus tick), price moved (new figure, small arrow and text for a few seconds, no flashing; if it moved between the tap and the slip, the slip says so at once, with or without a stake), suspended (stays in place, says so, cannot be tapped), unavailable, connection lost ("Prices paused 14 s ago", betting off). Same neutral treatment for all; none is "hot".
- *Slip*: stake box **empty**; bet type explained ("Double: both must win"); "If it wins you get £12.25 (£7.25 profit and your £5.00). If not, you lose £5.00."; "Place bet, £5.00"; an equal "Not now".
- *Price change*: "2.45 is now 2.30. You would get £11.50. Accept / Remove". Default is to ask every time.
- *Deposit*: free amount, no preset chips, limit left. *Withdrawal*: as prominent as deposit, any amount, cannot be talked back.
- *Limits*: free text amount, day, week or month, preview sentence; "deposit limit" means everything paid in, without subtracting withdrawals; lower at once, higher after a wait and a second yes.
- *Break and exclusion*: one page, one tap away, 24 hours to six weeks, self-exclusion here or everywhere, what happens to open bets and balance, helpline.
- *My activity*: "This month: put in £60.00, took out £22.50, net -£37.50, 5 h 20 min." Losses as large as wins.
- *Reality check*: time and net result; take a break, see activity, log out, keep playing, all the same size.

**Awkward states.** Suspended with a full slip, price moved while typing, delayed acceptance ("Checking, up to 5 s"), rejected with the reason and no money taken, over the limit (no link to raise it on the spot), too little balance (no deposit sheet with a preset sum), abandoned event, session expired (slip kept, prices refreshed, nothing sent), self-excluded person returning.

**Structure.** Phone: header with score and state, market groups with the main ones open, slip as a sheet that never fills the screen, total always visible; bottom bar with Sports, Live, Slip, Activity, Limits. "Place bet" is not where a scrolling thumb lands. Desktop: sports tree, markets, slip that sticks; limits and activity beside the balance. Markets are dense; slip, limits and activity are calm and roomy. The change of pace is deliberate.

**Directions.**
- A. Form guide: racecard and newspaper craft, tight columns, thin rules, silks or team colors as the only spots of color. Racing, statistics.
- B. Trading desk: equal cells, compact neutral type, keyboard, no imagery. Exchanges, experts.
- C. Scoreboard: big plain numerals, wide rows, the match state leads and markets follow from it. Live play. Limits and activity stay light and plain.
- D. Draw hall: one task per page, large numbers, community photos. Lottery, bingo, charity.
- E. Members' club: small pools among friends, season tables, weekly deadline, slow.

**Feeling.** It is a match, and it should feel like one: the score big, the run of play drawn (momentum, timeline, last event), movement where something really moved. The excitement belongs to the football, the calm to the money.

**Avoid.** Black with neon green or gold; coins, chips, confetti; "BET 10 GET 50" hero; blinking LIVE; ticker of other people's wins; "Hot", "Boost", "Banker"; glowing cash-out; safer gambling in 10px grey; betting dressed as investing.

**Duties** (gathered December 2026; check again; Great Britain unless stated)
- Stake, selection, odds and total clear before commitment; customer chooses how price changes are treated. https://www.gamblingcommission.gov.uk/manual/remote-gambling-and-software-technical-standards/rts-2-displaying-transactions
- Limits: offered at registration or first deposit, free text, lower at once, higher after at least 24 hours and a second confirmation. https://www.gamblingcommission.gov.uk/manual/remote-gambling-and-software-technical-standards/rts-12-financial-limits
- Reality checks: customer sets the interval. https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-13-time-requirements-and-reality-checks
- In-play: say that pictures and data may be delayed. https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-15-in-play-betting
- Time-out and self-exclusion online, without staff. https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-3-4-remote-time-out-facility
- Age and identity before deposit and play. https://www.gamblingcommission.gov.uk/licensees-and-businesses/lccp/condition/3-2-11-remote-sr-code
- Slots and casino: minimum game speed, no autoplay, no celebration of a loss. https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-14-responsible-product-design
- Netherlands, Germany, Australia and the US states differ, some with fixed limits: look them up.
- Use the real current helpline and licence number at build time; do not invent them. Real club crests and photos need rights.

**Checks.**
1. From the home page, setting a limit, taking a break and withdrawing take no more steps than placing a bet.
2. On the slip, total stake and possible loss are at least as prominent as the return, the stake box starts empty, and nothing invites another bet afterwards.
3. Price change, suspension, lost connection and expired session with a full slip: no bet is ever placed at a price or time the person did not accept.
4. Search for timers, "hurry", "last chance", "hot", "boost", confetti, win sounds, preset deposits: none.
5. With a net loss, every screen says so as plainly as it would say a win.

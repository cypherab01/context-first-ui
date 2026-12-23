# Banking and fintech

**Users, situation, fear.** Everyone with an account, usually glancing for a few seconds, sometimes sending a large sum. Fears: paying the wrong person, being defrauded, money vanishing between two states.

**Deciding screen.** Review-and-confirm for a payment. Trust is won or lost there, not on the home screen.

**Axes.** Stakes 5, Urgency 3, Density 3, Task 5, Neutral 3, Expert 2, Frequency 5, Regulation 5.

**Must show.** Available balance and what it excludes; payee name as the bank holds it; amount, fee, arrival time; whether it can be stopped; a reference afterwards.

**Components and awkward states.**
- Balance: pending items, overdrawn, stale because the feed failed (show the time, never a zero).
- Payee check: match, close match, no match, could not check. Four different messages.
- Transaction row: pending, reversed, merchant name unlike the shop name, foreign currency.
- Transfer: submitted but unconfirmed. Say what is known and block a blind retry.

**Structure.** Phone: balance, two or three actions, recent activity; one decision per screen in a payment. Desktop: activity table with filters and export, account list at the side. Numbers right-aligned, tabular figures.

**Directions.**
- A. Ledger: white, thin rules, strong numerals, almost no cards. Suits business accounts.
- B. Calm assistant: large plain sentences ("You can spend 4,200 until Friday"), one card at a time. Suits first accounts.
- C. Instrument panel: dark, compact, charts and watchlists. Suits active investors only.

**Avoid.** Gradient plastic-card hero; confetti on trades; navy plus padlock icon as "trust".

**Duties and dark patterns.**
- EU: with strong authentication on remote payments, the payer must be shown amount and payee, and changing either voids the code. https://eur-lex.europa.eu/eli/reg/2018/389 (The UK copy is marked for revocation; check current FCA rules.)
- UK: name checks return four outcomes. https://www.nationwide.co.uk/help/payments/confirmation-of-payee
- India: free beneficiary name look-up for RTGS and NEFT was due by 1 April 2025. https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12759&Mode=0 (summary only)
- UK: the FCA criticises pre-selected defaults and loan journeys too fast to read, and praises useful friction. https://fca.org.uk/publications/good-and-poor-practice/digital-design-customers-online-journeys
- EU: consumer banking is within the Accessibility Act. https://www.legislation.gov.uk/eudr/2019/882/chapter/I (summary only)

**Checks.**
1. Amount, payee, fee and arrival time are visible together beside the confirm button at 360px.
2. "No match" and "could not check" have different text and different next steps.
3. Killing the network after submit never shows failure or success without evidence.

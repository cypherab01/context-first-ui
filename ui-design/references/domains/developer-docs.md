# Developer tool and documentation

**Users, situation, fear.** Programmers in the middle of another job, arriving from a search engine or an error message. Fears: wasted hours, outdated instructions, lock-in.

**Deciding screen.** The quickstart: can they get one real response in minutes? For daily use, a single reference entry.

**Axes.** Stakes 3, Urgency 3, Density 4, Task 5, Neutral 5, Expert 4, Frequency 4, Regulation 1.

**Must show.** What it does in one sentence; install line; version the page applies to; complete runnable sample; every parameter with type, default and limits; errors with causes; price and rate limits.

**Components and awkward states.**
- Code block: long lines, language switch that persists, copy without the prompt symbol, placeholder keys clearly marked.
- Version switch: page missing in the older version.
- Search: exact symbol, error text, zero results.
- API key: shown once, revoked, test versus live.
- Status: partial outage in one region.

**Structure.** Desktop: tree on the left, text in the middle, code on the right or inline, on-page contents. Phone: reading and searching; code scrolls inside its own block. Text column stays narrow although the page is wide.

**Directions.**
- A. Manual: black on white, system font, no hero, everything linkable.
- B. Workbench: live console beside the text, real responses, dark code panel in a light page.
- C. Field guide: opinionated, illustrated concepts, author voice. Suits a new idea that needs explaining.

**Avoid.** Dark page with neon gradient and a fake terminal typing; "blazing fast" without a benchmark; "Get a demo" where the docs link should be.

**Duties and dark patterns.**
- An observation study of 11 developers found some start from sample code and never read overviews. It suggests organising by what the API does, not by document type, and repeating key warnings. https://idratherbewriting.com/2019/03/07/how-to-design-api-documentation-for-opportunistic-behavior/
- Diátaxis separates tutorial, how-to, reference and explanation. https://diataxis.fr/ (summary only) Reconcile the two: topics in the navigation, one document type per page.
- Do not hide usage charges or require a card for a "free" trial without saying so.

**Checks.**
1. Quickstart commands run unedited on a clean machine, except for a marked key.
2. Pasting a real error message into search finds its page.
3. Every page shows its version, and old versions link to the current one.

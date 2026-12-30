# Domains: how the interface should change with the subject

Researched December 2026. Not covered here: flight, ecommerce, government, betting.

## How to read this file

**Evidence labels**
- A plain URL: the page was opened, through a fetch tool that summarises. Re-check exact wording before quoting it.
- `[S]` after a URL: only the search extract was seen, not the page.
- `UNVERIFIED`: general knowledge, not checked.
- No label: design judgement, not a claim of fact.
- Legal points are prompts to check with the client, not advice. They date quickly.

**Axes, each 1 to 5**

| Axis | 1 | 5 |
|---|---|---|
| Stakes | a mistake costs nothing | a mistake costs health, money, home or legal standing |
| Urgency | any time this month | right now |
| Density | one idea per screen | dozens of values compared at once |
| Task | browsing | finishing a job |
| Neutral | emotional | neutral |
| Expert | first-time user | trained user |
| Frequency | once in a lifetime | many times a day |
| Regulation | almost none | licensed, audited |

**Using a section.** Take the deciding screen first and design it with real content and one awkward state. Pick one visual direction, not a blend. A direction is a structure plus a voice; colour comes last.

---

## 1. Banking and fintech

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
- India: free beneficiary name look-up for RTGS and NEFT was due by 1 April 2025. https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12759&Mode=0 [S]
- UK: the FCA criticises pre-selected defaults and loan journeys too fast to read, and praises useful friction. https://fca.org.uk/publications/good-and-poor-practice/digital-design-customers-online-journeys
- EU: consumer banking is within the Accessibility Act. https://www.legislation.gov.uk/eudr/2019/882/chapter/I [S]

**Checks.**
1. Amount, payee, fee and arrival time are visible together beside the confirm button at 360px.
2. "No match" and "could not check" have different text and different next steps.
3. Killing the network after submit never shows failure or success without evidence.

---

## 2. Healthcare, clinic, hospital portal

**Users, situation, fear.** Patients, parents and carers; ill, tired, often older, often on behalf of someone else. Fears: missing something serious, being judged, a result they cannot interpret.

**Deciding screen.** "What should I do now?": the page that sends someone to emergency care, a call, a booking or home. In a logged-in portal it is the test result.

**Axes.** Stakes 5, Urgency 4, Density 2, Task 5, Neutral 1, Expert 1, Frequency 2, Regulation 5.

**Must show.** Emergency route; who the appointment is with, where, how to prepare, how to change it; which person's record is open; date last reviewed on advice pages.

**Components and awkward states.**
- Care card: non-urgent, urgent, emergency. The heading is the action ("Call 111 if:"), followed by bullets.
- Slot picker: none this week, clinician on leave, needs a referral.
- Result: abnormal and not yet reviewed; range missing; released before the doctor has called.
- Proxy access: a child reaching the age when a parent's access changes.

**Structure.** Phone: single column, one question per page, sticky call button on urgent pages. Desktop: same order, wider margins, not more columns. Staff screens are a different product: dense, keyboard-led, patient identity fixed on top.

**Directions.**
- A. Public-service plain: large type, solid colour blocks, no decoration.
- B. Local practice: real staff and building photos, warm neutral, door-to-room directions.
- C. Specialist centre: editorial long reads and diagrams, restrained serif headings.

**Avoid.** Stock doctor with folded arms; teal and hearts everywhere; "Welcome to our world-class facility" above the phone number.

**Duties and dark patterns.**
- Care-card rules, including not relying on colour and only one link on an emergency card. https://service-manual.nhs.uk/design-system/patterns/help-users-decide-when-and-where-to-get-care
- US: of about 8,000 surveyed patients, 95.7% wanted immediate results; about 8% were more worried after looking, and abnormal results nearly doubled the likelihood. https://healthit.gov/blog/information-blocking/new-study-shows-patients-prefer-immediate-access-to-test-results-and-have-unmet-information-needs/
- US: HHS-funded bodies must meet WCAG 2.1 AA by 11 May 2027 (15 or more staff) or 10 May 2028. https://www.govinfo.gov/content/pkg/FR-2026-05-11/html/2026-09266.htm [S]
- US: a court struck out HHS tracking guidance for public pages only. Keep ad trackers off logged-in pages. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/ [S]

**Checks.**
1. Emergency instruction is readable in the first phone screen of any symptom page, without colour.
2. An abnormal, unreviewed result says what happens next and whom to contact.
3. The patient's name stays visible on every screen when acting for someone else.

---

## 3. SaaS dashboard

**Users, situation, fear.** A person whose job is measured by these numbers, checking between meetings. Fears: missing a problem, presenting a wrong figure to a boss.

**Deciding screen.** The home view after login, on an ordinary Tuesday with real data. Second: the first-day empty account.

**Axes.** Stakes 3, Urgency 3, Density 4, Task 4, Neutral 5, Expert 4, Frequency 5, Regulation 2.

**Must show.** What changed, against what baseline; the period and time zone; data freshness; the item that needs action; a path from number to rows.

**Components and awkward states.**
- Metric: no baseline yet, partial period, tiny sample, metric redefined last month.
- Chart: missing days (a gap, not zero), one giant outlier, 14 series.
- Filter bar: filter active but off-screen, saved view someone else edited.
- Empty: never had data, filtered to nothing, no permission, failed to load. Carbon separates these: https://carbondesignsystem.com/patterns/empty-states-pattern/
- Plan limit reached halfway through a job.

**Structure.** Desktop first: persistent side navigation, one page-level filter bar, one lead view, then supporting tables. Phone: alerts and the two or three numbers people check on the move, not the whole grid stacked.

**Directions.**
- A. Exceptions inbox: no charts at the top, a ranked list of what needs attention.
- B. Analyst's sheet: one large chart plus an editable table, compact rows, monospaced figures.
- C. Narrative report: written summary with inline small charts, printable. Suits clients and executives.

**Avoid.** Four equal KPI cards with green arrows, a donut and an area chart; greeting the user by name in the largest type; purple gradient on an accounting tool.

**Duties and dark patterns.**
- Operational dashboards serve immediate action, analytical ones serve investigation; use position and length for quantities, not area or angle. https://www.nngroup.com/articles/dashboards-preattentive/
- US: the federal click-to-cancel rule was vacated in July 2025, but many state renewal laws remain. https://www.gtlaw.com/en/insights/2025/7/eighth-circuit-vacates-ftcs-click-to-cancel-rule Make cancelling as easy as subscribing anyway.
- Do not hide data export at cancellation.

**Checks.**
1. Every headline number shows its period, baseline and freshness, and opens its rows.
2. The four empty causes show four different messages.
3. Removing any one tile would cost a named user a named decision; otherwise delete it.

---

## 4. Internal admin tool

**Users, situation, fear.** Trained staff repeating the same job all day, often on the phone to a customer. Fears: acting on the wrong record, a bulk mistake with their name on it.

**Deciding screen.** The queue or record table, with one record open beside it.

**Axes.** Stakes 4, Urgency 3, Density 5, Task 5, Neutral 5, Expert 5, Frequency 5, Regulation 3.

**Must show.** Human-readable record name; status and age; owner; last change, by whom; environment (live or test); how many items an action will touch.

**Components and awkward states.**
- Table: 40 columns, 200,000 rows, sort lost on return.
- Bulk action: half succeed. Show which failed and allow retry on those only.
- "Select all": this page, loaded rows or every match. Define it in words. https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/select-all-actions [S]
- Edit form: a colleague saved first; unsaved changes; field locked by role.
- Audit trail: automated change versus human one.

**Structure.** Desktop: table left, non-modal detail panel right, so neighbouring rows stay visible; frozen header and first column; keyboard next/previous. Compact rows are correct here: Carbon's sizes run from 24px. https://carbondesignsystem.com/components/data-table/style [S] Phone: only look-up, approve and reject.

**Directions.**
- A. Spreadsheet: grid lines, inline editing, almost no chrome.
- B. Work queue: one case at a time, decision buttons with shortcuts, count remaining.
- C. Console: command bar first, tabs of open records, dense log. For support and operations engineers.

**Avoid.** Marketing-site spacing; cards for tabular data; icon-only actions; a modal for every row; "Are you sure?".

**Duties and dark patterns.**
- Table tasks and advice on panels, filters and bulk actions: https://www.nngroup.com/articles/data-tables/
- Confirm rarely, name the item and consequence, label buttons by outcome, prefer undo, keep typed confirmation for the gravest actions. https://www.nngroup.com/articles/confirmation-dialog/
- Mask personal data by default and log reveals. Do not build covert staff scoring into the interface.

**Checks.**
1. The commonest task finishes by keyboard alone, and returning to the list keeps filter, sort and scroll.
2. Any action on more than one record states the exact count before and the failures after.
3. Live and test environments differ by a text label, not only by colour.

---

## 5. Developer tool and documentation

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
- Diátaxis separates tutorial, how-to, reference and explanation. https://diataxis.fr/ [S] Reconcile the two: topics in the navigation, one document type per page.
- Do not hide usage charges or require a card for a "free" trial without saying so.

**Checks.**
1. Quickstart commands run unedited on a clean machine, except for a marked key.
2. Pasting a real error message into search finds its page.
3. Every page shows its version, and old versions link to the current one.

---

## 6. Education, school, course

**Users, situation, fear.** Three audiences: applicants and parents deciding once; current students and staff every week; course learners in spare minutes. Fears: wrong choice, missed deadline, unaffordable fees, looking stupid.

**Deciding screen.** School: the programme page (is it offered, can I get in, what does it cost, by when). Course product: the lesson screen.

**Axes.** Stakes 4, Urgency 2, Density 3, Task 3, Neutral 3, Expert 1, Frequency 2 for applicants and 5 for learners, Regulation 3.

**Must show.** Programme list in plain subject words; entry requirements; full cost and aid; deadlines with year; outcomes; term dates and closures; progress and next step for learners.

**Components and awkward states.**
- Programme finder: known by another name, not running this year, waitlist only.
- Deadline: passed, differs for overseas applicants, extended.
- Lesson player: resumed on another device, video without captions, quiz lost offline.
- Grade: provisional, appealed, hidden until released.
- Urgent notice: closed today.

**Structure.** Phone: parents want today's notice, dates and contact; learners want "continue". Desktop: programme comparison table; lesson with outline at the side. Separate public site from logged-in portal.

**Directions.**
- A. Prospectus: large real photographs, editorial headings, sticky facts strip.
- B. Noticeboard: dense, date-led, news and calendar first. Right for a neighbourhood school.
- C. Study desk: quiet reading page, one lesson, visible progress. Right for adult courses.

**Avoid.** Graduation caps thrown in the air; rotating banner of slogans; childish type for adult learners; organisation-chart navigation.

**Duties and dark patterns.**
- In tests on 57 university sites, 48% of users did not realise a wanted programme existed; deadlines were hard to find. https://www.nngroup.com/articles/university-sites/
- US: public bodies serving 50,000 people or more must meet WCAG 2.1 AA by 26 April 2027, smaller ones by 26 April 2028. https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm
- US: separate parental consent is needed before sharing under-13s' data for non-integral purposes. https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule [S]
- No fake "3 seats left"; no streaks that punish illness.

**Checks.**
1. Someone who knows only the everyday name of a subject finds the programme in one search.
2. Cost, requirements and next deadline sit on the programme page itself, not in a PDF.
3. A learner returns to the exact point they left, on a different device.

---

## 7. News and magazine

**Users, situation, fear.** Readers in short gaps, mostly landing on one article from search or a shared link, not the front page (UNVERIFIED as a proportion). Fears: being misled, wasting time, being trapped by pop-ups.

**Deciding screen.** The article page as seen by a stranger. The front page matters to loyal readers and shows editorial judgement.

**Axes.** Stakes 3, Urgency 4 for news and 1 for magazine, Density 4 for news and 2 for magazine, Task 1, Neutral 3, Expert 2, Frequency 5, Regulation 2.

**Must show.** Headline that states the fact; author with a real page; published and updated times; label for opinion, analysis, sponsored; sources; corrections; who owns the publication.

**Components and awkward states.**
- Story block at five or more sizes; without a picture, with a very long headline, with a grim subject beside a cheerful one.
- Live page: newest first, but a pinned summary; what happened while the reader was away.
- Correction note: minor, major, article withdrawn.
- Paywall: subscriber wrongly logged out, article limit reached mid-read.
- Image: distressing content, missing credit.

**Structure.** Front page rank comes from size and position, so blocks must be unequal. Phone: one ranked column with mixed block types, not identical thumbnails. Desktop: multi-column front, single text column in the article.

**Directions.**
- A. Broadsheet: serif headlines, rules between columns, many stories, little colour.
- B. Wire: timestamps, short items, sans serif, near-zero imagery. Suits breaking or trade news.
- C. Magazine issue: one cover story, contents list, art direction that changes per feature.

**Avoid.** Uniform three-column card grid; "trending" everywhere; hero carousel; autoplay video following the reader.

**Duties and dark patterns.**
- Trust indicators include labels, author expertise, references, methods and prominent corrections. https://thetrustproject.org/trust-indicators/
- Look and feel may shape trust more than knowledge of editorial process. https://www.niemanlab.org/2021/04/how-do-audiences-decide-what-news-to-trust-fairness-and-accuracy-arent-the-only-things-that-matter/ [S]
- Stacked overlays and newsletter prompts frustrate. https://www.nngroup.com/articles/overlay-overload/
- One US newspaper study: 59.2% left at once on meeting a paywall, yet subscriptions rose. https://news.nd.edu/news/subscription-required-newspaper-paywalls-scatter-most-readers-but-provide-surprising-value/ [S]
- Never style advertising as editorial.

**Checks.**
1. With images off, the front page still shows which story matters most.
2. Opinion and sponsored labels appear on the story block and on the article.
3. A first-time phone visitor reaches paragraph two with at most one dismissal.

---

## 8. Personal blog

**Users, situation, fear.** A stranger with one question, or a returning reader who likes the writer. Low fear: "is this person worth my time, and is this still true?" The author's fear is that publishing becomes a chore.

**Deciding screen.** A single post, read from a search result. The home page is second.

**Axes.** Stakes 1, Urgency 1, Density 1, Task 1, Neutral 2, Expert 3, Frequency 2, Regulation 1.

**Must show.** Title that makes sense out of context; date and last update; who is writing and why they would know; the text at once; one good next post; feed or email link.

**Components and awkward states.**
- Post list: 4 posts or 400; posts with no picture; one post from 2016 that is still the best.
- Text extras: footnotes, code, wide tables, captions, pull quotes.
- Old post: outdated, superseded, link rot.
- Comments: none, closed, spam. Consider leaving them out.

**Structure.** One column on both sizes. Desktop uses the margin for notes and contents, not for a sidebar of widgets. Comfortable measure of roughly 60 to 75 characters (UNVERIFIED), generous line height. Lists by title and date are enough; thumbnails are optional.

**Directions.**
- A. Typeset essay: a characterful text face, wide margins, side notes, no pictures on the index.
- B. Garden: topic pages linked to each other, status notes such as "draft" or "tended", non-chronological.
- C. Workshop log: monospaced details, photos of work in progress, short dated entries.
- Take the direction from the writer's subject: a cook, a systems programmer and a traveller should not share a layout.

**Avoid.** Startup hero with "Hi, I'm..." and a waving hand; three-card grid with generated cover images; read-time badges and tag clouds nobody uses; newsletter pop-up on arrival.

**Duties and dark patterns.**
- Long-standing advice: give a biography and photo, descriptive titles, and links to the best old posts. Dates from 2005 but still applies. https://www.nngroup.com/articles/weblog-usability-top-ten-mistakes/
- Label affiliate links and paid posts next to the link (legal duty in many places, UNVERIFIED).
- Prefer no tracking at all; then no consent banner may be needed (UNVERIFIED, depends on country).

**Checks.**
1. On a phone, the first sentence of the post is visible without scrolling or dismissing anything.
2. Swapping in another author's posts would make the design feel wrong; if not, it is generic.
3. The index still looks intended with three posts and no images.

---

## 9. Food delivery and restaurant

**Users, situation, fear.** Hungry, impatient, often ordering for a group with different needs. Fears: late or cold food, an allergic reaction, a total that jumps at the end. A restaurant's own site has another user: someone deciding where to eat tonight.

**Deciding screen.** Delivery: the item screen with options and running price. Restaurant: menu, hours and booking, together.

**Axes.** Stakes 3 (5 with an allergy), Urgency 5, Density 3, Task 4, Neutral 2, Expert 2, Frequency 4, Regulation 3.

**Must show.** Open or closed now; delivery time as a range; full cost including fees before commitment; options with prices; allergens; what is unavailable; order again.

**Components and awkward states.**
- Dish row: no photo, sold out while in basket, price differs by size.
- Option group: required, maximum three, extra charge, conflict with an allergy.
- Basket: below minimum, kitchen closes in ten minutes, two restaurants.
- Tracker: driver delayed, item substituted, order cancelled after payment.

**Structure.** Phone first: sticky category bar, long menu list, item sheet, basket bar with total. Desktop: menu centre, basket fixed at the side. For a single restaurant, the menu is live text, never only a PDF or image.

**Directions.**
- A. Counter board: big type, prices aligned, few photos, fast. Suits takeaway.
- B. Table service: atmosphere photographs, short seasonal menu, booking first. Suits dining rooms.
- C. Market shelf: dense photo tiles, filters, reorder row. Suits a multi-restaurant app.

**Avoid.** Red-and-yellow by reflex; stock burger; parallax over a menu; hiding hours at the bottom.

**Duties and dark patterns.**
- Survey of 1,113 US shoppers: 55% ordered within 15 minutes of deciding; 54% would likely stop over unexpected fees; about a third customised. https://baymard.com/research-articles/food-delivery-and-takeout-quantitative-ux-insights-2026
- 2026 benchmark of eight brands: weak routes to past orders, dietary needs and option descriptions. https://baymard.com/blog/food-delivery-and-takeout-ux-benchmark-2026
- UK: allergen information before purchase and again at delivery. https://www.gov.uk/government/publications/food-safety-for-food-delivery/food-safety-for-food-delivery
- India: platforms must not list a seller without a valid FSSAI licence or registration. https://fssai.gov.in/upload/advisories/2024/12/674efa161d756Adobe%20Scan%203%20Dec%202024.pdf [S]
- No pre-set tips, no fake "busy" pressure.

**Checks.**
1. A repeat order takes three taps or fewer from opening to review.
2. The first total shown differs from the final total only by choices the user made.
3. An allergy note survives from item screen to kitchen ticket and delivery label.

---

## 10. Hotel and hospitality

**Users, situation, fear.** People planning a rest or a work trip weeks ahead, then the same people arriving tired at night. Fears: the room is not like the photo, hidden charges, a booking that does not exist at the desk.

**Deciding screen.** Room choice with dates set: which room, which rate, what I lose if I cancel. On the travel day it becomes the booking page with directions.

**Axes.** Stakes 3, Urgency 2 (4 on arrival day), Density 3, Task 3, Neutral 2, Expert 1, Frequency 1, Regulation 3.

**Must show.** Total for the stay; what is paid now and at the property; bed size and room size; cancellation deadline with date and time zone; exact location; check-in hours; accessibility facts.

**Components and awkward states.**
- Date picker: minimum stay, closed season, one night missing in the middle.
- Rate table: same room, five conditions. Differences first, not five identical cards.
- Room card: photo of another room of that type (say so), sold out, view not guaranteed.
- Booking page: late arrival, name mismatch, change of dates.

**Structure.** Phone: sticky dates and guests, vertical photos, rate choice as a list. Desktop: gallery wide, facts in a side column; for many properties, list and map side by side. A single guesthouse needs five pages, not a search engine.

**Directions.**
- A. House and hosts: named people, handwritten-feel notes, breakfast and neighbourhood. Suits small inns.
- B. Quiet luxury: few words, large slow images, one typeface, a concierge contact.
- C. Traveller's utility: price, transport, desk, wifi, late check-in, in a compact grid. Suits business and budget.

**Avoid.** Gold script on black; drone video that hides the booking field; "Discover unparalleled elegance"; stock couple in bathrobes.

**Duties and dark patterns.**
- In testing, 99% looked for the booking search at once; 40% of sites lacked popular filters. https://baymard.com/blog/travel-site-ux-best-practices
- Split list and map, on the page and not as an overlay. https://baymard.com/blog/accommodations-split-view
- US: short-term lodging prices must lead with the total, and vague labels such as "service fee" are discouraged. https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions
- UK: show "pay now" and "pay locally" amounts where part is paid on site. https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary
- No invented "12 people are looking".

**Checks.**
1. The first price shown for chosen dates includes every mandatory charge.
2. The cancellation deadline is a date and time, visible before payment.
3. The booking page works offline with address, phone and reference.

---

## 11. Real estate

**Users, situation, fear.** Buyers and renters searching for weeks, daily, often as a couple. Sellers judging the agent. Fears: wasting a viewing, a hidden defect or cost, missing a good home, being cheated.

**Deciding screen.** The property page, where someone decides whether to visit. Search with map is the daily tool.

**Axes.** Stakes 5, Urgency 3, Density 4, Task 2, Neutral 2, Expert 2, Frequency 4 for months and then none, Regulation 4.

**Must show.** Price and what it leaves out; running costs; tenure or lease length; size with unit and method; floor plan; true location or an honest blur; date listed, price changes; status; agent identity.

**Components and awkward states.**
- Photo set: 2 poor photos or 60; computer-generated images labelled as such.
- Floor plan: missing, not to scale.
- Map: 300 pins, exact address withheld, no results in the drawn area.
- Listing: under offer, withdrawn while saved, price reduced, duplicate from two agents.
- Unknown fact: print "not provided by seller", never omit the row.

**Structure.** Desktop: map and list side by side, horizontal filters, comparison table of saved homes. Phone: list with a one-tap map, sticky "arrange viewing", facts before prose. Saved searches and alerts are core, not extras.

**Directions.**
- A. Survey sheet: plans and facts lead, technical drawing feel, neutral ground. For serious buyers.
- B. Neighbourhood guide: streets, schools, travel time, with homes inside that story. For newcomers.
- C. Single-property folio: large photography, one home per page, sparse. For high-end or one agent.

**Avoid.** Key-in-hand and roof-shaped logos; "stunning" and "must see"; navy and gold; contact form required to see the price.

**Duties and dark patterns.**
- UK: omitting material facts is prohibited; earlier trading-standards guidance was withdrawn in May 2025. https://www.propertymark.co.uk/resource/material-information-guidance-withdrawn-as-the-digital-markets-competition-and-consumers-act-takes-over.html [S] Draft government categories (not final when read): https://www.gov.uk/government/consultations/material-information-in-property-listings/material-information-in-property-listings
- US: discriminatory housing advertising is prohibited. https://ecfr.io/Title-24/Section-100.75 [S] HUD's 2024 digital-advertising guidance was withdrawn, which does not repeal the rule. https://infobytes.orrick.com/2026-04-10/hud-withdraws-eight-fair-housing-guidance-documents-as-part-of-deregulatory-review/
- India: promoters' adverts must show the RERA website and project registration number. https://rera.ap.gov.in/RERA/Views/AdvertisementGuidelines.aspx [S]

**Checks.**
1. Every standard fact row is present, with "not provided" where empty.
2. Zooming the map and returning to the list keeps filters and position.
3. No filter, label or wording sorts areas by who lives there.

---

## 12. Job board

**Users, situation, fear.** Seekers: some browsing at lunch, some unemployed and under pressure, many on a phone. Employers: want few, suitable applicants. Fears: applying into silence, ghost jobs, scams, a current boss finding out.

**Deciding screen.** The job page: apply or leave in under a minute.

**Axes.** Stakes 4, Urgency 3, Density 4, Task 4, Neutral 2, Expert 2, Frequency 4 while searching, Regulation 3.

**Must show.** Pay range and period; place and real remote rules; contract type and hours; employer name; date posted and closing date; must-have versus nice-to-have; how long applying takes; what happens next.

**Components and awkward states.**
- Job row: no pay given (say so), agency hiding the employer, same job in 14 cities.
- Filters: zero results, contradictory choices, "remote" within one country only.
- Application: file parsing got it wrong, session expired, already applied, role closed midway.
- Application status: received, viewed, rejected, no answer after 30 days.
- Alert: too many, all irrelevant.

**Structure.** Desktop: list left, job right, so scanning keeps its place. Phone: compact rows, full job page, sticky apply. Text rows beat logo cards because pay, place and type must be compared.

**Directions.**
- A. Classified page: tight text list, no logos, strong pay column. For volume and trades.
- B. Curated board: few roles, an editor's note on each, employer photographs. For a niche.
- C. Case file: the seeker's applications, dates and next steps are home; search is secondary.

**Avoid.** Handshakes and skyscrapers; "Find your dream job" hero with one search box and nothing else; making people create an account to read; retyping an uploaded CV.

**Duties and dark patterns.**
- EU: starting pay or range must reach applicants before the interview, and pay history may not be asked. https://commission.europa.eu/news-and-media/news/new-eu-rules-pay-transparency-explained-2026-06-05_en Only four states met the 7 June 2026 deadline, so check each country. https://chambers.com/practice-guides/guides/employment-2026/eu/trends-and-developments
- New York City: adverts need a good-faith pay range. https://www.nyc.gov/site/cchr/media/pay-transparency.page
- Google requires expired marked-up postings to be removed. https://developers.google.com/search/blog/2018/04/we-updated-our-job-posting-guidelines?hl=en [S]
- Do not sell seekers "boosts" based on hidden rankings.

**Checks.**
1. Pay, place, type and age are comparable down the list without opening a job.
2. A closed job says so at its old address and offers similar ones.
3. A phone user with no CV file to hand can still save or apply.

---

## 13. Community and social

**Users, situation, fear.** Mostly readers, a few posters, very few heavy contributors, plus unpaid moderators. Fears: being mocked, harassed or exposed; for moderators, burning out.

**Deciding screen.** One conversation: is it worth reading, and is it safe to answer? For moderators, the report queue.

**Axes.** Stakes 3 (5 for vulnerable groups), Urgency 2, Density 4, Task 2, Neutral 1, Expert 3, Frequency 5, Regulation 4.

**Must show.** Who can see this before posting; the rules where people write; time and context of a post; report and block on every item; what happened to a report; why something was removed.

**Components and awkward states.**
- Composer: draft lost, slow upload, audience changed since last time.
- Thread: 2 replies or 2,000; deleted parent; blocked person quoted.
- Profile: new, suspended, deceased.
- Report: sent, under review, no action, action, appeal.
- Empty community: seed real topics; do not fake members.

**Structure.** Phone: one stream or list, compose within thumb reach. Desktop: list and thread together; do not stretch a phone feed. Choose the unit deliberately: topics for knowledge, chat for company, feed for updates.

**Directions.**
- A. Forum index: titles, reply counts, last activity, tiny avatars. For expertise.
- B. Living room: small groups, large names and faces, events first. For local or support groups.
- C. Gallery wall: the made object is the post, comments are second. For makers.

**Avoid.** Cloning a famous feed; counters on everything; bright gradients and cartoon crowds; badges for volume.

**Duties and dark patterns.**
- Rough pattern: 90% read, 9% contribute a little, 1% contribute most; lower the effort and do not over-reward the loudest. https://www.nngroup.com/articles/participation-inequality/
- UK: regulated user-to-user services must let users and affected people report illegal content easily; harmful content too where children are likely users. https://www.legislation.gov.uk/ukpga/2023/50/section/20
- EU: hosting services must give affected users reasons for restricting content or accounts, including ways to contest it. https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-17/ The micro and small enterprise exemption covers a different section, so a small forum is not automatically outside this duty. https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-19/ [S]
- No infinite scroll by default, no guilt when leaving, no contact-list grabbing.

**Checks.**
1. Report and block are reachable in two taps from any post, message or profile.
2. The audience is stated in words next to the post button.
3. A removed post tells its author the rule and the way to appeal.

---

## 14. Logistics and tracking

**Users, situation, fear.** Two products. Recipients: one question, asked repeatedly, "where is it and when must I be home?" Dispatchers and drivers: hundreds of moving items, in a depot or a cab, with gloves, glare and poor signal. Fears: lost goods, a missed slot, blame.

**Deciding screen.** Recipient: the tracking page opened from a message. Operator: the exceptions list.

**Axes.** Recipient: Stakes 2, Urgency 4, Density 1, Task 5, Neutral 3, Expert 1, Frequency 2. Operator: Stakes 4, Urgency 5, Density 5, Task 5, Neutral 5, Expert 5, Frequency 5. Regulation 3 for both (customs, driver hours; UNVERIFIED in detail).

**Must show.** Expected date or window first; current stage in plain words; last scan, place and time; carrier and number; contents; what the person can change. Operators also need promised versus predicted time and the owner of each problem.

**Components and awkward states.**
- Timeline: no scan for three days (say so), scans out of order, returned to sender.
- Estimate: moved later. Show old and new with a reason.
- Proof of delivery: photo of the wrong door, signed by a neighbour.
- Split shipment: 2 of 3 arrived.
- Map: position 40 minutes old, never drawn as live.
- Driver app: offline queue, barcode damaged, access code missing.

**Structure.** Recipient, phone: answer, timeline, actions; map only if it helps. Dispatcher, desktop: dense table beside map, filters by exception, keyboard control. Driver: one stop per screen, very large targets, high contrast for sunlight.

**Directions.**
- A. Departure board: rows, codes, times, strong status words. For operators.
- B. Single answer: date in huge type, everything else folded. For recipients.
- C. Paper trail: looks like a waybill, with stamps, references and documents. For freight and customs clients.

**Avoid.** Globe with glowing arcs; animated truck hiding a stale status; "In transit" with no date; asking for login to see a parcel.

**Duties and dark patterns.**
- Six details people need: delivery date, progress, carrier, linked number, history, contents. A quarter of tested shops failed to show a date reliably; a third showed all six. https://baymard.com/research-articles/integrate-tracking-info
- Do not expose a full name and address to anyone holding a tracking number.
- Do not mark "attempted" without evidence.

**Checks.**
1. The first line on the tracking page answers "when", or says plainly that it is unknown.
2. Any status older than its normal interval is flagged with its age.
3. A driver completes a stop with no signal, and it syncs once only.

---

## 15. Events and ticketing

**Users, situation, fear.** Fans under a countdown, group organisers collecting money, and later a crowd at a gate with low battery. Fears: losing seats while typing, fees at the end, fake tickets, being refused entry.

**Deciding screen.** Ticket or seat selection. On the night, the ticket itself.

**Axes.** Stakes 3, Urgency 5 at release and at the door, Density 3, Task 4, Neutral 1, Expert 1, Frequency 2, Regulation 3.

**Must show.** Date with weekday, doors and start time, venue and city; total price with fees; what the seat sees; how many are together; hold time left; age limits; refund and transfer rules; face value or resale.

**Components and awkward states.**
- Seat map: only single seats left, slow device, keyboard and screen reader use. Always pair it with a list.
- Queue: position, honest estimate, what happens on refresh.
- Hold timer: expires during payment. Warn early, allow more time where possible.
- Ticket: brightness, offline, transferred, already scanned.
- Event: postponed, moved, cancelled, support act changed.

**Structure.** Ask group size and date first, then show only what fits. Phone: list of best options first, map second. Desktop: map and list linked. The ticket page is a full-screen code with gate, row and seat.

**Directions.**
- A. Poster: the event's own artwork and type lead; interface stays plain around it.
- B. Calendar: date-led programme in text rows. Suits theatres, cinemas, libraries.
- C. Festival map: stages, times, clashes, personal plan. Suits multi-day events.

**Avoid.** Black and neon for every event including a string quartet; full-page countdown; "Hurry" banners.

**Duties and dark patterns.**
- Usability research found late mandatory fees, prices missing from maps and scattered single seats for groups. https://baymard.com/research-articles/event-ticketing-ux-research-launch
- US: live-event prices must lead with the total. https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions
- US: accessible seats must be sold through the same channels, hours and level of detail, with up to three companions, and without asking for proof of disability. https://www.ada.gov/resources/ticket-sales
- UK: per-booking fees belong in the headline price. https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary
- Never invent scarcity; real scarcity needs a number and a time.

**Checks.**
1. A group of four never opens a section that cannot seat four together without being told.
2. Seats can be bought without touching the map.
3. The ticket opens in flight mode within two taps.

---

## 16. Nonprofit and donation

**Users, situation, fear.** Donors moved by a story or a friend's request; people who need the charity's help; volunteers; grant officers. Fears: the money is wasted, being pestered for years, a scam.

**Deciding screen.** The donation form for donors. For a service charity, "Get help" is equally important and must not sit below fundraising.

**Axes.** Stakes 3 (5 for people seeking help), Urgency 2 (5 in a disaster), Density 2, Task 3, Neutral 1, Expert 1, Frequency 1, Regulation 4.

**Must show.** What the organisation does, where, and for whom, in one sentence; how money is used; legal name and registration number; amount, frequency, fees; how to stop a regular gift; contact with a person.

**Components and awkward states.**
- Amount choice: own amount, currency, tax relief not applicable.
- Frequency: one-off and monthly equally visible, neither slipped in.
- Appeal: target met (what happens to extra money), appeal closed.
- Story: consent, changed names, child's face.
- Receipt: gift in memory, anonymous gift, failed monthly payment.

**Structure.** Phone: short story, sentence of proof, form with few fields. Desktop: form beside the explanation of use. "Get help" fixed in the header, with quick exit where abuse is involved.

**Directions.**
- A. Field report: dated dispatches, maps, documentary photographs with captions.
- B. Open accounts: figures, plain tables, annual results, almost no photographs. Suits sceptical donors.
- C. Neighbourhood noticeboard: events, named volunteers, needs of the week. Suits a small local group.

**Avoid.** Crying child as decoration; hands holding a seedling; "Make a difference" with no object; donation pop-up over a help page.

**Duties and dark patterns.**
- Donors most wanted mission, goals and work. Of tested sites 43% stated the mission on the homepage and 4% explained use of donations; on 17% users could not find where to give. Old study, still a good test. https://www.nngroup.com/articles/donation-usability/
- UK: fundraising platforms that charge fees should make them clear and show a worked example on a 10-pound gift. https://www.fundraisingregulator.org.uk/node/8608 [S]
- No pre-ticked monthly gift, no pre-set platform tip, no shaming when someone declines.

**Checks.**
1. A stranger can say what the charity does and what 20 of any currency pays for, after one screen.
2. Frequency is an explicit choice, repeated beside the final button.
3. A person needing help reaches a phone number or form in one tap from any page.

---

## 17. Portfolio and agency

**Users, situation, fear.** A hiring manager or client with a dozen tabs open, comparing. Their fear: hiring someone who cannot do my kind of work, or who took credit for a team. The owner's fear: looking like everyone else.

**Deciding screen.** The first project page. The home page only has to choose the right project.

**Axes.** Stakes 3, Urgency 2, Density 2, Task 2, Neutral 2, Expert 4, Frequency 1, Regulation 1.

**Must show.** What you do and for whom; 3 to 5 projects chosen for the work you want; your exact role; the problem, limits, decisions, result; how to reach you; availability or location. Agencies add team, process, budget range.

**Components and awkward states.**
- Project entry: confidential work, no metrics, never shipped, team of twenty.
- Image: ugly but honest screens, video that will not load, a very tall page capture.
- Contact: email address as text, form failure.
- New graduate: two projects and no clients. Design for that quantity.

**Structure.** The work decides it: an illustrator needs images edge to edge, a writer needs text, a researcher needs arguments, an engineer needs demos. Phone: captions stay next to images. Desktop: vary scale to show what matters.

**Directions.**
- A. Index: one page of plain text rows with year, client, role; image on demand. Confident, quick.
- B. Monograph: each project art-directed as a chapter, strong captions.
- C. Live bench: working pieces people can touch, with source or notes.

**Avoid.** Giant "I craft digital experiences"; custom cursor, scroll hijack and loading animation; skill percentage bars; phone mock-ups floating at an angle; logo wall with no explanation.

**Duties and dark patterns.**
- Survey of 204 people who hire: they skim, want process and role, and advise 3 to 5 detailed studies rather than polished final screens alone. https://www.nngroup.com/articles/ux-design-portfolios/
- Get permission for client names; credit colleagues; no invented testimonials.
- Automatic movement longer than five seconds beside other content needs a pause, stop or hide control. https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html Respect reduced-motion settings too.

**Checks.**
1. In 30 seconds a visitor can name the person's field, one project and the role played in it.
2. Every project states what others did.
3. The site is usable with animation off, and content appears without waiting for it.

---

## 18. Game and playful consumer app

**Users, situation, fear.** People seeking a pause, a challenge or company; sometimes children, sometimes a parent holding the payment card. Fears: wasted evening, accidental spending, losing progress, being bad in public.

**Deciding screen.** The first minute of play, then the end-of-round screen, where people decide to continue, pay or stop.

**Axes.** Stakes 2 (4 where money or children are involved), Urgency 2, Density 2 (5 for strategy games), Task 2, Neutral 1, Expert 2 rising to 5, Frequency 5, Regulation 3.

**Must show.** What to do next by showing, not telling; the state that affects this decision (health, turns, time); feedback for every action; saved status; real price; age guidance; settings from the first screen.

**Components and awkward states.**
- In-play display: small phone, notch, thumb covering it, colour-blind player.
- Tutorial: skipped, replayed after three months.
- Loss screen: fifth failure running. Tone matters here.
- Shop: real money, purchase pending, restore, refund.
- Connection lost mid-round; progress conflict between devices.

**Structure.** Play fills the screen; controls sit where thumbs rest; menus are shallow. Desktop: keyboard, controller and remapping. Outside play, use plain, legible screens for account, payments and safety: playfulness stops there.

**Directions.**
- A. Toy box: chunky physical objects, springy motion, few words.
- B. Pocket notebook: hand-drawn or paper feel, quiet sound. Suits word and puzzle games.
- C. Arcade cabinet: limited palette, pixel or bold type, instant restart.
- Take the material from the game's own world, then build buttons, sounds and errors from it.

**Avoid.** Purple gradient with bouncing mascot; five currencies; red dots on everything; confetti for opening the app.

**Duties and dark patterns.**
- EU, non-binding principles: show real-money prices, do not mix currencies or force larger bundles than needed, respect withdrawal rights, protect children. https://techinsights.linklaters.com/post/102k6t4/game-changer-eu-introduces-consumer-protection-guidance-for-in-game-virtual-curr
- UK: children's settings start at high privacy, and nudges must not weaken it (guidance under review). https://ico.org.uk/for-organisations/childrens-code-hub/top-tips-for-games-designers-how-to-comply-with-the-children-s-code [S]
- Nothing flashes more than three times a second. https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html [S]
- No streak loss as blackmail, no disguised adverts.

**Checks.**
1. A new player makes a meaningful move within 30 seconds without reading a paragraph.
2. Every purchase shows local currency on the final button.
3. Sound, motion and vibration can each be turned off, and the game remains playable.

---

## 19. Local small business

**Users, situation, fear.** A nearby person on a phone, perhaps in a car park or with a leaking pipe. They want: open, near, does what I need, roughly what price, how to reach. Fears: a wasted trip, an unreliable stranger in the house, a surprise bill.

**Deciding screen.** The first phone screen of the home page. Often it is the only screen seen.

**Axes.** Stakes 2 (4 for trades in the home), Urgency 4, Density 2, Task 4, Neutral 3, Expert 1, Frequency 1 or 2, Regulation 2 (licensed trades higher).

**Must show.** What and where in one line; open now, with today's hours; phone as a link; address with directions; prices or a starting price with what it covers; area served; photos of the real place and people; licence or insurance where relevant.

**Components and awkward states.**
- Hours: holiday, lunch break, seasonal, "by appointment", closed due to illness today.
- Price list: "from", varies on inspection, last updated.
- Contact: call unanswered outside hours. Offer a message and say when the reply comes.
- Reviews: three only, one bad.
- Booking: fully booked; the owner uses a paper diary.

**Structure.** One to five pages. Phone: name, what, open state, call and directions, then proof, prices, questions. Desktop: same content in two columns, not a taller hero. The owner must be able to change hours and prices in minutes; design for neglect.

**Directions.**
- A. Shop sign: lettering and colours taken from the real sign, van or uniform; blunt and big.
- B. Price card: the list is the page. Suits barbers, repairs, laundries.
- C. Workshop portrait: owner, tools, finished jobs with captions. Suits makers and trades.

**Avoid.** Software-startup landing page with three icon features; stock smiling team; "solutions"; chat robot in place of a phone number; blog with one post from 2021.

**Duties and dark patterns.**
- Give phone and email, not only a form; put hours by the number; link the address to a map; answer when you said you would. https://www.nngroup.com/articles/contact-us-pages/
- US: no fake or bought positive reviews, disclose reviews by insiders, and apply any filter equally to good and bad ones. https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers
- UK: "from" prices must include mandatory charges. https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary

**Checks.**
1. On a phone, open state, call and directions are usable without scrolling.
2. Replacing the business name with a rival's would make the page visibly wrong.
3. The page loads usefully on a weak mobile connection, with hours and phone as text.

---

## Unknown domain

Use this when the project fits none of the sections above, or only half fits. The aim is evidence about this subject first, then structure, then looks. Do not start from the nearest familiar template.

### Step 1. Write six plain facts

If a fact is unknown, ask; if nobody can answer, write an assumption and mark it.

1. Who is on the screen, and who else is affected by what they do?
2. What happened in the hour before they arrived?
3. What do they fear getting wrong?
4. How is this done today without the product: paper form, phone call, counter, notebook?
5. Who checks or punishes mistakes: a regulator, a boss, a customer, nobody?
6. Which 20 words do insiders use that outsiders do not? Which of them must outsiders understand?

If two groups give different answers to 1 to 3, there are two interfaces. Score them separately. Never average them.

### Step 2. Score the eight axes

Give each a number and a reason of one line. A score without a reason is a guess. If a score is 3, ask what would push it to 2 or 4; too many 3s means step 1 was vague.

### Step 3. Turn scores into structure

| Axis | Low (1-2) | High (4-5) |
|---|---|---|
| Stakes | act at once, undo afterwards | review step, plain consequences, receipt, record of who did what |
| Urgency | room for story and comparison | answer first, one main action, works on weak signal, no decoration above it |
| Density | one idea per screen, large type | tables, compact rows, frozen headers, saved views |
| Task | several ways in, related items, imagery | one path, progress shown, distractions removed, save and return |
| Neutral | (emotional) fewer words, tested tone, no jokes, no bright success states | (neutral) labels and numbers, no mood-setting |
| Expert | explain terms where they occur, examples, safe defaults | shortcuts, codes, bulk actions, no tours |
| Frequency | recognisable without memory, guidance in place | stable positions, speed, remembered settings, little ornament |
| Regulation | keep it light | fixed wording, dates, versions, consent records, accessibility evidence |

### Step 4. Settle the pairs that fight

- High stakes and high urgency: cut choices, not warnings. Pre-fill what is known, keep one confirmation.
- Emotional and regulated: legal text stays complete but moves next to the question it concerns, in plain words.
- Novice and dense: show a short default view, with the full table one step away.
- Frequent and novice (a new job, a new illness): teach by doing, then let the teaching disappear.
- Browsing and high stakes (a house, a school): let people collect and compare before asking for commitment.

### Step 5. Name the deciding screen

Finish this sentence: "If only one screen could be good, it would be the one where the user decides ___, because a mistake there costs ___." Design it first, at 360px and at desktop width, with real content and its worst normal state.

### Step 6. Find the domain's own objects

- Collect 5 to 10 real artefacts: forms, labels, signs, receipts, notebooks, tools, packaging.
- Write down their order, units, abbreviations, sizes and materials.
- Turn at least two into components (a waybill becomes a timeline, a service sheet becomes a running order). Borrow how the object works, not only its texture.
- List awkward states by asking of each object: missing, late, duplicate, wrong, partly done, cancelled, very long, belongs to someone who has died or left.

### Step 7. Produce three directions that differ in kind

Change at least three of these between directions: what leads (picture, number, text, map, time), page skeleton, density, voice, type character, image source. If only colour and corner radius differ, it is one direction.

For each, write who it suits and why it might fail. Choose by the axes, then check it against the client's real photos and words.

### Step 8. List the cliches and the duties

- Cliches: search for five competitors. Whatever four share without a functional reason is a cliche; whatever four share for a functional reason is a convention, so keep it.
- Duties: search "[activity] + advertising rules / price display / licence / consumer code + [country]". Cite the regulator, not a blog. Always check accessibility, prices, personal data, reviews, children, cancellation.
- Dark patterns: ask what the business gains if the user misunderstands, then design that misunderstanding out.

### Step 9. Write three checks and two swap tests

- Three acceptance checks, each something a person can watch pass or fail.
- Swap test 1: put a different domain's words into the layout. If it still looks natural, the structure is generic.
- Swap test 2: remove colour and logo. If the domain can no longer be guessed, only the skin was adapted.

---

### Worked example: crematorium booking site (UK)

**Facts.** A funeral director books on a weekday, on the phone to a family, with several chapels open in other tabs (assumption). A bereaved relative books rarely, perhaps once in life, a few days after a death. Today it is done by phone, email and a paper form (assumption). Fears: wrong time or name, a service cut short, an unexpected charge, saying the wrong thing.

Two groups, so two interfaces.

| Axis | Family | Funeral director | Reason |
|---|---|---|---|
| Stakes | 5 | 5 | the ceremony cannot be repeated |
| Urgency | 3 | 4 | days, not minutes; slots go |
| Density | 1 | 4 | one question at a time, versus many chapels and dates |
| Task | 4 | 5 | they came to arrange something |
| Neutral | 1 | 3 | grief, versus respectful routine |
| Expert | 1 | 5 | first time, versus weekly work |
| Frequency | 1 | 5 | |
| Regulation | 4 | 4 | price display and statutory paperwork |

**Axes to structure.**
- Family: phone number always visible, prices before any form, short pages, save and return, nothing celebratory on completion.
- Director: week grid by chapel, held slots, repeat details, outstanding paperwork list, print view.
- Shared rule: the name of the person who died heads every page and message about that booking.

**Deciding screen.** Choice of service time: "Thursday 14 January, 11:20, Oak Chapel, 40 minutes including arriving and leaving." The mistake it prevents is a family arriving for a slot that is too short.

**Must show.** Service types and full prices; what is included; exact usable minutes; chapel capacity and step-free access; what happens to ashes; how to change the time; a person to call.

**Objects and components.**
- Service sheet becomes a running order with minutes: entry, music, readings, committal. It warns when the total exceeds the slot.
- Chapel diary becomes the week grid.
- Ashes instruction becomes a clear choice that may be "decide later".
- Awkward states: papers late, music file missing, larger coffin, family disagreement, booking for a baby, webcast fails, the slot is moved by the crematorium.

**Three directions.**
- A. Order of service: centred, printed-card proportions, one serif, generous paper-like margins. Suits families; too slow for directors.
- B. The grounds: photographs of the actual paths, trees and chapel doors through the seasons, with a walking map. Suits families deciding where; needs honest photography.
- C. Diary: plain timetable, small type, strong dates, no imagery. Suits directors; cold for families.
- Decision: B for public pages, C behind the director login. The two share type and wording, not layout.

**Voice.** DWP research with people handling a death favours direct words ("died"), short text, saying what happens next, and not assuming how someone feels. https://dwpdigital.blog.gov.uk/2020/02/06/designing-content-for-people-dealing-with-a-death/ Button: "Ask for this time", not "Book now". Confirmation: "We have held Thursday 14 January at 11:20", with no tick animation.

**Cliches.** Doves, sunset, lilac gradient, candles, "celebrating life" on every heading.

**Duties.** UK crematorium operators must publish prices for standard attended, reduced-fee attended and unattended services, saying what is included, the permitted time and overrun charges. Online, the guidance asks for a "Price Information" document reached by one homepage link. https://www.gov.uk/government/publications/working-with-the-funerals-market-investigation-order/funeral-directors-and-crematorium-operators-guidance Publish the same figures as normal page text too, since a PDF alone is hard on a phone. Statutory cremation forms: check current rules (UNVERIFIED).

**Dark patterns to refuse.** Presenting the cheapest option as shameful, pre-selected extras, countdown on a held slot, remarketing adverts to mourners.

**Checks.**
1. All three service prices and their usable minutes are reached in one tap from the homepage and before any personal question.
2. Adding music and readings that exceed the slot produces a warning with the number of minutes over.
3. A director moves a booking to another day by keyboard, and the family's message states old and new times and the name of the person who died.

---

### Contrast: beekeeping supply cooperative, in brief

Same method, opposite result.

- **Facts.** Members are knowledgeable, buy in bulk by season, and also own the business. Fears: frames that do not fit the hive type, stock arriving after the swarm season, unfair share-out.
- **Axes.** Stakes 2, Urgency 3 (5 in spring), Density 4, Task 4, Neutral 3, Expert 4, Frequency 2, Regulation 2.
- **Deciding screen.** The seasonal order sheet, filtered by the member's own hive type, with a compatibility column.
- **Own objects.** Hive record card, seasonal calendar, group-order sheet with minimum quantity.
- **Awkward states.** Minimum not reached, queen bees that cannot be posted in cold weather, member and non-member price, item shared between two members.
- **Directions.** A: printed trade catalogue with part numbers and exploded drawings. B: season calendar, where the month decides what is shown. C: members' hall, with the group order's progress, meeting notes and swaps.
- **Cliches.** Honeycomb hexagon grid, dripping honey, cartoon bee, yellow and black everywhere.
- **Check.** A member with a named hive type cannot add an incompatible frame without seeing a plain warning.

Laid side by side, the two sites share almost nothing: one is slow, sparse and led by time and place; the other is dense, seasonal and led by a table. That gap is the goal.

---

## Limits of these notes

- Axis scores, directions, cliches and checks are design judgement, not measured results.
- Baymard and NN/g figures come from public articles. Several NN/g studies are old (blogs 2005, donations around 2009).
- Legal references were gathered in December 2026 for the UK, EU, US and India only, and unevenly. Other countries are not covered.
- Refused automated fetch (not bypassed): Educause, MeasuringU, the ICO games page, the Fundraising Regulator, Taylor Wessing (403), Bird & Bird (402), a European Commission page on game currencies (429), PubMed Central (browser check). Items from these sites were replaced, dropped, or marked `[S]`.
- Not found in open sources: solid public research on internal admin tools, driver apps, and property search outside hotel studies.

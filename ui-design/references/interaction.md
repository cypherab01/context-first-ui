# Interaction rules

How things behave. A screen that looks right and behaves badly is a bad design.

Contents: 1 Seven questions · 2 Controls · 3 Forms · 4 Errors · 5 Undo, confirm, commit · 6 Feedback and waiting · 7 States every screen needs · 8 Navigation · 9 Search, filter, sort · 10 Lists and tables · 11 Dialogs and overlays · 12 Phone and touch · 13 All-day tools

Read 1, 5, 6, 7 and 12 always; the others when the screen has that part.

## 1. Seven questions

At any moment the screen itself must answer: Where am I? What can I do here? How do I do it? What just happened? What does it mean? Am I done? How do I get back? Walk the main path and ask all seven at each step; the unanswered one is the defect.

- Follow conventions for structure, navigation, search, cart, login, forms. People spend their time on other sites. Break one only when the new way is clearly better for these people, and then completely.
- What can be acted on looks like it, without hovering. What cannot, does not: no lifting cards that are not links, no underlined text that is not a link.
- Links go somewhere, buttons do something.
- Different consequences look different and sit apart. Archive is not beside Delete; Save is not beside Discard.
- Organize by what people do ("change my trip"), not by the database or the departments.

## 2. Controls

| Need | Use | Not |
|---|---|---|
| One of 2 to 6, needs understanding | radio buttons, or cards with radios | dropdown |
| One of many known values | select, or combobox with typing from about 15 | radio list of 40 |
| Several of a few | checkboxes | multi-select box |
| On or off, takes effect at once | switch with a fixed label and visible state | button whose label flips |
| Yes or no inside a form that is submitted | checkbox | switch |
| Small number | stepper with minus, field, plus | bare field plus error |
| Range where the extent matters | slider with the value shown and typing allowed | slider alone for exact values |
| Known date (birthday) | three fields or one typed field | calendar |
| Date to plan | calendar with prices or availability on it | three dropdowns |
| Choosing by look | pictures of the result | names of styles |
| Read-only value | plain text | disabled field |
| Common action with rarer variants | split button | dialog each time |

- Prefer native elements; restyle lightly. A custom select must match native keyboard and screen-reader behavior, so avoid building one.
- Every control has rest, hover, focus, pressed, disabled, busy, and where relevant selected and error states. Selected uses at least two differences.
- In a long list people use again (payee, airport, project), their own 4 to 6 recent or usual choices come first, then all.
- Say why something is unavailable, near it. Prefer an enabled button that explains what is missing over a dead grey one.
- A choice acts at once when the effect is visible and easy to undo; it waits for a button when several choices belong together.

## 3. Forms

- First ask whether the form, or the field, can go. Never ask what you know, can derive or do not need yet. Let people use the thing before they register.
- Label above the field, always visible. Placeholder is not a label and not a hint. Help text sits between label and field or directly below, never in a tooltip.
- One column. Field width hints at the length of the answer.
- Mark the rarer kind: "(optional)" when most are required.
- **Accept any sensible format** and convert it: spaces in card numbers, +977 or 0 in front, "14 mar". Echo the interpretation when it could be wrong. If one format is truly required, say so before typing.
- Do not mask, block or rewrite while someone types; tidy up when they leave the field. If a value was changed or cut to a limit, say so beside it ("Only 6 left, so we set 6"). For money, people or doses, ask instead of changing.
- Names: one "full name" field unless a legal document needs parts; accept one letter, hyphens, spaces, all scripts. Addresses: do not force a state or postcode where none exists.
- Right keyboard and autofill: `type`, `inputmode`, `autocomplete`. Allow paste everywhere. Numbers are a text field with `inputmode="numeric"`, not `type="number"`; unit or currency stands outside the box and in the label.
- One-time code: one field, never six boxes; accept spaces; "Send a new code" beside it. Password: one field with a Show button, no "confirm password", few rules stated first.
- Do not preselect answers to real questions; people skip past them. (A product page may open on one available variant, since something has to be shown.) Offer "None of these" or "I do not know" where that can be true.
- Never cut input with `maxlength`; pasted text is trimmed silently. Let it run over and say by how much.
- Good defaults that serve the person. Nothing pre-ticked that costs money or shares data.
- Group long forms with headings. One question per page when stakes are high, use is rare, or answers decide what comes next; otherwise one page.
- Multi-step: name the steps when their number is fixed (checkout); where answers change the route, a reliable count or nothing. Allow going back without loss, save as they go, end with a review page with a "change" link per answer.
- Never make people carry something from one screen to the next. Show it again.
- Button directly after the last field, saying what happens: "Pay £38.00", "Send application". Not "Submit".
- When a question can wait, let people skip it, say so at the field ("You can add this later in Trip details"), and show there what is still open.
- Do the housekeeping before the reward: email for the receipt comes before the success page.

## 4. Errors

- Best: impossible (bounded control). Next: harmless (accept it). Next: noticed at once. Last: a message.
- When to check: in checkouts, sign-ups and tools, on leaving a field and never while typing the first time; once wrong, re-check on every key so the message goes as soon as it is right. In public services and for people unsure of forms, only when they press Continue, because early messages interrupt and confuse. Password rules show from the start and tick off live.
- On submit with errors: summary at the top that takes focus and links to each field, plus the same words at each field. Put "Error:" in the page title. Keep everything typed, right or wrong. Turn off the browser's own bubbles (`novalidate`).
- Message = what is wrong + how to fix it, in plain words. "Enter the date you want to travel", not "Invalid input". No blame, no "oops", no codes alone. Where one action fixes it, put that action in the message: "Use another card", "See Sunday instead".
- Format can be right and the value absurd: 10 times the usual amount, return before departure, birth year 2031. Ask, and show the likely intention.
- System failures: what failed, what was kept, whether money moved, what to do next, how to reach a person.
- Errors never vanish by themselves.

## 5. Undo, confirm, commit

- Reversible: do it at once, show it, offer Undo. No "Are you sure?".
- Hard to reverse: name the object and the consequence, use verbs on both buttons ("Delete 3 invoices" / "Keep them"), make the two look different.
- Messages and emails: hold them a few seconds after Send with a visible Undo.
- Irreversible or costly (payment, bet, booking, submission): a review of exact details as part of the page, then one clear commit. Never an optimistic "done": show "sending", then the confirmed result.
- Confirmations catch slips, not wrong decisions; people approve what they expect. So make the target visible at the moment of action and keep a way back.
- Delete means move to a place it can be fetched from, with a stated time limit.
- Repeated clicks are safe: the button goes busy, the request happens once. The result page has its own address that still works when reopened, and Back from it does not repeat the act.
- Interruptions are normal. Keep drafts, position and choices; after a session timeout return to the same place with the same data.

## 6. Feedback and waiting

| Wait | Show |
|---|---|
| under 0.1 s | the result |
| up to 1 s | the control reacts at once (pressed, busy) |
| 1 to 10 s | skeleton in final positions or progress with words |
| over 10 s | steps, time left (give a range), let them leave and come back, cancel |

- Every action has a visible result, near where it was made, naming the thing it concerns.
- Rank signals. Quiet and in place for ordinary success; strong only when the person must act. Do not announce that all is normal.
- Toasts only for things nobody needs to re-read. A toast may carry Undo if undo is also available elsewhere (history, trash, on the object).
- Show state on the object: unread, paid, offline, syncing, 2 of 5 done.
- Say when data is old, estimated, partial or offline ("3 of 5 accounts loaded"). Never show "empty" while loading or after a failure, and never a total with parts silently missing.
- Avoid modes. If the screen is in one (editing, test data, acting for a customer, alerts muted), say so in words the whole time, change the frame visibly, and put the way out beside it.
- Real waits get real steps. No fake progress.

## 7. States every screen needs

Before calling a screen done, build or decide each one that can happen:

- **Empty**: first time (say what will be here and give the first action; leave out tabs, filters, search, counts and the second create button until there is something to work on), and after filtering (say which filter, offer to clear it)
- **Loading**, **slow**, **offline**
- **One item, normal, far too many** (1, 12, 800)
- **Long and short content**: 2-letter name, 60-letter name, long German word, missing photo, zero price, text at 200%
- **Partly done**: some succeeded, some failed
- **Error** in one part while the rest works
- **No permission**, **signed out**, **expired**
- **Changed under your feet**: price rose, sold out, edited by someone else
- **Trouble for everyone** (outage, strike, delay, closure): status, what happens next, the options, time of last update, on the home page and inside the affected flow. Promotions step back.
- **Success**, including what happens next and when. Tickets, receipts, forms and official pages also get a print style

## 8. Navigation

- Few top-level names, in the words of the users, that do not overlap. Test: could someone say which one holds X without opening them?
- Same place, same order, same look on every page. Current place marked with two differences. Page title matches the link that led there.
- Any page can be the first one seen: whose site, what page, where next.
- Difficulty per click matters, not the count. Each choice should be obvious.
- Top bar for a handful of sections; side list when there are many or long names. Breadcrumbs from three levels down.
- Phone: visible bottom tabs for up to five main places in an app; a button labelled "Menu" for the rest. Hidden menus are for rare things.
- During checkout, application or payment: only logo, help and a way out.
- Back always works and restores scroll, filters and input. Filters, tabs and pages have their own URL.
- In collections people work through (articles, results, jobs), visited links get their own readable color.
- Dead ends (404, no results, end of article) offer a next step.

## 9. Search, filter, sort

- A visible field where the collection is large, labelled "Search". Suggest while typing, forgive spelling, know synonyms, show recent searches.
- No results: say what was searched, suggest the nearest, offer to drop a filter.
- Filters: labelled button at the top on phones with the count of active filters; panel at the side on wide screens. Show result counts, all options from the start, several choices per visit. Apply at once if results come within a second; in a phone panel use one button with the count ("Show 42 results"). Active filters stay visible as removable chips above the results.
- Sort wording says the result: "Cheapest first", not "Price ascending", and the screen obeys it: the cheapest is the first thing listed, also when results are grouped (order the groups too, or drop them). Say what the default order is, and if anything is paid placement, label it.
- Update results without losing the place.

## 10. Lists and tables

- The row carries what decides the choice, in the same order each time; the rest is on the detail.
- Paging or "Show more" with a count, for anything people compare, return to or need to finish. Endless scrolling only for feeds, never with a footer.
- Wide data on phones: keep the table and scroll it inside its own box with the first column fixed when comparing matters; otherwise turn each row into a labelled block with the deciding value large.
- Sticky header on long tables. Row actions visible, or at least one visible menu button. Bulk selection with checkboxes and a count; say whether "all" means this page or all 1,240. Sorting works on all rows, not the visible page.
- Never shift rows or columns while someone is aiming.

## 11. Dialogs and overlays

- Do it in the page if possible. Then a side panel (keeps context), then a dialog (a short, separate decision), then a new page (long or linkable).
- `<dialog>` with focus moved in, kept in, and returned; Escape and a visible close; closing means cancel. Escape, Back, Enter and a click outside never throw away typed text: keep the draft or ask. Never a dialog on a dialog.
- Title says the task; buttons are verbs. Primary at the end of the reading line, the same side everywhere.
- Nothing opens by itself on arrival.

## 12. Phone and touch

- Targets 44 to 48px with 8px between them; 24px is the floor, not the goal. The whole row is tappable, not just the text.
- Main action within reach, pinned when the page is long, never covering content or fields.
- No information behind hover. No action behind a gesture alone. A drag always has a button alternative.
- Cut the edge item off to show that a row scrolls.
- Everything the desktop can do, the phone can do.
- Test at 360 wide, with one hand, with the keyboard open, on slow data.

## 13. All-day tools

- Selection in one pane drives the next; no page hop for a two-second change.
- Edits save themselves and say so ("Saved 14:02"); an incomplete record can be saved too, marked as incomplete in the list. Keep a deliberate button for publishing, billing and permissions, and never mix both kinds in one form.
- Keyboard for everything frequent, shown in menus and tooltips. Single-letter shortcuts only while their list has focus, or switchable. Bulk edit. Remember columns, filters, widths.
- Run the command with the last settings; configuration is a separate route.
- Frequent things in view, daily things one step away, rare or dangerous things deeper.
- Show several items at once and what changed since the last visit.

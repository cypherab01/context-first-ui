# Reading the context

The same rules give a dense trading desk and a one-question-per-page tax form. What differs is the context. Work through this file before choosing a look; its answers decide density, structure, tone and which rules in the other files weigh most.

Contents: 1 Brief · 2 Person · 3 Posture · 4 Eight axes · 5 From axes to design · 6 Scenario and objects · 7 Unknown domain

Read all of it once for a new product; sections 1 and 6 for a new screen.

## 1. Brief (write it, about ten lines)

Look in the codebase, README, copy, issues, existing screens and analytics events first. Fill the rest with a best guess marked **assumed**.

```
Product:      what it is, in a sentence a stranger would understand
Person:       one primary person, described by behavior and situation
Situation:    where, on what device, how rushed, how often, what just happened before
Others:       who else decides, pays, approves, receives or answers, and what each needs on screen
Wants:        3 end goals ("know the full price before I choose")
Fears:        what would make them stop or regret it
Main job:     the one thing that must go well, and the screen where it is decided
Business:     what the owner needs from it
Success:      what would be different when this works
Limits:       stack, brand, languages, law, content that exists and content that does not
Assumed:      each guess, tagged high or low risk
```

Ask the owner only about guesses that are **both** high risk and would change the design, three questions at most. State the others and go on. **Country unknown** and it matters (law, address, money, date, script)? Take it from language, names, currency or domain in the brief; if nothing points anywhere, use neutral formats, keep the country-specific parts in one place, and say so.

If the request names a solution ("add a filter bar"), find the need behind it ("cannot find the right one among 200") and check that the solution serves it. Build what was asked; mention a better fit in one line.

## 2. Person

- **One primary person per interface.** Serving three at once pleases nobody. Pick by elimination: whom would no other person's design satisfy, while a design for them annoys nobody? Often that is the most constrained user, not the largest group.
- Describe behavior, not demographics. Include age or place only when it changes the design (eyesight, script, device, connection).
- Separate the person's goals from the employer's. A clerk wants to feel competent and finish by five; "process invoices efficiently" belongs to the company.
- Rate two skills separately: with technology, and with the subject. Someone fluent with apps can still not know what "layover protection" means.
- Say who it is not for, and who might misuse it.
- Two groups with clashing needs (customers and staff) get separate interfaces over the same data.
- A public service cannot choose its users. There the primary person is the one who will find it hardest.

## 3. Posture

Posture is how much attention the product gets, and it sets density, control size and color strength more than taste does. Decide by two questions: is it the main work or a side job, and how long is it on screen?

| | All-day tool | Brief visit | Browse and buy | Read |
|---|---|---|---|---|
| Examples | CRM, trading, dispatch, editor | booking a ticket, paying a fine, settings, most phone use | shop, listings, travel inspiration | news, docs, blog |
| Design for | people past the beginner stage | first-timers and people who forgot | people comparing, half decided | people who came for the text |
| Density | high, many objects in view | low, one job in view | medium, picture led | low, text led |
| Controls | compact, close, stable positions | large, worded, few | obvious next step, quiet filters | nearly none |
| Color | muted, small accents; loud color tires within weeks | stronger contrast and weight, quick orientation | product supplies the color | ink and paper |
| Labels | short, icons allowed once learned | full words, verb plus object, no unexplained icons | plain, with prices | headings that say something |
| Structure | about 3 panes, edit in place, no page hopping | one view, one path | grid or list to detail to checkout | one column, 45 to 75 characters |
| Input | keyboard shortcuts, bulk actions, drag as an extra | few fields, big targets | filters, save, compare | search, table of contents |
| Help | tooltips, shortcut hints | written into the page | at the point of doubt | none |

- Set one posture for the product, then set it again per part: a dialog, a date picker or a settings page is a brief visit even inside an all-day tool.
- One person's brief visit is another's all-day tool (customer and support agent). That is another reason for separate interfaces.
- Phone: full-screen frame, brief-visit density and wording.
- Most people stay in the middle: neither new nor expert. In tools, design for them; get beginners through quickly with help that disappears and can be reopened; leave experts fast routes. In brief-visit products, design for the first visit every time.

## 4. Eight axes

Score 1 to 5 with one reason each. Do not average them; the extremes are what matter.

| Axis | 1 | 5 |
|---|---|---|
| Stakes | harmless if wrong | money, health, legal status, safety |
| Urgency | whenever | seconds count, or a deadline |
| Density | one fact at a time | dozens of values compared at once |
| Task or browse | wandering, discovering | one job, then leave |
| Emotion | neutral, functional | desire, grief, fear, excitement |
| Expertise | first time ever | trained, daily |
| Frequency | once in years | many times a day |
| Regulation | none | law dictates content and flow |

## 5. From axes to design

| When | Then |
|---|---|
| Stakes high | Show totals and consequences before commitment. Review page with exact details. No instant "success" before the server confirms. Undo where possible, a real barrier where not. Calm look, no jokes. |
| Stakes low | Act at once and offer undo. Skip confirmations. Allow play. |
| Urgency high | One path, no promotions, large primary action, status at the top, works on a bad connection. Under stress people see only what is in front of them. |
| Urgency low | Room for discovery, comparison, saving for later. |
| Density high | Compact rows, tabular numerals, quiet chrome, sorting and filtering, sticky headers. Group by space and thin rules, not cards. |
| Density low | Larger type, generous space, one idea per screen. |
| Task | Show the task on the first screen. Cut navigation during it. Show progress and what remains. |
| Browse | Lead with content, several ways in, easy return to the same place in the list, visible stopping points. |
| Emotion high | Type, image and pace carry the mood. For grief, illness or debt: quiet, plain, slow, no cheer. For desire: the object, large. |
| Emotion low | The design should go unnoticed. |
| Novice | Words over icons, explain terms in place, sensible defaults, few choices, examples. |
| Expert | Shortcuts, bulk edit, customization, no tutorials in the way. |
| Rare use | Assume everything was forgotten. Steps in order, save and return, a clear end. |
| Daily use | Stable positions, remembered settings, less color, fewer clicks on the common path. |
| Regulated | Find the actual rule for the country before designing. Required text gets normal styling, not grey 10px. |

Two extremes together often name the design: **stakes 5 + rare** gives a question-per-page service; **density 5 + daily** gives a quiet, tight tool; **emotion 5 + browse** gives image-led pages; **urgency 5 + density 5** gives a live board.

## 6. Scenario and objects

Before layout, and in text only:

1. **Scenario.** Five to eight steps of the person reaching the goal with an ideal version of the product. No widgets named. Include where they are and what interrupts them. If it were magic, how short would it be?
2. **Needs** from the scenario as action + object + context: "compare (action) fares with bag fees included (object) while on the phone to a brother (context)".
3. **Objects and their attributes**: fare, flight, bag rule, passenger. Mark which attributes decide the choice; those go on the list row, the rest go on the detail.
4. **What must be seen together** to decide. Put it together.
5. **Main path**, step by step. Remove each step the system could do itself. Best design effort goes here.
6. **What if**, in this order: common variants, rare but necessary tasks, edge cases. Edge cases must work but must not shape the main screen.


## 7. Unknown domain

No file in `domains/` fits? Do not borrow the nearest one's look.

1. Score the eight axes. Read the rows above that hit 1, 4 or 5.
2. Find the **deciding screen**: where does the person commit, and what would they need to see to commit without regret?
3. Name the **fear**, then the piece of information that answers it. Put that information next to the action.
4. Look at how the trade already displays its facts on paper, boards or labels.
5. Look at three sites the audience already uses, in any field, for conventions they will expect. Do not copy a direct competitor's look.
6. List duties: law, safety, minors, money, privacy, accessibility. Check the ones that apply in that country.
7. Write three acceptance checks that only make sense for this domain, and test against them at the end.

---
name: ui-design
description: Design and build interfaces that look made by a person for this one project, with layout, density, tone and components derived from the domain (travel booking, shop, government service, betting, bank, clinic, dashboard, admin tool, docs, blog, local business or anything else). Use this whenever the work produces or changes something people see or click - a new website, landing page, app screen, component, form, table, checkout, dashboard, email or prototype, in HTML, CSS, React, Vue, Svelte, Tailwind or any other stack - and whenever someone says a page looks generic, AI-made, ugly, cluttered, confusing or "off", asks for a redesign, a UI or UX review, better spacing, colors, typography or mobile layout, or asks to build a feature that has a user interface even if design is never mentioned.
---

# UI design

Goal: an interface that does its job for one real person in one real situation, and that could not be mistaken for any other project's.

Three failures to avoid. **Wrong**: hard to use, inaccessible, dishonest. **Generic**: correct, yet the average of everything seen before. **Cold**: correct and clever, yet nobody would want it. The rules prevent the first. Only decisions taken from the subject prevent the second, and only care for how it feels prevents the third.

## How much of this to use

| Work | Do |
|---|---|
| Small change in an existing interface | Read `DESIGN.md` and neighboring components, follow them, build, look, done. No new direction. |
| New screen in an existing product | Steps 1, 4, 5, 6. Existing tokens and components first. |
| New product, site or prototype | All steps. |
| Redesign or "it looks generic" | Capture the present state, then all steps. Keep what users have learned unless there is a clear gain. |
| Review | `references/review.md`. |

The project's own conventions outrank this skill's preferences. Accessibility and honesty do not give way.

## 1. Understand

Look before asking: README, routes, components, copy, content, data shapes, analytics events, `DESIGN.md`. Then read `references/context.md` and write the short brief it describes: one person, situation, main job, fears, posture, the axes at their extremes.

Read the matching file in `references/domains/` (see `references/domains/INDEX.md`). It lists what must be visible, awkward states, legal points and several possible directions. No match: section 7 of `context.md`. The domain file gives needs, not a look.

Ask the owner only what is risky to guess and would change the design. State the other assumptions and go on.

## 2. Choose a direction

For anything new, read `references/direction.md`. Collect material from the subject, draft three directions that differ in **structure**, drop the obvious one, choose for the reader.

Say the chosen direction in two or three sentences before building, with what it gives up. If the owner is present and the project is large, let them react here; it is the cheapest moment.

## 3. Commit

Copy `assets/DESIGN.template.md` to the project root as `DESIGN.md`, fill in what is decided, and put the values into tokens (CSS custom properties, theme file or the stack's equivalent). From here on every color, size, space, radius and shadow comes from a token. This is what keeps the tenth screen looking like the first.

## 4. Structure

- Write each screen as one ordered list of content, most important first. That is the phone layout and the reading order.
- Put together what is needed together for a decision. Put the answer to the fear next to the action.
- Decide the main path completely, including review, success and failure, before secondary pages.
- Use real or believable content from the start. Layouts made around placeholder text fail when the text arrives.
- List the states each screen can be in (`references/interaction.md`, section 7).

## 5. Build

Read what the work needs; each file says at the top which sections are for every screen.

| File | Read |
|---|---|
| `references/visual.md`, `references/interaction.md` | for every new screen |
| `references/words-and-trust.md` | before writing copy, or anything that sells, collects data or takes money |
| `references/platform.md` | before the first CSS of a new project |
| `references/patterns.md` | when unsure how to organize, lay out or navigate |
| `references/accessibility.md` | forms, custom controls, public services |

- Start with the deciding screen, not the header or the home page hero. The frame follows from the content.
- Structure and spacing in greyscale first, then color where it has a job.
- Semantic HTML, native controls, one component per job, states included.
- Phone and wide screen together, not one after the other.
- Work in the project's stack and with its components. Do not add a UI library or a font service unasked.
- Never ship controls that do nothing, invented proof, or a promise the product does not keep. A link to a page nobody asked for yet: leave it out, or send it to one plain "not built yet" page and list it in the report.

## 6. Look, then fix

Follow `references/review.md`. In short: render, open the screenshots, find the three worst faults, fix, repeat, at least twice.

```bash
node <this skill>/scripts/inspect-page.mjs <url or file> --out design-shots     # what is really on screen
node <this skill>/scripts/check-tokens.mjs <source folder>                       # values outside the tokens, signs of generic design
```

They need Node (22+ for the first) and Chrome, and install nothing. For states behind clicks: `--click "#a ;; .b"`; for timed or live ones: `--js "code"`. They find measurable faults only; a clean run has passed pages with visibly broken rows. Whether it looks right is yours to judge from the pictures.

`design-shots` is scratch output: put it outside the project or in an ignored folder.

## 7. Finish

Done means:

- [ ] The person in the brief can finish the main job on a phone, and every likely state is handled
- [ ] Both scripts run without errors, or each remaining one has a reason
- [ ] The domain's acceptance checks pass
- [ ] Swap test: with another company's name on it, something would feel wrong
- [ ] The first screen makes the person feel what the brief intended
- [ ] No tell from `direction.md` without a reason in `DESIGN.md`
- [ ] Nothing invented is presented as fact; gaps are marked
- [ ] `DESIGN.md` matches what was built

Report briefly: the direction and why, what was checked and seen, assumptions, what the owner must supply (photos, prices, legal text), and what is still weak. If something was not rendered or not verified, say that.

## The rules that matter most

1. One person, one main job, one leader per screen.
2. Context decides density and tone; taste comes after.
3. Quieten the rest before making the hero louder.
4. Inside a group tighter than between groups.
5. Every edge, size, color and gap comes from a system; every exception is deliberate and obvious.
6. Show what is needed for the decision, where the decision is made. Full price, real limits.
7. Accept what people type. Keep what they typed.
8. Reversible: act and offer undo. Irreversible: show exact details, then commit once.
9. Words are plain, specific and true.
10. Color is never the only signal; text passes contrast; everything works by keyboard and thumb.
11. Boldness in one place, and there truly bold. Calm is not the same as grey: people should feel something.

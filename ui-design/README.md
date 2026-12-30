# ui-design

A Claude skill that designs and builds interfaces from the context of each project. A tax form, a flight search and a betting page come out with different structure, density, tone and components, not one template in three colors.

To install, update or unlink it, see the README at the top of the [repository](https://github.com/cypherab01/context-first-ui).

## Use

Ask as usual: "build the booking page for our guesthouse", "this dashboard looks generic, fix it", "review the checkout". It helps to say who uses it, where, and what must go well. Real text, photos and prices make the biggest difference.

In each project it writes a `DESIGN.md` with the decisions. Keep that file in the repository; it is what keeps later screens consistent.

## What is inside

| Path | What |
|---|---|
| `SKILL.md` | the workflow, always read |
| `references/context.md` | who, situation, posture, eight axes, unknown domains |
| `references/direction.md` | finding a look that belongs to the project, signs of generic design |
| `references/visual.md` | hierarchy, space, type, color, depth, with numbers |
| `references/interaction.md` | controls, forms, errors, feedback, states, navigation |
| `references/patterns.md` | which layout or navigation pattern when |
| `references/platform.md` | modern CSS, fonts, loading speed, layout stability |
| `references/words-and-trust.md` | copy, honesty, dark patterns |
| `references/accessibility.md` | WCAG 2.2 AA in practice |
| `references/review.md` | how to look at the result and fix it |
| `references/domains/` | one file per kind of project |
| `scripts/inspect-page.mjs` | renders a page, takes screenshots, measures contrast, overflow, targets, focus |
| `scripts/check-tokens.mjs` | finds values outside the design tokens and signs of generic design |
| `evals/` | test briefs |

The scripts need Node (22 or newer for `inspect-page`) and Chrome, Chromium or Edge. Nothing to install. Without them the skill still works, with less checking.

## Limits

- It cannot supply photos, brand facts or legal advice. It marks what is missing.
- Legal notes in the domain files were gathered in December 2026 and cover few countries. Check them for yours.
- An automated look is not a test with real users.

## Sources

Rules are in our own words. They draw on WCAG 2.2, public design systems, usability research linked in the domain files, and these books, which are worth buying:

- *About Face*, Alan Cooper, Robert Reimann, David Cronin, Christopher Noessel
- *Atomic Design*, Brad Frost
- *The Design of Everyday Things*, Don Norman
- *Don't Make Me Think*, Steve Krug
- *Just Enough Research*, Erika Hall
- *Laws of UX*, Jon Yablonski
- *Lean UX*, Jeff Gothelf with Josh Seiden
- *The Non-Designer's Design Book*, Robin Williams
- *Refactoring UI*, Adam Wathan and Steve Schoger

No text from the books is included, and their authors have no part in this project. Parts of the form and error guidance are based on the GOV.UK Design System, © Crown copyright, used under the Open Government Licence v3.0.

## License

MIT, see `LICENSE`.

## Changing it

When a result looks off, write down what was wrong and why, and add the rule to the file where it belongs, or sharpen the rule that failed. Rules that explain themselves work better than prohibitions. Then run the briefs in `evals/` again and compare. Note the change in `CHANGELOG.md`. To send it back, see `CONTRIBUTING.md` in the repository.

# ui-design

A Claude skill that designs and builds interfaces from the context of each project. A tax form, a flight search and a betting page come out with different structure, density, tone and components, not one template in three colors.

## Install

For all your projects:

```bash
git clone https://github.com/cypherab01/ui-ux-skills-with-books-reference.git ~/.claude/skills/ui-design
```

For one project only, clone into `.claude/skills/ui-design` inside that project.

To keep the folder somewhere else, for example because you edit the skill, clone it there and link it. Run this inside the cloned folder:

```bash
mkdir -p ~/.claude/skills && ln -sn "$PWD" ~/.claude/skills/ui-design
```

The link breaks if you move or rename the folder. Unlink, then link again from the new place.

Start a new Claude Code session afterwards. The skill loads by itself when the work involves an interface, or on request with `/ui-design`.

## Update

```bash
git -C ~/.claude/skills/ui-design pull
```

## Unlink or remove

First see which kind of install you have:

```bash
ls -ld ~/.claude/skills/ui-design
```

**The line ends with `-> /some/folder`: it is a link.** This removes only the link. The folder and your changes stay.

```bash
unlink ~/.claude/skills/ui-design
```

To turn the skill on again, run the link command from Install.

**There is no `->`: it is the cloned folder itself.** Removing it deletes any changes you have not pushed. Check for them first:

```bash
git -C ~/.claude/skills/ui-design status -sb
```

If it shows only a line like `## main...origin/main`, without `ahead` and with no files below it, nothing is lost:

```bash
rm -rf ~/.claude/skills/ui-design
```

Start a new Claude Code session afterwards. Any `DESIGN.md` the skill wrote in your projects stays there.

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

Written from notes on nine books about interface, interaction and visual design, from WCAG 2.2 and from public design systems and research. Rules are in our own words. Parts of the form and error guidance are based on the GOV.UK Design System, © Crown copyright, used under the Open Government Licence v3.0.

## Changing it

When a result looks off, write down what was wrong and why, and add the rule to the file where it belongs, or sharpen the rule that failed. Rules that explain themselves work better than prohibitions. Then run the briefs in `evals/` again and compare. Note the change in `CHANGELOG.md`.

# Context-first UI

A Claude skill that designs and builds interfaces from the context of each project. A tax form, a flight search and a betting page come out with different structure, density, tone and components, not one template in three colors.

## Install

Clone the repository somewhere you will keep it, then link the skill folder:

```bash
git clone https://github.com/cypherab01/context-first-ui.git ~/context-first-ui
```

```bash
mkdir -p ~/.claude/skills && ln -sn ~/context-first-ui/ui-design ~/.claude/skills/ui-design
```

Start a new Claude Code session. The skill loads by itself when the work involves an interface, or on request with `/ui-design`. How to get good results from it: [ui-design/README.md](ui-design/README.md).

- **One project only:** link into `.claude/skills/ui-design` inside that project instead.
- **No links, for example on Windows:** copy the `ui-design` folder to `.claude/skills/ui-design` in your home folder. Copy it again after each update.
- **Moved the folder?** The link breaks. Unlink, then link again from the new place.

## Update

```bash
git -C ~/context-first-ui pull
```

## Unlink

This removes only the link. The folder and your changes stay.

```bash
unlink ~/.claude/skills/ui-design
```

Start a new session afterwards. To turn the skill on again, run the link command from Install. If `unlink` says "Is a directory", you have a copy and not a link: delete that folder, after saving any changes you made in it.

## What is in here

| Path | What |
|---|---|
| `ui-design/` | the skill, the only part Claude reads |
| `notes/` | research behind the domain files and the web and accessibility rules, with sources |
| `ui-design-workspace/` | pages built to test the skill, with and without it |

## Tested how

Four briefs, each built with and without the skill by the same model, then compared without knowing which was which. In the last round the skill got 7 of 8 votes. The judges were AI agents, one playing a senior designer and one the users, and the skill had been improved on these same four briefs. No test with real people has been done. Details and faults: [FINDINGS.md](ui-design-workspace/FINDINGS.md).

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Fonts and some public guidance have their own terms: [THIRD-PARTY.md](THIRD-PARTY.md).

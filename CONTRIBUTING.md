# Contributing

Useful contributions: a rule that failed and how to fix it, a domain or country that is missing, a wrong or outdated fact, a false alarm in the scripts.

## How

1. Fork, make a branch, open a pull request. For a large change, open an issue first.
2. Put the rule where it belongs. The table in [ui-design/README.md](ui-design/README.md) says what each file holds. Sharpen an existing rule before adding a new one, because every line costs reading time in every project.
3. Say why the rule exists. A rule with a reason is applied well in cases nobody listed; a bare prohibition is not.
4. Add a line to [ui-design/CHANGELOG.md](ui-design/CHANGELOG.md), and say whether the change was tested.

In the pull request, show what went wrong before: the prompt, a screenshot, and what you expected.

## Test it

Link your clone as the README describes, so Claude uses your version. Build one or more of the briefs in `ui-design/evals/`, with and without your change, and compare the rendered pages. Then run both checks on what you built:

```bash
node ui-design/scripts/inspect-page.mjs path/to/index.html
```

```bash
node ui-design/scripts/check-tokens.mjs path/to/folder
```

New test builds go in `ui-design-workspace/iteration-N/<brief>/`. Commit them only if they show something new.

## What not to add

- **Books or passages from them.** No PDFs, no scans, no copied sentences, no chapter-by-chapter summaries. Learn from a book, then write the rule in your own words, with your own example. Keep your copies in the four book folders and your notes in `notes/books/`; git ignores both.
- **Private material.** No client names, internal screenshots, real customer data or keys.
- **Facts without a source.** Link laws, numbers and research, with the date you checked.
- **Fonts, photos or icons without a license that allows sharing.** Put the license text next to the file and add it to [THIRD-PARTY.md](THIRD-PARTY.md).
- **Invented facts about real companies** on test pages. Use made-up names.

By contributing you agree that your work is shared under the [MIT License](LICENSE).

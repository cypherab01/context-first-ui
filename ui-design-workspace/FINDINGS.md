# Findings from test runs

All judges below are AI agents given a role, not people. "Baseline" is the same model without the skill.

## Iteration 1
- Baselines (no skill) are strong: no measurable accessibility faults, specific to the subject. The bar is high.
- Flight: with skill, rows compare better and domain needs are covered (bags, be-at-airport time, direct vs one change, labour approval). Fault: about two thirds of the first phone screen is controls; first result starts around 72% down, baseline about 52%. Skill needs a "content budget" rule for the first screen.
- Flight: both versions picked the same marigold yellow, same font, same dual calendar. Same model, same first idea. The "drop the obvious one" step did not bite on color.
- Ceramics baseline replaced photos with a measured cutaway drawing. Rule added to direction.md.
- Token discipline is where baselines are weak: ceramics 79 and licence 121 off-token values.
- Flight, final: skill page covers far more of what first-time migrant workers need; baseline row is visually crisper (large times, drawn journey). Rule added: rows need a leader.
- Ceramics: skill page puts name, price, glazes and buy button on the first phone screen; baseline shows only drawing and name. Skill page was cluttered by red marks on every guess. Rule changed: mark guesses in source and report, not on every word.
- Licence: skill page has a useful idea (drawn card showing where to look, "this will be printed on your new licence"); start button sank below three fact rows.
- Builders asked for: less reading, multi-click script, 200% text check, guidance on unbuilt links, unknown country, two languages. All added.
- Baselines for flight and betting set all text in px, so browser text size is ignored.

## Iteration 2 (skill after audits)
- Licence: "Your licence now says" / "Your new licence will say" on one card. Clear gain over round 1.
- Ceramics: capacity and scale explained in daily terms; postage in the total before ordering. Rule example about a bowl was leading; replaced.
- Flight: first result high on the phone, times and price lead, plain words for direct and connecting, exact airport time for night flights. No marigold reflex.
- Betting (round 1, skill): score columns run through all markets; touchline as clock; net session result always visible.

## Blind judge 1 (senior designer), round 2 vs baseline
- Flight: baseline wins, clear (40 v 34). Skill page "drab and flat", weak "See details" text link, headline price is a flight it warns about.
- Ceramics: baseline wins, clear (40 v 35). Skill page "grey throughout with heavy sans type, reads as a technical sheet, not a craft shop"; "grey-green" drawn as strong teal.
- Licence: skill wins, narrow (36 v 33).
- Diagnosis: the skill teaches restraint (quieten, few accents, tinted greys, strike the first color) and has nothing on warmth, appetite and delight. It produces correct and clever but cool pages where feeling matters.

## Blind judge 2 (as the users), round 2 vs baseline
- Flight: baseline, narrow (every card says "with all taxes" and bags). Ceramics: skill, narrow (total with postage, returns, scale drawing). Licence: skill, clear (cost, eligibility, contact).
- Votes over both judges: skill 3, baseline 3.
- Flaw in the test: stub pages (next.html, not-built.html) were left out of the blind copies, so both judges reported dead links the skill pages do not have. Include them next time.
- Added: section on feeling, "cold" as a third failure, first idea on trial instead of dropped, rows say taxes and bags, no false data without scripts.
- Betting round 2: "As it stands", results-paper pink, every selection says what it needs from this score. Script gained --js for timed states.

## Blind judge 3 (designer, fresh), final pages vs baseline
- Flight: skill, clear (45 v 37). Ceramics: skill, strong (43 v 34). Licence: skill, clear (41 v 34). Betting: baseline, narrow (39 v 40).
- Betting faults of the skill page: one bet per row makes a long static page, empty areas on desktop, less sense of a live match. Built before the rules on feeling.
- Rules added: outcomes side by side, run of play drawn, sort obeyed across groups, date-strip prices named, start button within one scroll.

## Blind judge 4 (as the users, fresh), final pages vs baseline
- Skill wins all four, each "clear". Betting: states the loss, shows session loss and limit, break works.
- Votes on the final pages: skill 7, baseline 1.
- Added: check page never shows answers the person did not give; airport time in the row for night flights.
- Not retested: rules added after judges 3 and 4.

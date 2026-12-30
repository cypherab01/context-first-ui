# Choosing a direction

Read this before writing any style. It decides whether the result looks like it was made for this project or generated for anyone.

## Why generated design looks generated

A model that is not steered picks the most common answer at every step: the common font, the common hero, the common card grid. Each choice is defensible. Together they produce a page that has been seen a thousand times. Swapping one common look for another common look (purple gradients for cream paper with a serif) does not help; the cure is to take choices from the subject instead of from habit.

So the question at every step is: **what does this project have that no other project has?**

## Step 1: Collect material from the subject

Write down, from the brief, the codebase, the content and what you know of the field:

- **Objects and surfaces** people in this world handle: tickets, ledgers, kiln shelves, race cards, prescription labels, survey maps, seed packets.
- **How this field already shows information**: departure boards, form guides, spec sheets, timetables, case files, menus, scorecards. Centuries of practical design sit here, and it solves the field's real problems.
- **The words insiders use**, and the words their customers use.
- **Place and people**: country, script, climate, light, who reads it, on what device.
- **The one thing** this project can show or say that a competitor cannot.

Use the material for structure, proportion, density, type and wording. Do not turn it into costume: a flight site needs the clarity of a departure board, not a picture of one.

## Step 2: Draft three directions that differ in structure

Three color schemes on one layout are one direction. Make the three differ in at least three of these:

| Lever | Range |
|---|---|
| Organizing idea | one task, a list to compare, a catalogue to wander, a document to read, a tool to operate, a place, a timeline |
| Layout | single column, split, index with detail, table, full-width bands, uneven grid, sidebar tool, map or image led |
| Density | one thing per screen to many rows per screen |
| Voice of type | one neutral family; a family with strong character; a contrasting pair; numerals as the lead |
| Color role | almost none; one accent for action; color as category; a colored ground; full-bleed fields |
| Shape | square, slightly eased, round; ruled lines, filled areas, or space alone as the divider |
| Image role | none, evidence, product as hero, atmosphere, diagram, illustration |
| Motion | none, feedback only, one signature moment |

Describe each in three sentences: the idea, what the first screen looks like, what it gives up.

Then **put the first one you thought of on trial**: could an outsider who knows nothing about this subject have had the same idea? If so, drop it. If it is what these people would recognize as their own, it may win, done with details only an insider knows.

## Step 3: Choose, using the reader and not taste

Pick the direction that makes the main job easiest for the person in the brief and suits the axes in `context.md`. When two are equal, take the one a competitor would be less likely to ship. Look and boldness follow the context: a tax form is well designed when nobody notices it.

Spend boldness in **one** place, the one people should remember, and there be truly bold. Keep everything around it calm. A page with five special effects has none; a page with none is forgotten.

## Restraint is not greyness

The rules in this skill mostly remove: noise, boxes, rival accents. Followed alone they give pages that are correct, clever and cold. Before building, answer: **what should this person feel in the first two seconds, and what on the first screen causes it?** Hungry, at home, curious, proud, safe, looked after.

How much is right depends on the context:

| | Color and picture on the first screen | Voice of type |
|---|---|---|
| Something people want or enjoy: shop, food, travel, craft, culture, events, brand | a real field of color, or the thing itself shown with love, large; warmth is part of the job | a face with character in the headline |
| Something people must do: public service, bank, health | mostly calm ground, one confident color, one helpful drawing or motif that makes it human | clear, friendly, never cold |
| Something people work in all day | quiet; color carries meaning | neutral, exact |

- **Make the thing desirable.** Draw or show it so that someone wants it: whole, not cropped by a header, light and shadow, its real texture and color. The most loved element of a page is usually the picture that was made with care.
- **One signature from the subject's world**, repeated two or three times: a border, a drip line, a stitch, a stamp. One is character, three are costume.
- **Type has temperature.** Heavy neutral sans on grey says technical data sheet. Craft, food, hospitality and culture often want a humanist sans, a warm serif or a soft slab.
- **Words and pictures agree.** "Grey-green" is not drawn as bright teal; a "warm" page is not blue-grey.
- If the only praise you can give the page is "clean" and "clear", and the context is not a tool, the feeling is missing. Go back and add it in one place.

## Step 4: Commit it to DESIGN.md

Copy `assets/DESIGN.template.md` to the project root and fill it in before building. Give exact values. Later screens and later sessions follow the file, which is what makes a product look like one hand made it.

---

## Type

- Choose type for the voice in the brief, then check the practical side: has the weights you need, real italics if you use them, tabular figures if there are numbers, and **every script the content uses** (Devanagari, Arabic, Vietnamese marks and so on).
- One family is enough for most tools and services. Two when there is a real contrast of role. Contrast clearly or not at all: two similar sans-serifs look like a mistake.
- Before settling on Inter, Roboto, Poppins, Montserrat, Space Grotesk, Playfair Display, Fraunces, Instrument Serif, DM Sans or a similar habit font, name two others you considered and why they lose. A habit font can win, for example a system font on a government form for speed, but it should win.
- Fonts come from the project, or as files with an open licence, stored in the project (woff2, only the scripts and weights used, `font-display: swap`). Ask before downloading. If none can be had, choose a system stack on purpose and build the character from size, weight and space.
- Check that the font really loads. A stack that silently falls back is a different design.
- Let the display face return once or twice below the headline, on the fact people came for: price, reference, date. Never on controls or running text.

## Color

- Start in greyscale. Add color only for a job: action, state, category, brand ground.
- Find the hue in the subject, not in the industry stereotype (blue bank, green wellness, black and gold luxury), and not only in the first cultural symbol that comes to mind. List four candidate grounds from the collected material, try them on the real first screen, and take the one the audience would feel at home in. A safe grey or brown chosen only to be different is not an answer.
- Fix the state colors (error, warning, success, info) early and keep the brand accent clear of them. A red brand needs an error style that relies on more than red.
- Dark or light follows where the person is: dark for dim rooms and long monitoring, light for reading, daylight and forms. "It looks technical" is not a reason for dark.

## Layout

- Let the content set the columns.
- Vary the rhythm: a long page of same-height bands, each with a centered heading and a row of cards, reads as filler.
- Not everything belongs in a box. Use space first, then a rule, then a tint, then a card. Never a card inside a card.
- The first screen should show the thing itself (the search, the product, the odds, the form), not a promise about it.

## Images

- Real photos of the real thing beat everything. If they do not exist yet, say so, reserve the exact slot with its aspect ratio, and describe the shot needed (subject, angle, light). Until then, first ask whether a **drawing that carries information** can stand in: a dimensioned outline of the chair, a plan of the room, a route map, a size comparison with a hand, a cut-away of the layers in the jacket. It is honest, useful, and often stays after the photo arrives. Only if nothing can be drawn well, ship a labelled slot. Never stock imagery, never a vague gradient.
- Drawn SVG is right for diagrams, maps, icons, and for **one object drawn with a real technique**: stipple, hatching, cut paper, a measured section, generated by a small script so the shading is even and rich. It is wrong for people, animals and whole scenes; those come out crude. Judge the drawing at full size; if it would embarrass the owner, simplify it to an outline.
- Icons that add nothing beside a text label should go.

---

## The tells

Each of these is a sign that nobody decided. Any single one may be right when the subject asks for it; write the reason in DESIGN.md. Two or three together without reasons mean the direction failed, so go back to step 1.

**Whole looks that have become defaults**
- An untouched component kit (shadcn, Material, Bootstrap, stock Tailwind). Keep its behavior, but set type, color, radius, density and shadow from this project's tokens before the first screen.
- Indigo-to-violet gradient, white cards, rounded corners, Inter.
- Cream or paper background, high-contrast serif headline with one word in italics, terracotta or forest green accent.
- Near-black page with one acid green, orange or cyan accent and monospaced labels.
- Newspaper pastiche: hairline rules, tiny capitals, issue numbers, for something that is not a publication.
- Glass panels over blurred color blobs.

**Structure**
- Hero with a pill badge above the headline, two buttons (one filled, one outlined), then a logo strip, then three feature cards, then three testimonials, then a colored call-to-action band.
- Three or six identical cards, each an icon in a tinted square, a two-word title, two lines of text.
- Row of three or four big statistics nobody supplied.
- Everything in cards with the same radius, same shadow, same padding.
- Numbered labels (01, 02, 03) on things that have no order.

**Details**
- Small wide-spaced capitals above every heading.
- Thick colored stripe on one edge of a box.
- Gradient-filled text. Glows. Pulsing "live" dots where nothing is live.
- Cards that rise on hover when they are not clickable. Every section fading up on scroll.
- Emoji as icons. Arrow characters at the end of every link. Middle dots between every pair of facts.
- Status pills on everything.

**Words**
- "Elevate", "seamless", "effortless", "unlock", "empower", "reimagined", "your journey", "crafted with care".
- "No X. No Y. Just Z." and "Not just X, it's Y."
- Slogans where a fact belongs. A headline that would fit any company in the field.
- Invented numbers, customers, quotes, awards.
- Copy that describes the design ("clean, minimal layout") or explains the interface to itself.

## Three tests

1. **Swap test.** Put a competitor's name and logo on the page. If nothing feels wrong, there is no direction yet.
2. **Neighbor test.** Imagine the last two sites you made next to this one. Same layout order, same type pairing, same accent logic? Change the structure, not the paint.
3. **Shape test.** Shrink the screenshot to a thumbnail. Is the overall shape recognizable as this project's?

# Visual rules

How to make importance, grouping and mood visible. Numbers are starting points that have proven themselves; the project's own tokens win once DESIGN.md exists.

Contents: 1 Hierarchy · 2 Space · 3 Alignment and layout · 4 Type · 5 Color · 6 Depth and borders · 7 Images and icons · 8 Motion · 9 Data and charts · 10 Dark theme · 11 Repair order

For any new screen read 1 to 5. Read 6 to 10 when the screen has layers, pictures, movement, data or a dark theme, and 11 when repairing.

## 1. Hierarchy

The strongest tool for making something look designed.

- Rank every element first, second or third. Style by rank, not by type. If all is loud, nothing is.
- **Quieten the rivals before raising the hero.** Grey the inactive nav items, drop the sidebar background, shrink the secondary numbers. This keeps room for something truly urgent.
- Use weight and color before size. Size alone makes first-rank text too big and third-rank text too small to read.
- One leader per view, and it gets **both** size and weight. A large thin number next to a small bold label is two leaders fighting.
- Buttons follow rank: one filled primary, secondary as outline or soft fill, third as a text link. In a list whose whole purpose is choosing, the choose action in each row looks like a button, not like a footnote. A dangerous action is not automatically big and red; it is quiet until the step where it is the main action.
- "Label: value" rows flatten everything. Drop the label when the format explains itself (email, price). Fold it in when it does not ("12 left", "3 bedrooms"). When a label is needed, make it the quiet part. On spec sheets people scan for the label, so there the label leads.
- Heading level comes from document structure, size from rank. In a tool, a page title can be 16px; the data leads.
- Icons are heavier than letters. Give an icon beside text a lighter color than the text.
- People skip what looks like an advert. Conditions, warnings and status never sit in a colored promo box, nor beside one.
- **Rows need a leader too.** In a list item one fact, two at most, are clearly larger (time and price, name and status); the others sit small and quiet around them. Four or more lines of the same size are a paragraph, not a row: merge, cut, or draw the relation (a line for the journey, a bar for the share).
- **First screen budget.** On a phone the thing people came for (first result, product, question, score) starts in the upper half of the first screen. Header, dates, tabs, filters and notes share the rest; what does not fit moves behind one button or below the first items.
- Test: blur the screenshot, or shrink it to 20%. What leads? In what order does the rest come?

## 2. Space

Space says what belongs together. Most "it looks off" problems are here.

- Scale, base 16: **4 8 12 16 24 32 48 64 96 128 192**, then widths 256 384 512 640 768. Neighboring gaps differ by a quarter or more, so each choice is visible. When a gap looks wrong, move one step, never in between.
- **Inside a group is clearly tighter than between groups**, at least 1:2. Equal gaps everywhere mean nothing belongs to anything.

| Pair | Ratio | Example |
|---|---|---|
| label to its field : field to next label | 1:2 or more | 8 and 24 |
| heading to its text : text above to heading | 1:3 | 8 and 24, 16 and 48 |
| icon to its text : item to next item | 1:4 or more | 4 and 24 |
| list item gap | half a line more than line spacing | |

- Start with too much space, then remove until it is right. Dense is a decision for screens that need it, not a result of not looking.
- Siblings get equal gaps. A larger gap says "this one is different", so stray margins lie.
- Gather empty space on the outside. Space trapped between related parts pushes them apart.
- Give content the width it needs and stop. Spare room at the sides does no harm; stretching a form over 1200px does.
- Big things shrink faster than small things on phones: a 48px heading becomes 26 to 30, 16px text stays 16. Large gaps shrink, small gaps stay.
- Button padding does not scale with its text: 14 by 28 on a large one, 12 by 16 on a normal one, 8 by 10 on a small one in dense tools.

## 3. Alignment and layout

- Every edge comes from a line that something else uses. List the left edges on a screen; an edge used once is suspect. Two or three left edges are plenty.
- Off by 3px is a bug. Off by 80px is a decision. Break alignment boldly or not at all.
- Almost equal becomes exactly equal. Almost a third becomes a third.
- Left-align text (right-align in right-to-left scripts). Center only short, isolated blocks: an empty state, a dialog of two lines. Never a centered heading over left-aligned text.
- Fixed width for what does not benefit from stretching (sidebar, avatar, form), flexible for what does. `max-width` on cards and dialogs beats percentage columns.
- Wide screens have no accidental holes: when columns end at very different heights, rebalance, or let one stick.
- Too narrow on a wide screen? Split into columns (title and help left, fields right) instead of widening.
- Things compared sit side by side with the same row height and the same order. Steps sit in order.
- Put a control on the thing it changes; failing that, beside it; failing that, in the same arrangement as the things.
- Components respond to their own container (`@container`), the page to the window. Check all widths by dragging, not three presets.

## 4. Type

- UI scale: **12 14 16 18 20 24 30 36 48 60 72**. Few steps per page: a tool needs 3 or 4, a marketing page 5 or 6. Use `rem`.
- Body 16px or more for reading, 14 in dense tools, 12 for the smallest helper text. Form fields 16 on phones, or iOS zooms in.
- Two weights do most work: 400 or 500 for text, 600 or 700 for emphasis. Weights next to each other look like a mistake; jump at least 200. Under 400 only at large sizes.
- Two sizes that differ by less than about 1.2 need a second difference (weight, color) or should be the same. In display type each step is at least 1.5 times the last. For the one bold move, try twice the size that first seemed enough, then judge; timid contrast looks like an accident.
- Line length 45 to 75 characters, even inside a wider column. `ch` is the width of "0", wider than an average letter: in many sans fonts `65ch` holds about 85 real characters. Start near `54ch` and count a rendered line.
- Line height falls as size grows and rises with line length: 1.5 to 1.65 for text, 1.3 for small headings, 1 to 1.15 for display.
- Letter-spacing: leave it. Tighten display sizes by 0.01 to 0.03em. Widen capitals by about 0.05em, and use capitals only for labels of one to three words.
- Mixed sizes on one line align on the baseline (`align-items: baseline`).
- Pairing: one family, or two from clearly different groups (serif with sans, slab with light sans). Never two that resemble each other. If a pair fails, look for what they share: x-height, weight, width.
- Numbers in columns, prices, timers, odds: `font-variant-numeric: tabular-nums`, right-aligned with their header, same number of decimals.
- `text-wrap: balance` for headings, `pretty` for paragraphs. Break headlines by sense.
- Use real quotes, real apostrophes, real italics.
- Let names and titles wrap before cutting them. Cut text can be read in full by tap as well as hover; never cut where entries begin alike (product variants, file names).
- Non-Latin scripts: check line height (Devanagari, Thai and Arabic need more), no letter-spacing, no fake bold, and that numerals match local use.

## 5. Color

- Build ramps before screens: 8 to 10 greys, one primary ramp, one ramp per state color. Five flat swatches are not a palette; interfaces are mostly grey, tints and text shades.
- Use `oklch()`; equal lightness then looks equal across hues. When people may have phones or browsers older than about 2023, write the tokens in hex first and put the `oklch()` set in `@supports (color: oklch(0 0 0))`. Starting ladder for a hue (adjust by eye, less chroma at both ends):

| Step | L | Role |
|---|---|---|
| 50 | 0.98 | tinted page ground |
| 100 | 0.95 | tinted panel, badge ground |
| 200 | 0.90 | borders on tint |
| 300 | 0.83 | dividers, disabled fill |
| 400 | 0.72 | icons beside a word, decoration, never text |
| 500 | 0.60 | field borders, icons that stand alone, large text |
| 600 | 0.52 | buttons with white text, links |
| 700 | 0.44 | hover, small colored text |
| 800 | 0.34 | text on tint |
| 900 | 0.25 | darkest text |

- Darker yellow turns olive: in OKLCH move its hue from about 100 toward 45 at the darkest. Other hues need little or no turn there.
- No pure black and no pure grey: tint the greys (about 0.005 to 0.02 chroma), cool or warm, and keep one temperature.
- Text colors: three levels are enough. The third level is where designs fail contrast; for 4.5:1 it cannot be lighter than about L 0.56 on white, 0.54 on step 50, 0.52 on step 100.
- On a colored ground, secondary text is not grey and not see-through white. Take the ground's hue, or turn it toward cyan, yellow or magenta, and make it light.
- Accent: in tools and services, a few small places. On pages people should enjoy, color may also be the ground, the picture and the signature; then keep the controls calm and one color for action. Warm colors come forward, so use little; cool colors recede, so they can cover more. If everything clickable, every icon and every badge has the accent, it points at nothing.
- Links inside running text are underlined, in one link color. In menus, lists and grids where everything is a link, place and weight mark them. The link color appears on nothing that is not clickable.
- If a gradient has a reason, keep both ends close (hue within about 30 degrees, lightness within about 10 points) and check text at the worst end.
- Badges: dark text on a pale tint of the same hue, not white on a strong fill.
- Never color alone: add a word, icon, shape or position.
- Contrast: 4.5:1 for text, 3:1 for text from 24px (or 18.66px bold), and 3:1 for field borders, icons that carry meaning, chart marks, selected states and focus rings.
- These are minimums, not targets. A page can pass everywhere and still look heavy, because full-strength ink is on everything. Give the darkest level to headings, names and actions, and the second level (about 7:1 to 10:1) to body text longer than a line or two. If lists and paragraphs are as dark as their headings, or many blocks in a row are large and bold, step the text down or make the headings smaller; do not lighten everything. Same in dark mode with the brightest level.
- Meanings vary by place and trade: red is loss in Western markets and gain in Chinese ones; white can mean mourning. Check for the audience.

## 6. Depth and borders

- Order of separators: space, then a thin rule, then a background tint, then a border, then a shadow. Use the weakest that works, and one per edge: two grounds that already differ need no line between them, a box with a shadow needs no border. Exception: fields keep a visible edge. A border inside a border is always one too many.
- One light from above. Raised: shadow below. Sunken (fields): slight inner shadow at the top, or a darker fill.
- Shadow states height. Define up to five levels, pick the level, not the shadow:

| Level | Direct light | Contact | For |
|---|---|---|---|
| 1 | 0 1px 3px / .12 | 0 1px 2px / .24 | buttons, small cards |
| 2 | 0 3px 6px / .15 | 0 2px 4px / .12 | sticky bars, raised cards |
| 3 | 0 10px 20px / .15 | 0 3px 6px / .10 | menus, popovers |
| 4 | 0 15px 25px / .15 | 0 5px 10px / .05 | drawers |
| 5 | 0 20px 40px / .20 | none | dialogs |

- Tint shadows with the ground's hue. Pressed means lower.
- Flat designs still need depth cues: lighter is nearer, darker is further; a hard shadow with no blur; overlap across an edge.
- A border too faint gets thicker, not darker. A second line on the page is clearly heavier than the first or identical to it.
- One corner style per product, from the personality: square is formal, 4 to 8px neutral, large is friendly. Inner radius = outer radius minus padding. Not every box needs one.

## 7. Images and icons

- Text on a photo: fix the photo. Overlay, lower contrast, single-color treatment, or a wide soft glow behind the text. Then check contrast at the worst spot.
- Fixed slots with `aspect-ratio` and `object-fit: cover`, for anything users upload. When photos blend into the ground: `outline: 1px solid rgb(0 0 0 / .1); outline-offset: -1px` (an inset shadow does not show on an `<img>`).
- Show things near the size they were drawn for: small icons inside a tinted shape instead of blown up; a crop of a screenshot instead of the whole at 30%.
- Icon plus word by default. Icon alone only for a handful everyone knows (search, close, play) or in all-day tools, with a tooltip and an accessible name.
- One set, one stroke, matched to the text weight. Each repeated object type can have its own symbol, used everywhere.
- Set width and height so nothing jumps while loading.

## 8. Motion

- Only to show cause and effect, where something went, a change of state, or progress. 120 to 250ms for small changes, up to 400 for large ones; ease out when entering, ease in when leaving.
- Animate `transform` and `opacity`. Never make people wait for it.
- Direction matches structure: detail comes from the side the list pushes to.
- Content is visible without JavaScript and without scrolling effects.
- `@media (prefers-reduced-motion: reduce)`: replace movement with a fade or nothing. No flashing.
- A change the user did not cause (price, stock, odds) needs a brief highlight long enough to notice.

## 9. Data and charts

- Answer the question the reader has: is it good, is it changing, what needs me? A number needs a comparison: before, target, peer.
- Label lines and bars directly; a legend is a last resort. Keep the exact figures reachable.
- Series differ by lightness as well as hue. Three to five at most; beyond that use small repeats of the same chart.
- Order by rank or amount uses lightness, size or position. Hue has no order.
- Tables: strong header, light or no row lines, more line under the header and above the total. Text left, numbers right, short labels, units in the header. Let one column be dark and the rest quiet. Before accepting many columns, merge those nobody sorts separately into one two-line cell: name over role, amount over type.

## 10. Dark theme

- Not inverted light. Ground around `oklch(0.18 0.01 h)`, nearer surfaces lighter, shadows nearly useless.
- Text around L 0.93, not white; second level about 0.75. Lower the chroma of large fills, raise the lightness of accents used as text.
- Avoid thin weights. Check every state color again. Set `color-scheme`.

## 11. Repair order for a weak screen

1. Say which principle fails. Do not nudge at random.
2. Remove what serves nothing.
3. Group by meaning, fix gaps.
4. Fix edges.
5. Choose the leader, quieten the rest.
6. Snap sizes, colors and radii to the scales.
7. Only then add: one repeated signature detail, one strong contrast.

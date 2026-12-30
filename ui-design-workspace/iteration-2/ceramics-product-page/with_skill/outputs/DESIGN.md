# Design: Mudlark & Daughter, breakfast bowl

Read this before changing the page. Change it when a decision changes, with a reason.

## Who and what
- Person: someone who has seen the bowl on a stall or in a post, now on a phone, half decided. Buys handmade things a few times a year.
- Main job and deciding screen: pick a glaze and order. One page does both.
- Fears, and what answers them: "it's smaller than I think" (measured drawing, tin of beans), "the colour will differ" (ask for a picture), "what does it really cost" (total with postage beside the button), "is the one I want gone for good" (sold-out row and reminder).
- Posture: browse and buy.
- Axes that matter: emotion 4, density 1, stakes 2, frequency 1.
- Assumed, not confirmed: see Open.

## Direction
- Idea in one sentence: the page is a half-section, the drawing finds specialists use for a pot: left of the centre line it is cut open and measured, right of the line you see the glaze.
- Where it comes from: mudlarks pick old pottery out of river mud, and that is how such pottery gets recorded. The rim line and centre line are the drawing's own two lines, used as the page grid.
- It is: exact, blunt, warm underneath. It is not: rustic, precious, papery.
- The one memorable thing: the bowl cut in half on the page's own centre line.
- Rejected:
  - *Test tiles*: three full-height glaze columns, no hero. Sells on colour alone, which cannot be shown truthfully before photographs exist.
  - *Kiln shelf*: plan of the last firing, pick your exact bowl. Needs stock per piece kept by two busy people.
  - *Gallery left, buy box right on cream* was the first idea. It needs the photographs we do not have, and would fit any studio.
- Departures from convention: no menu, because there are no other pages yet. Order by email, because no shop system was mentioned.

## Tokens
Source of truth: `:root` in `style.css`
- Type: Mukta 400 and 800 (Ek Type, SIL Open Font License, Latin subset, two files of about 18 KB). Sturdy, slightly irregular. Scale 14, 16, 20, 28, display. Considered C059 (too bookish) and Nimbus Sans Narrow (reads as a data sheet).
- Colour: ground is wet clay, blue-grey; a white glaze stays visible on it. Ink is slip-black. **The only colour on the page is glaze**, so controls are ink. Ink on clay 10.5:1, second text 6.2:1. Grounds considered: cream slip (struck, a habit), bisque pink, kiln-wash white.
- Space: 4 8 12 16 24 32 48 64 96. Radius 4px on controls, none elsewhere. No shadows.
- Width: page 90rem, columns 36rem. Motion: glaze colour fades in 0.2s, nothing else. Light theme only: glaze colours need one ground.

## Layout
- Phone: title and price, drawing, one sentence, glazes, order, terms, size, studio. The order button returns in a bar at the bottom once it has scrolled away.
- From 60rem: two halves on the centre line. Left: what it is. Right: what you choose and pay. The line ends at the bowl seen from underneath.

## Components
| Name | Job | States built |
|---|---|---|
| Glaze row | choose by look, name and stock | rest, hover, focus, selected, sold out (struck through, in words, still selectable) |
| Order | quantity, total, email | normal, not a number, more than 6, email opened, copied |
| Reminder | replaces Order for a sold-out glaze | normal, email opened, copied |
| Drawings | all SVG in millimetres, glaze from `data-glaze` on `body` | three glazes |

## Words
- Plain, first person plural, short. "Glaze", "firing", "out of the kiln". Not "colourway", "drop", "artisan".
- £38 where it is the price, £42.95 where it is a sum.

## Images
- The drawings stay after the photographs arrive: they answer size, which photographs do badly.
- Photographs needed, portrait 4:5, daylight from one side, plain grey ground:
  1. in two hands, slightly from above, for scale
  2. looking down into it, glaze pooled at the bottom
  3. the three glazes side by side, same light
  Also a flat close-up of each glaze to replace the small drawn bowls in the list.
- The markup is waiting in a comment in `index.html`, its styles are in `style.css`.

## Rules of this domain
- Total with postage, stock and returns stay readable beside the button.
- UK: 14 days to cancel an online order; a shop page shows a postal address and email. Written from general knowledge, not looked up for this page: have it confirmed.
- Never: "only 2 left" without a count, a basket that is not one, a next-firing date nobody has set.

## Acceptance checks
1. Without scrolling sideways or opening anything: which glaze is sold out, and until when.
2. Someone can say whether four fit on their shelf.
3. The amount in the email equals the amount beside the button.

## Open
Marked `CHECK:` in the source and listed in the dark strip at the top of the page. Delete the strip before going live.
- Guessed: glaze names and descriptions, which one is sold out, all measurements and the profile (the drawing is of an imagined bowl), postage, email address, ordering by email, reminders, pictures on request.
- Missing: dishwasher, microwave and oven; next firing date; posting days and abroad; who pays return postage; postal address.
- If the real bowl differs, the SVG paths have to be redrawn. Numbers alone are not enough.

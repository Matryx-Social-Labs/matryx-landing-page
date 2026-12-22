# The Matrix design system

Derived from what ships: `app/globals.css` (the tokens), `components/site/` (the parts),
the brand exports in `brand/exports/` and `brand/email-signature/`. Every part in every
state is on one page, `/design` (no page links to it and search engines are told to leave
it out). It shows the form’s parts and sends nothing. What a machine can hold of this file is
held by `npm run check:design`, on every pull request. If this file and the code disagree, fix
whichever one is wrong.

**The idea: lit windows.** The city at night is the picture, and only the windows where
something is on are lit. The company speaks on paper, by day.

## Colour

| Token | Value | Use |
|---|---|---|
| `paper` | `#F6F1E8` | The company's ground |
| `paper-2` | `#EDE6DA` | A second paper, for a band such as the contact form |
| `field` | `#FFFDF9` | Inside a form field |
| `ink` | `#14110E` | Words on paper, and on every lit window and solid button |
| `ink-2` | `#5C544B` | Second text colour on paper |
| `edge` | `#766B5F` | The edge of a control on paper (3:1 or more) |
| `ember` | `#E4572E` | The solid button |
| `ember-deep` | `#B23E1C` | An error, in words, on paper |
| `night` | `#0F0E0E` | The ground for the city and the app, and the footer |
| `night-2` | `#1C1A1A` | An unlit window on night |
| `night-text` | `#FFFFFF` | Words on night |
| `night-text-2` | `#AEAAAA` | Second text colour on night |
| `night-edge` | `#8A8585` | The edge of a control on night |
| `ember-lit` | `#FF906D` | The solid button while it is pointed at or pressed; a status word on night |
| `window-1`, `window-2`, `window-3` | `#FFB27D`, `#FF906D`, `#E4572E` | Lit windows |

- **The ground decides.** `bg-paper`, `bg-night` and `bg-window-*` each set what goes with them: `strong` (words that stand out, the focus ring), `quiet` (the second text colour), `control` (edges), `rule` (lines) and `wash` (the fill under a pointer). A part asks for those and works on any ground. Use `on-night` where a part stands on a picture of the night.
- **A lit window means something.** Something is on, or it works. Coral and amber may stand on paper as windows. They are never text on paper, and never the ground of a whole section.
- **Contrast is WCAG 2.2 AA**, worked out from the values above by the check: 4.5:1 for text, 3:1 for the edge of a control.
  - Words on ember and on every window are ink (5.1:1 or more). Paper on ember is 3.3:1 and fails.
  - Never fade text with alpha. Use `text-quiet`.
- Colour never says something alone: the words say it too.

## Type

**Manrope, in 500 and 700.** There is no second face: no serif for headings, no mono for labels.

| Class | Size | Use |
|---|---|---|
| `text-h1` | 40 to 80 px, 1.02 | The page's one H1 |
| `text-say` | 36 to 76 px, 1.05 | The belief, once |
| `text-h2` | 34 to 56 px, 1.08 | A section's heading |
| `text-claim` | 28 to 44 px, 1.05 | A heading in a window card |
| `text-h3` | 22 px, 1.3 | A heading inside a section |
| `text-lg`, `text-xl` | 18 and 20 px, bold | Ruled rows: the questions, the rules |
| `text-lede` | 18 to 20 px, 1.6 | The words beside a heading, 38rem wide at most |
| `text-body` | 17 px, 1.6 | Everything else |
| `text-small` | 15 px | Labels, status words, captions |
| `text-legal` | 14 px | The footer's legal lines. The smallest size there is |

- Sentence case. No capitals and tracking for labels; the brand name in the bar is the one exception.
- Headings balance their lines (`text-balance`); running text avoids a last line of one word (`text-pretty`).
- **The apostrophe is ’ (U+2019)**, in copy, metadata, structured data, alt text and `llms.txt`. So the name is **Blend’n**.
- **The files are ours.** `app/fonts/` holds the Latin cuts of the variable fonts and their licences; `next/font/local` serves them from our own domain. Manrope, Fraunces and JetBrains Mono are under the SIL Open Font License 1.1. A page preloads one file; Next preloads none on its not-found page. Do not add a font whose licence does not allow it to be redistributed: this repository is public.

## Shape and space

- **One content width: 75rem**, by `wrap`, which adds the gutters (20 to 64 px). Nothing sets a page width of its own. A part that runs edge to edge lines its words up with `--spacing-side`, and leaves them 17rem at least.
- **Sections** have `py-section` (72 to 128 px). Inside, steps of 4, 8, 12, 16, 24, 32, 48 and 72 px.
- **Two columns** (`two-cols`) are 5 parts to 7: the heading, then what it is about.
- **Corners:** buttons are pills, fields are 12 px, windows and pictures are square and stand flush.
- **Elevation:** none. Depth comes from light. The only shadow is under a phone.
- **Lists of short things** are ruled rows (`border-t border-rule`), not cards. No card inside a card.

## The parts

All in `components/site/`.

| Part | File | Notes |
|---|---|---|
| Buttons and links | `globals.css` | `btn btn-ember` (one a section, beside the bar’s own; never on a lit window, where it is lost), `btn btn-outline`, `btn-small`; `link` in a sentence, `link-alone` on its own (`link link-alone` among text), `link-icon` for a picture, with a word beside it when the picture alone does not say which. 44 px or more to press, except a link in a sentence. A busy button is `aria-disabled`, so the keyboard keeps its place |
| Bar and menu | `nav.tsx` | On night, over the first screen. Below 1024 px the links are in a native modal `<dialog>`: focus stays inside, Escape closes it, focus goes back to its button |
| Section header | `section-header.tsx` | The heading, and what follows beside it |
| Map hero | `map-hero.tsx` | See below |
| Panes | `windows.tsx` | Three windows on one wall, a cropped phone in each, words under them |
| Window card, pair | `windows.tsx` | A claim in a lit window |
| Status windows | `windows.tsx` | Lit when it works, half lit in testing, dark until it is next |
| Phone frame | `phone-frame.tsx` | 9:19.5. It only ever holds a real Blend’n screen, never a mock-up, and its people and events are invented |
| Field, form | `forms.tsx` | One line first says which fields are required. The label above, the error under the field and read with it. The field to correct takes focus. Without a script a line with the address stands in the form’s place |
| Answers | `faq.tsx` | Native `<details>` on ruled rows, the first one open, a plus that becomes a minus. The FAQPage markup is built from the same list |
| Portraits | `sections.tsx` | Three in one frame, flush, 4 by 5. Each is cut so that the heads are one size at one height; a new picture needs its own `crop` |
| Footer | `footer.tsx` | |

The home page alternates once: night first (the city, the app, the rules), then paper, which opens on the company. A page with no map under the bar, such as `not-found.tsx`, starts on `bg-night`.

### The map

The hero's map is a still (`public/map/`, AVIF with one WebP), never live tiles: a square of 960, 1920 and 2880 px, and for a screen under 1024 px the part of it that shows there, 900 and 1536 px. The page preloads the one it will use, because the map is the largest thing on the first screen. It shows central Bengaluru with two invented events, drawn once by the map code of the live phone.

- **Credit.** The data is OpenStreetMap's (ODbL), through OpenFreeMap and the OpenMapTiles schema. The credit stands once on a page, in the footer: "Map: OpenFreeMap © OpenMapTiles © OpenStreetMap contributors", all three names linked, 14 px. Under the map one line says "The events on the map are invented."
- **Draw it again** only when the scene changes, once for each size, by hand on a CI runner. The smaller files are cut from that drawing, not drawn again. Never on a schedule, and never in the deploy.

- **The share card** (`app/opengraph-image.jpg`, and the same file for Twitter) is the first screen as one picture. Its source is `brand/exports/_source/share-card.html`; the credit is drawn on it.

### The app's screens

`public/screens/` holds six screens as pictures, 320, 640 and 960 px wide, drawn from the live phone in `components/live-phone`. **A page asks no other host for anything**: the live phone fetches fonts and map tiles from elsewhere, so a rebuilt page uses the pictures. Draw them again when the app's screens change. The faces are the app's own drawing, copied by `scripts/sync-live-phone.mjs` (`ONLY=faces`), and the jazz event's cover has its author and licence beside it in `public/live-phone/`; `npm run check:phone` holds both.

## Motion

Motion is light coming on. There are two behaviours, and both are a dark cover that goes away, by `transform` and `opacity` only.

| Name | What happens | When |
|---|---|---|
| **Spread** (`dusk`) | Light spreads over the map from one building: 1100 ms after 120 ms, on `ease-spread`, which starts gently so that the light is seen to travel | Once, when the map loads |
| **Window on** (`window` in a `wall`) | A window comes on as it scrolls into view; on a wide screen three come on one after another | On scroll, by the scroll position |

And two answers to a hand: a button's colour changes in 160 ms (`quick`) and it gives by 2% while it is pressed.

- **Under `prefers-reduced-motion: reduce` nothing moves.** The map and the windows are simply lit, a press changes colour only, and links jump instead of gliding. Everything that moves is written inside `prefers-reduced-motion: no-preference`, so a browser that knows nothing of it gets the lit page too.
- Without scroll timelines the windows are lit from the start. No script stands in for them.
- **Not used:** no parallax, no video that starts itself, no text that waits for an animation, no motion that explains nothing.

## Logo

Use the official exports only, unchanged: `msl-mark-ink.svg` on paper, `msl-mark-white.svg` on night. The mark never takes a gradient and never stands on a photo without a solid plate. No `invert` filter, and never redraw it.

## Accessibility

- Focus is a 3 px ring, 3 px away, in the ground's strong colour.
- "Skip to content" is the first stop on every page.
- One H1 a page. Links that are only a picture carry an `aria-label`. Where two pictures are the same, the handle stands beside each.
- A phone's label says what its screen shows, and that the people are invented.
- A form says what happened in a `role="status"` line that is always in the page.

## Names

- **Matrix Social Labs** in copy. **Matryx Social Labs Private Limited** only in legal lines. When both appear: "Matrix Social Labs (legally Matryx Social Labs Private Limited)", never as two companies.
- The product is **Blend’n** in copy; `Blendn` only as an alternate name in structured data.
- Voice: plain, specific, slightly blunt. The never-say list is in `docs/LANDING-CONTENT-BRIEF.md` §10.

## Pages not rebuilt yet

They keep the look they had, and use these on purpose until they are rebuilt. Nothing new does.

- **Fraunces** (`font-display`) and **JetBrains Mono** (`font-mono`), neither preloaded.
- **The split stage** (`split-stage.tsx`): paper and night meet at a cut, 56% across, and the headline changes colour where it crosses. Under reduced motion the stage stands in its final state, and neither the cut, the seam nor the phone moves.
- **The screen story** (`screen-story.tsx`) and the live phone.
- `paper-line`, `night-line`, `night-surface` and the coral to pink gradient (`ember-gradient`).

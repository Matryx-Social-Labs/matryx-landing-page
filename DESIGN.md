# The Matrix design system

Derived from what ships: `app/globals.css`, the brand exports in `brand/exports/`
(and their source, `brand/exports/_source/sheet.html`), and `brand/email-signature/`.
If this file and the code disagree, the code wins. Fix whichever one is wrong.

**The idea:** paper by day, ember by night. The company speaks on paper. Blend'n,
the product, lives at night, in the app's own "Liquid Ember" palette.

## Colour

| Token | Value | Use |
|---|---|---|
| `paper` | `#F6F1E8` | Default background |
| `paper-2` | `#EDE6DA` | Cards and tiles on paper; contact band |
| `ink` | `#14110E` | Text on paper; text on ember buttons |
| `ink-2` | `#5C544B` | Secondary text on paper (6.6:1 on paper, 6.0:1 on paper-2) |
| `ember` | `#E4572E` | The accent: buttons, markers, display numerals |
| `night` | `#0F0E0E` | Product sections, footer, pitch background |
| `night-surface` | `#272525` | Cards on night |
| `night-text` | `#FFFFFF` | Text on night |
| `night-text-2` | `#AEAAAA` | Secondary text on night (8.4:1) |
| `paper-line` / `night-line` | ink 12% / white 10% | Hairlines and borders |
| `phone-inner` | `#141313` | Inside a phone frame |
| Liquid Ember | `#FF906D → #FF6D8D` | Blend'n's accent. **Night only**: `ember-gradient`, `ember-text` |

Rules:

- Paper and night are the only backgrounds. Ember is an accent, never a section background.
- Contrast holds at WCAG 2.2 AA:
  - **Ember buttons carry ink text** (5.1:1). Paper on ember is 3.3:1 and fails as button text.
  - **Ember type on paper only at display size** (≥ 24 px; 3.3:1 on paper). On paper-2 it is 3.0:1, so ember numerals sit on paper.
  - Small status words ("Built", "Yes") are ink with an ember square marker, never ember type.
- No alpha-faded text (`text-ink-2/70` and similar). Use `ink-2`.
- The mark never takes a gradient, never teal, and never sits on a photo without a solid plate.

## Type

| Role | Face | Notes |
|---|---|---|
| Display (`font-display`) | **Fraunces**, variable, `opsz` axis | H1/H2 and big numerals. Semibold, tight leading (0.95–1.1) |
| Body (`font-sans`) | **Manrope** 500 / 700 | Paragraphs, buttons, nav |
| Label (`font-mono`) | **JetBrains Mono** 700 | Eyebrows, labels, captions: `text-xs uppercase tracking-[0.12em]` |

All three load through `next/font/google` with `display: swap` (`app/layout.tsx`).
There are no other faces.

## Shape and space

- **Width:** content max `1120px` (pitch `1320px`). Gutters `px-5 sm:px-6 lg:px-8`. Sections `py-16 lg:py-24`.
- **Radii:** cards `rounded-2xl`, inputs `rounded-xl`, buttons pill (`999px`), phone frames `40px`.
- **Buttons:** two shapes only, `btn btn-ember` (primary) and `btn btn-outline` (secondary). No component library.
- **Cards:** `rounded-2xl border border-paper-line bg-paper-2 p-6`. No card inside a card.
- **Phone frame** (`components/site/phone-frame.tsx`): 9:19.5, night inner. It only ever holds a **real** Blend'n screen (`components/site/screens.ts`, captured from test-build drives). There are no composed or AI-generated UI mocks. Test data is captioned as test data.

## The split stage: day into night

The home hero and the pitch cover share one composition (`components/site/split-stage.tsx`). The company speaks on paper, Blend'n lives at night, and a hard cut sits at **56%**. The headline crosses the cut, ink on one side and white on the other.

How it is drawn:
- The night half is a window laid over the paper half.
- Inside the window, a counter-translated copy of the day content is drawn in white, so the words are white wherever night is.
- The copy is `inert` and `aria-hidden`, so assistive tech reads one heading.
- Moving the cut is two opposite `translateX` transforms, never a gradient or text clip.

The flagship section repeats the cut: steps on paper, the phone on night. Below 1024 px the cut turns horizontal, and the phone straddles a night band.

## The brand device: the pulse line

A heartbeat trace (P wave, QRS, T wave).

- **In the split stage** it is the seam: a 3 px trace, ink across paper, an ember beat just past the cut beside the phone, then white across night. The phone stands on it.
- **Below 1024 px** it runs along the horizontal cut.
- **Between paper sections** it is a thin static divider (`components/site/pulse-line.tsx`).
- A paper and night change is a hard edge.

## Motion

Motion has to mean something.

- **Entrance.** Night sweeps in from the right to the cut (1100 ms on `cubic-bezier(0.77, 0, 0.175, 1)`). The headline's colour boundary rides with it.
  - The seam draws ink, then ember, then white (stroke-dashoffset).
  - The headline settles 18 px, on wide screens only. On phones it is the LCP element, so it paints where it ends up.
  - The phone rises in.
- **Scroll.** As the stage scrolls out, the cut slides to the left edge and night takes the page.
  - It uses CSS `view-timeline` where supported, and a rAF loop elsewhere, gated by an IntersectionObserver.
  - It is transform only.
- **Pointer** (fine pointers only).
  - A soft venue light follows the pointer on the night side.
  - The phone tilts up to 6°.
  - Hovering or focusing a CTA makes the heartbeat jump (scaleY 1.6).
  - The light and tilt run in one rAF loop that stops when settled.
- **Touch.** Where the stage has more than one screen (the pitch cover), tapping the phone cycles them with a crossfade; the phone is a button, so keyboard users get the same. The home hero has one screen, the lit Pulse map, so its phone is not a button. Every phone screen is cut above the tab bar, and none names a real venue.
- **Flagship tabs.** A real tablist (arrows, Home, End). Selecting a tab crossfades the phone's screen: 380 ms opacity and 560 ms transform on `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Team portraits.** Each wipes up once (clip-path plus a 16 px rise) the first time it scrolls into view. It is armed from JS only for portraits that start off screen.
- **Press feedback.** Buttons scale to 0.97 on `:active`.
- **Under `prefers-reduced-motion: reduce`:**
  - nothing moves;
  - the stage renders in its final state (night at 56%, the headline split, the seam drawn);
  - the scroll does not move the cut;
  - screens cross-fade in 160 ms.
- **Not used:** no parallax, no autoplaying video, no motion that doesn't explain something.

## Logo

Use the official exports only, verbatim:
- `msl-mark-ink.svg` on paper;
- `msl-mark-white.svg` on night;
- `msl-mark-ember.svg` only for the manifesto.

The mark is stroke-only with round caps and joins. No `invert` filter. Never redraw it through `<symbol>`/`<use>` without the path's own attributes.

## Accessibility

- Focus is a 2 px ink outline offset 3 px (white on night). Inside the split stage, a focused control is lifted above the night window on a paper ground.
- Icon-only links carry `aria-label`.
- The mobile menu is a modal dialog: it traps focus, closes on Escape, and returns focus to its button.
- One H1 per page.
- Phone screens carry alt text that describes what the screen shows.

## Names

- **Matrix Social Labs** in copy. **Matryx Social Labs Private Limited** only in legal lines. When both appear: "Matrix Social Labs (legally Matryx Social Labs Private Limited)", never as two companies.
- The product is **Blend'n** in copy; `Blendn` only as an alternate name in structured data.
- Voice: plain, specific, slightly blunt. The never-say list is in `docs/LANDING-CONTENT-BRIEF.md` §10.

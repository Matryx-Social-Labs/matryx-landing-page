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

## The brand device: the pulse line

A hairline carrying one heartbeat (P wave, QRS, T wave), from `components/site/pulse-line.tsx`.

- Under the hero H1 it draws once, left to right, in 900 ms, after the fonts load.
- Between two paper sections it is static.
- A paper → night change is a hard edge, with nothing between.

## Motion

Motion has to mean something.

- **The pulse-line draw** and **the nav-link blip** (a dot slides along the underline on hover or focus).
- **The screen story** (`components/site/screen-story.tsx`), the one way app screens move:
  - On desktop, steps scroll past a sticky phone. Its screen cross-fades to the step in the middle of the viewport, with the incoming screen rising 12 px from scale 0.985. Timings are 380 ms opacity and 560 ms transform on `cubic-bezier(0.23, 1, 0.32, 1)`, transform and opacity only.
  - On mobile, the same steps are a native swipe row with scroll snap and 24 px step dots.
- **The pseudonym shuffle** is a 200 ms fade.
- **Under `prefers-reduced-motion: reduce`:**
  - smooth scroll is off;
  - the pulse line renders fully drawn;
  - the blip and the fade do not transition;
  - story screens cross-fade in 160 ms without moving;
  - dot taps jump instead of gliding.
- **Not used:** no hover tilt, no parallax, no autoplaying video. Motion that doesn't explain something stays out.

## Accessibility

- Focus is a 2 px ink outline offset 3 px (white on night).
- Icon-only links carry `aria-label`.
- The mobile menu is a modal dialog: it traps focus, closes on Escape, and returns focus to its button.
- One H1 per page.
- Phone screens carry alt text that describes what the screen shows.

## Names

- **Matrix Social Labs** in copy. **Matryx Social Labs Private Limited** only in legal lines. When both appear: "Matrix Social Labs (legally Matryx Social Labs Private Limited)", never as two companies.
- The product is **Blend'n** in copy; `Blendn` only as an alternate name in structured data.
- Voice: plain, specific, slightly blunt. The never-say list is in `docs/LANDING-CONTENT-BRIEF.md` §10.

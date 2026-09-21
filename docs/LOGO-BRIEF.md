# Matrix Social Labs — logo

**Date:** 2026-09-21
**Files:** `public/brand/msl-mark.svg` (mark), `public/brand/msl-lockup.svg`
(mark + wordmark), `public/brand/msl-preview-sheet.png` (paper / night sheet)

## Why replace the current one

`public/matrix-logo.png` is a teal isometric cube of nodes on navy. It says
"blockchain infrastructure". Nothing in it says *heartbeat*, *people* or
*room*, and it shares its whole vocabulary — hex, nodes, teal-on-navy — with
several thousand dev-tool logos. The studio's one-line promise is "digital
products with a heartbeat"; the mark should be that sentence.

## The mark — the Pulse M

An **M whose valley is a heartbeat.** Two uprights, two diagonals, and where
the middle vertex of an M would be, a flat baseline carrying one ECG beat:
small rise, sharp spike up, sharp spike down, back to baseline.

```
M16 82 V20 L34 50 H41 L46 30 L52 74 L57 50 H66 L84 20 V82
stroke 10 / 100 · round caps · round joins · no fill
```

- **Says the tagline without words.** M for Matrix; the beat for heartbeat.
  Also reads as a signal — a room going live.
- **Stroke-only, single path, `currentColor`.** One file works on paper and
  night, in ember or ink, as a favicon and on a t-shirt. Tested at 16 px: it
  is still an M.
- **Related to Blend'n without being it.** Blend'n's app mark is a gradient
  monogram in Liquid Ember. The studio mark is a single ink stroke that can
  *take* ember. Parent and child, not twins.
- **Not a network graph.** Every "social" logo is dots and lines. This is a
  letter and a pulse.

## Wordmark

"Matrix" in Manrope 700, tracking −3%, over "SOCIAL LABS" in Manrope 500,
tracking +20%, at 62% opacity. Manrope is Blend'n's body face, so the two
brands share a voice. The lockup SVG uses live text — **outline it in Figma**
before it goes anywhere a font can't load (email signatures, PDFs, the App
Store Connect team page).

## Colour

| Context | Mark | Background |
|---|---|---|
| Paper (default) | ink `#14110E` | `#F6F1E8` |
| Paper, accent | ember `#E4572E` | `#F6F1E8` |
| Night | white `#FFFFFF` | `#0F0E0E` |
| Night, accent | Liquid Ember `#FF906D` | `#0F0E0E` |
| Mono / print | black or white | anything |

Never a gradient on the mark itself. Never teal. Never on a photo without a
solid plate behind it.

## Clear space and minimum size

Clear space = the width of one upright (10 units) on every side. Minimum:
16 px on screen, 6 mm in print. Below 24 px use the mark alone, never the
lockup.

## Exports

**Generated 2026-09-21** and served by Next's file conventions: `app/icon.png`
(512, paper rounded square), `app/apple-icon.png` (180), `app/favicon.ico`
(16/32/48), `app/opengraph-image.png` + `app/twitter-image.png` (1200×630,
lockup + tagline + pulse line). Source HTML for the renders is in the commit
that added them; re-render rather than edit the PNGs.

### Still to export by hand

| Use | Size | File |
|---|---|---|
| Favicon | 16, 32, 48 | `favicon.ico`, `icon.svg` |
| Apple touch | 180 | `apple-touch-icon.png`, ink on paper, 20% padding |
| OG / social | 1200×630 | lockup on paper, pulse line under it |
| LinkedIn company | 400×400 | mark on paper |
| Instagram | 320×320 | mark, ember on night |
| App Store Connect team | 1024×1024 | mark on paper |

## What to do before it is final

1. **Outline the wordmark** in Figma; kern "Matrix" by eye (the "tr" pair).
2. **Optical check** of the beat: at 16 px the spike should still show as a
   spike, not a blob. Variant B (the shipped path) passed; if a later edit
   thickens the stroke, re-test.
3. **Similarity check** — search "M heartbeat logo" and the Indian trademark
   registry (ipindiaonline) in class 9 and 42 before filing. An M with a pulse
   exists in medtech; the combination with this wordmark and colour is what
   you would be protecting.
4. **A designer's hour** to refine the joins, and decide whether the diagonal
   strokes should thin slightly toward the beat (a classic optical fix for
   round-join monograms). Optional; the current file is shippable.

## If you want to explore alternatives

Three directions were considered; the Pulse M won because it is the only one
that says the tagline. For an image model, the prompts below get close to
the other two — use them to *see* the alternatives, not to ship them.

- **Two nodes, one beat**: "minimal logo, two solid circles connected by a
  single horizontal line that carries one ECG heartbeat spike in the centre,
  single weight stroke, black on off-white, geometric, flat, no gradient,
  vector" — rejected: reads as fitness tracker.
- **The room**: "minimal logo, a rounded square outline with a single small
  filled circle inside offset to the lower right, one thin stroke, black on
  off-white, flat, vector" — rejected: too abstract without the story.

Do not ask an image model for the Pulse M — it will draw a cardiogram wearing
a letter. The SVG is the source of truth; edit the path.

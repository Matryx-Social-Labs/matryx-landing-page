# Matrix Social Labs — brand exports

Ready-to-upload files for every platform we use, all rendered from the Pulse M
(`public/brand/msl-mark.svg`) and the tokens in `docs/LOGO-BRIEF.md`. Nothing
here is hand-drawn; if something looks wrong, fix the source and re-render
(see the bottom), do not edit the PNGs.

Colours: paper `#F6F1E8` · ink `#14110E` · ember `#E4572E` · night `#0F0E0E`
· Liquid Ember `#FF906D` (Blend'n's accent, night only).

## Which file goes where

| Platform | Field | File | Notes |
|---|---|---|---|
| **LinkedIn** company page | Logo (400×400) | `avatar/msl-avatar-paper-400-linkedin-x.png` | LinkedIn rounds it |
| | Cover (1128×191) | `banner/msl-banner-linkedin-1128x191.png` (or `.jpg`) | Left 300 px left empty — the logo overlaps there |
| **X / Twitter** | Profile (400×400) | `avatar/msl-avatar-paper-400-linkedin-x.png` | |
| | Header (1500×500) | `banner/msl-banner-x-1500x500.png` (or `.jpg`) | Bottom-left kept clear of the avatar |
| **Instagram** studio account | Profile (320×320) | `avatar/msl-avatar-night-320-instagram.png` | Night reads better in Instagram's round crop; paper version alongside |
| | Post templates (1080×1080) | `post/msl-post-paper-1080x1080.png`, `post/msl-post-night-1080x1080.png` | Announcement backgrounds; add text in the paper/night cards |
| | Story template (1080×1920) | `post/msl-story-night-1080x1920.png` | |
| **Facebook** page | Profile (min 180) | `avatar/msl-avatar-paper-180-facebook.png` — upload the 1024 if allowed | |
| | Cover (820×312) | `banner/msl-banner-facebook-820x312.png` | Content offset right for the desktop avatar |
| **YouTube** | Channel icon (800×800) | `avatar/msl-avatar-paper-800-youtube.png` | |
| | Banner (2560×1440) | `banner/msl-banner-youtube-2560x1440.png` (or `.jpg`) | Everything sits in the 1546×423 safe area |
| **WhatsApp Business** | Profile (640×640) | `avatar/msl-avatar-paper-640-whatsapp.png` | |
| **Google Business** | Logo (720×720) | `avatar/msl-avatar-paper-720-google-business.png` | |
| **App Store Connect / Play Console** team | 1024×1024 | `avatar/msl-avatar-paper-1024.png` | No transparency, no rounding — the stores mask |
| **Email signature** | Lockup, 600 px wide | `lockup/msl-lockup-ink-600.png` | Transparent; on dark mail themes use `msl-lockup-white-600.png` |
| **Decks / docs / partner logos** | Lockup, transparent | `lockup/msl-lockup-{ink,white,ember}-{2400,1200,600}.png` | Pick ink on light, white on dark |
| **Anywhere the mark stands alone** | Transparent mark | `mark/msl-mark-{ink,white,ember}-{2048,512}.png` | Clear space = one upright's width |
| **Vector** | SVG, explicit colours | `svg/msl-mark-{ink,white,ember,liquid-ember}.svg`, `svg/msl-avatar-{paper,night}.svg` | For designers and print; `currentColor` versions live in `public/brand/` |

Avatar variants: `paper` (ink mark on paper — the default), `night` (white on
night), `ember-night` and `ember-paper` (accent, for campaign moments only).
Use the same variant across a platform's icon and cover.

## Rules that travel with the files

- Never put a gradient on the mark; never teal; never on a photo without a
  solid plate.
- Paper and night are the only two backgrounds. Ember is an accent, not a
  background.
- The wordmark is live Manrope in the SVG lockup — that is why the lockups
  here are PNG. Outline it in Figma before any print job.
- Don't add "Pvt Ltd" to the lockup; the legal name lives in footers.

## Re-rendering

`_source/sheet.html` lays out every export at its exact pixel size, one
element per `id`, using Google Fonts. Open it in headless Chromium and
screenshot each element by selector (the gstack `browse` CLI:
`browse goto file://…/sheet.html`, then `browse screenshot out.png --selector
'#banner-x'`). Transparent files come from rendering the same element on
black and on white and recovering alpha (`alpha = 1 − (white − black)`,
`colour = black / alpha`) — a few lines of numpy; the commit that added this
directory has them.

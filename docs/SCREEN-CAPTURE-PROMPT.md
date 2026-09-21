# Screen-capture prompt — for the Blend'n UI/UX session

**Date:** 2026-09-21
**Run this after the UI/UX pass on the app is finished**, in the workspace
that has the `blendn` (Expo) and `blendn-admin` repos and a working local or
staging build. Paste everything inside the fence as one message.

```
I need six captures of the real Blend'n product for the Matrix Social Labs
website (matryx-landing-page repo). They go into phone frames on the site and
into the /pitch product-demo stepper, so they must be the actual app on a real
build, not mocks. Read blendn-admin/docs/TESTING-PLAYBOOK.md,
blendn/docs/TESTER_GUIDE.md and matryx-landing-page/PRODUCT_DEMO_GUIDE.md
first.

SETUP
- Use the staging API (the app points at staging-api.blendn.app) or the local
  loop from blendn-admin (Docker Postgres on 55433, `npm run seed:qa -- --apply`,
  dev server on 3100) — whichever already works in this workspace. Seeded
  accounts and events only; nothing real, no real names or photos anywhere in
  frame. If a seeded room needs bodies, use `seed:room` for a populated event.
- iOS simulator, iPhone 15 Pro or 16 Pro (1179×2556, 19.5:9), dark appearance,
  status bar overridden to 9:41 / full battery / full signal
  (`xcrun simctl status_bar <udid> override --time 9:41 --batteryState charged
  --batteryLevel 100 --cellularBars 4 --wifiBars 3`). Drive it with Maestro
  (one flow per capture, relaunch with the exp+blendn dev-client URL — see
  blendn-admin memory notes; the iOS driver crashes if steps are split).
- Capture with `xcrun simctl io <udid> screenshot --type=png` at native
  resolution. Do not add device bezels; the site draws its own frames.
- For the organiser capture use the dashboard in a desktop browser at 1440×900,
  dark UI as it ships, signed in as the seeded organiser, on an event with a
  live room.

THE SIX CAPTURES (exact filenames, PNG, under 500 KB each — optimise with
`pngquant` or ImageOptim after capturing)
1. checkin-screen.png — the event detail with the Check In control visible and
   the GPS/geofence state clear (inside the fence, ready to check in). Not the
   rules tray.
2. room-screen.png — the event room mid-conversation, 6–10 messages, all
   pseudonyms ("Cosmic Panda" style), at least one organiser announcement
   pinned, no moderation warnings on screen.
3. match-card-screen.png — the roster inside the room with 3–4 cards visible;
   the top card must show a shared-interests line ("You both picked …") and an
   intent chip. Pseudonyms only, no faces (that is the product truth — if a
   face shows, something is revealed that should not be; stop and tell me).
4. request-screen.png — the message-request or mutual-like moment: either the
   "send a request with a note" sheet filled in, or the "you matched —
   conversation opened" state. Whichever reads more clearly in one frame.
5. board-screen.png — the pre-event board ("going alone, looking for somebody
   to go with") with 2–3 pseudonymous entries.
6. organiser-live.png — the dashboard Live tab for a running seeded event:
   headcount, arrival curve, mood, and at least one alert row (trigger
   entry_backing_up or approaching_capacity with the seed if needed). 1440×900
   PNG, under 800 KB.

ALSO, if it is cheap: product-demo-video.mp4 — one 40–50 s portrait screen
recording (`xcrun simctl io <udid> recordVideo`) of the flow check in → room →
roster → like → conversation opens, H.264, 1080×1920 or native, under 10 MB,
no audio. Skip it if the flow cannot be driven end to end without a human
tap — a partial video is worse than none.

RULES
- No real person's name, photo, email or handle anywhere, including the
  organiser's browser tab bar and profile menu.
- No test-fixture strings in frame ("QA Event", "test test", lorem). If the
  seed still shows any, rename in the seed rather than cropping.
- Every capture is what the app actually renders. No Figma exports, no
  retouching beyond cropping the status bar override.
- Capture the state, then read it back: for each screenshot, one line naming
  the event id and pseudonyms shown, so the site copy can quote them
  truthfully.

DELIVER
Save into matryx-landing-page/public/demo/ with the exact filenames above,
commit on a branch, open a PR against main titled "assets: product captures
for the site", and in the PR body list each file with its dimensions, size,
the event/pseudonyms it shows, and the build number it was captured from
(iOS build from the app's Settings screen). CI will deploy on merge.
```

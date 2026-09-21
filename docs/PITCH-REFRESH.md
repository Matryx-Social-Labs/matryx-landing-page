# pitch.matrixsociallabs.com — refresh brief

**Date:** 2026-09-21
**Applies to:** `app/pitch/page.tsx` and `components/pitch/*` (13 sections), or
the Lovable rebuild of the same
**Source deck:** `Blend'n Pitch.docx` (mid-2025) — every section below quotes
what the page says now and what it should say
**Implemented 2026-09-21** in `app/pitch/page.tsx` (this repo), in the paper-ember shell; gated by `PITCH_PASSWORD` when set, public otherwise.
**Companion:** `docs/LANDING-CONTENT-BRIEF.md` §3–5 and §9 for positioning,
mechanics and every sourced number

## Why it needs refreshing

The page was written in mid-2025 for an August 2025 alpha. It is September
2026. Three kinds of drift:

1. **Dates and plans that have passed.** Alpha Aug 2025 → Beta Sept 2025 →
   national 2026. None of that is how it went.
2. **Things listed as "underlying magic" that are now built.** Live sentiment,
   issue detection, geo-verified check-in, the pseudonymous room — all shipped.
   The deck undersells the execution.
3. **Things listed as built or planned that are not on the roadmap.** Tickets,
   POAP collectibles, "AI vibe maps", sponsor conversation engine. Pricing is
   undecided and everything is free. Saying otherwise to an investor is a
   credibility problem in the first meeting.

**There is no traction to report and this brief does not invent any.** The
honest slide is "what is built, verified on real devices, and who is testing
it". Investors at pre-seed fund the team and the insight; a fabricated user
count loses both.

## The one-line reframe

| Now | Proposed |
|---|---|
| *India's first real-time social connection + event analytics platform. Where people meet. Where data speaks.* | **Blend'n removes the fear of walking over to someone at an event. The organiser dashboard is how we get into the room.** |

Everything below follows from that. The 2025 deck had two products (an attendee
app and an analytics platform) and asked investors to believe in both. The 2026
thesis has one product and one distribution channel, which is a cleaner story
and matches what was actually built.

---

## Section by section

### 1 · Cover

- Keep the phone mockup and logo animation.
- Title: **Blend'n — Walk over. They already said yes.**
- Sub: *A way to approach someone at an event without risking rejection.
  GPS-verified. Pseudonymous until you both say yes. Bengaluru first.*
- Byline: Matrix Social Labs · Matryx Social Labs Private Limited · Pre-seed
- Drop: "India's first", "Where data speaks", "operating system".

### 2 · Problem

- Keep the three big stats but **re-source and re-order** around the fear, not
  discovery:
  1. **33%** fear rejection outright when networking; **42%** hold back because
     they feel they're imposing. *It is sensitivity to social evaluation, not a
     skills gap.*
  2. **50.3%** of our 2025 survey respondents are uncomfortable starting a
     conversation with a stranger; **77.6%** struggle to form meaningful
     connections at events they attend. *(n = `[CONFIRM]`, 75.9% in Bengaluru)*
  3. **43%** of Indians report loneliness; **27%** of 19–29-year-olds — against
     a Gen Z population of 370M+.
- Keep the three-audience line but fix it: *People feel stuck. Organisers can't
  see what's happening. Nobody can prove anyone met anyone.*
- Drop "sponsors feel unsure" — sponsors are off the deck (see §6).

### 3 · Solution

Replace the six bullets with the mechanism table from the content brief §3.1:

| Piece | What it does |
|---|---|
| GPS check-in at the door | Everyone in the room is actually in the room. No catfish. |
| Pseudonym by default | "Cosmic Panda" until you choose otherwise. Expressing interest costs nothing. |
| Mutual consent opens the conversation | You never approach someone who hasn't already said yes. Rejection risk: zero. |
| The room | A chat about the thing you are both at, right now. A reason to speak at all. |
| The board | "Going alone, looking for somebody to go with." Nobody walks in alone. |
| Groups *(next)* | Two groups both opt in; nobody approaches alone, nobody is rejected alone. |

Closing line: **This is not a dating app and not an event app. It is the
permission layer for the room you're already in.**

### 4 · Product demo

- Keep the interactive stepper. Replace the five steps and record them from the
  staging build (`PRODUCT_DEMO_GUIDE.md` specs):
  1. Check in at the door (GPS, geofence)
  2. The room (pseudonymous chat, moderated before delivery)
  3. The roster (cards naming shared interests — never a face or a %)
  4. Both say yes → conversation opens, identity exchanged
  5. Organiser live tab (headcount, mood, alerts) — the same night from the
     other side
- Drop the sponsor step.
- Under the stepper: *Every step above is running on real devices in closed
  testing today.*

### 5 · Market

Keep TAM / SAM / SOM as a shape, but **replace the 2025 numbers with sourced
2026 ones** and stop implying the whole events market is addressable by a free
app.

| | Number | Source |
|---|---|---|
| India events & exhibitions | $6.15B (2026) → $9.04B (2031) | Mordor |
| India MICE | $4.59B (2026) → $14.62B (2033), 18% CAGR | Coherent |
| India event-management software | $372–634M (2025) → ~$1.5B (2034), ~16% CAGR | IMARC / Grand View |
| India dating apps | $0.78B (2025) → $1.94B (2034), 28M active users | ReportCubes |

Then the honest framing: *We don't sell into the events market; we ride it.
Every event in a Tier-1 city is a room that needs what we do, and the organiser
gets us in for free. Revenue comes later from the attendee side and from the
one number organisers cannot get anywhere else.*

Keep the three scenarios (worst / realistic / best) but re-word: **Worst** —
one city, organiser adoption stalls; **Realistic** — Bengaluru, then Mumbai and
Delhi, the QR code becomes standard at meetups and club nights; **Best** — the
room-level social layer for Indian nightlife and meetups, with groups as the
retention loop.

Drop the ₹15,000 crore TAM line unless the founder can re-derive it with a
source; it is not in the evidence table.

### 6 · Business model

This is the section that changes most, because the internal decision changed.

- Open with the truth: **Pricing is undecided and everything is free today.**
  The organiser dashboard is a distribution channel, not a product — we need a
  QR code on the screen, not a cheque.
- Then the hypotheses, labelled as hypotheses:
  1. **Attendee premium** — the only side with a clear willingness to pay
     (priority in the roster, more requests, early access to full events).
     ₹99–299/month range to test.
  2. **Organiser paid tier, later** — only for the two numbers nobody else
     has: connections made, and building occupancy against licensed capacity.
     Everything else on the dashboard is table stakes and KonfHub gives it away.
  3. **Venue subscriptions** — building occupancy is a safety number; venues
     with concurrent rooms are the natural buyer.
- **Remove:** Blend'n Tickets, POAP collectibles, branded chatrooms, sponsor
  sentiment analytics, "hotspot mode partner integrations". None is on the
  roadmap; ticketing was explicitly declined (KonfHub does it at 1.75%).
- Note for the founder: `docs/ROADMAP.md` records a live hypothesis that if
  engagement features are free in India, the money in Indian events is in
  operations and exhibitors — which argues for never charging organisers. Say
  it out loud in the room; it is a good answer to "why free".

### 7 · Competition

Replace the 2×2 (Tinder / Bumble / Hinge / District / BookMyShow) with the
four-column grid from the content brief §3.4 — shared context · verified
presence · real time · pseudonymous until mutual yes — and these rows:
Tinder/Bumble/Hinge · Tinder Festival Mode · Happn · Timeleft/222/Pie/Bumble
Plans · Whova/Brella/Swapcard/KonfHub · **Blend'n**.

Two talking points to put on the slide:

- *Tinder's Face Check verifies a photo is a real person; it cannot verify
  someone will show up. Presence is what the photo was always a proxy for. We
  skip the proxy.*
- *Happn at 180M users kills the "proximity social always fails" objection.
  Proximity works when there is a reason to care. An event is the reason.*

Keep "no competitor has all of these" — it is still true and now sharper.

### 8 · Underlying magic

Re-title **What's built** and mark each item. This is now the strongest slide.

| | Status |
|---|---|
| Geo-verified check-in, geofence with extent/buffer/accuracy, never refuses | **Built** |
| Pseudonymous room, per-event, moderation before delivery (keyword + spam + OpenAI) | **Built** |
| Identity gate — real name and face only on mutual like, accepted request, or opt-in reveal; enforced in one place, tested | **Built** |
| Roster ranking on structured interests (IDF-weighted), intent, work field, co-attendance; no score ever shown | **Built** |
| Live sentiment from the room's own chat, classified within a minute | **Built** (0.48.0) |
| Seven live alerts with owner and acknowledge/resolve; critical pushes to phone | **Built** |
| Connection metrics — did anyone meet anyone — suppressed below 8 | **Built** |
| Building occupancy across concurrent events vs licensed capacity | **Built** |
| Peer ratings routed to moderation, never displayed; harassment never averaged | **Built** |
| Photo checks on every profile photo; age gating; date of birth write-only | **Built** |
| Group check-in and group-to-group matching | **Next — the mixing mechanic** |
| Hotspots — time-boxed, reciprocal Go Live at a venue | **Next** |

Drop: "AI vibe maps", "NFT/POAP tickets", "sponsor conversation engine",
"two-sided AI engine". Replace "data moat" with the specific one: *co-attendance
is the only ranking signal a person cannot type about themselves — you cannot
tick a box to have been somewhere — and no product without verified attendance
can compute it.*

### 9 · Go-to-market

Replace the three dated phases with:

- **Now — closed testing, Bengaluru.** TestFlight and Play internal track;
  organiser dashboard live for the first hosts; the full night driven end to
  end on real devices.
- **Phase 1 — the room-level cold start.** Organisers put a QR code on the
  screen and a line in the pre-event email. Target: tech meetups, club nights,
  college fests, singles and social nights (the *Social* category exists in the
  product for exactly this). Success metric: share of a room checked in, and
  connections per attendee.
- **Phase 2 — groups.** Ship group check-in and group-to-group matching; it is
  the retention loop the event cannot be, and for many women in India it is the
  precondition for using this at all.
- **Phase 3 — more cities.** Mumbai, Delhi, Hyderabad, on the same motion.
  Once Bengaluru works, the QR code travels.
- **Undated, by decision (2026-09-21).** Closed testing is running; a public
  launch date is set when it ends. Say "launch follows closed testing" and
  nothing more precise. Undated is better than wrong twice.

### 10 · Team

Three founders. Remove Nikhil Gowda and Nikshep Gowda.

| | |
|---|---|
| **Sagar Kishore — Founder & CEO** | Product, UX, community psychology, the narrative |
| **Hemanth Ramesh — Co-founder & CTO** | Architecture, data systems, real-time infrastructure |
| **Likhith Gowda — Co-founder & COO** | Brand, storytelling, growth, partnerships |

Line: *Vision + engineering + brand. Everything on the previous slide was built
by these three.* Match titles to the studio site (`TeamSection.tsx`).

### 11 · Traction → **Progress**

Re-title. No user numbers, no "100+ testers", no "4–5 organisers in
conversation" unless the founder can name them. What *can* be shown, all
checkable in the repos: the API at release 0.75 with a changelog entry per
release and 1,100+ automated tests; the app at iOS build 106 / Android build
13 on both stores' testing tracks; four production sites; a tester guide and
a written testing playbook; and the fact that the whole thing runs on under
₹5,000 a month of infrastructure.

- **Built and verified on real devices:** the list in §8.
- **Shipping cadence:** the API is at 0.75+ with a changelog entry per
  release; both stores have builds on their testing tracks; the organiser
  dashboard is live at dashboard.blendn.app.
- **What's being tested now:** the full attendee night and the organiser live
  tab, in Bengaluru, with a written tester guide.
- **Open questions we're honest about:** demand evidence (fifteen people at
  three events, in their own words), and GPS accuracy indoors on mid-range
  Android in dense venues — the execution risk against the core mechanic.

### 12 · The ask

**Working figures, 2026-09-21.** There are no revenue or usage numbers to
derive an ask from, so this is built bottom-up from what a Bengaluru team of
three needs to reach the metrics a seed round asks for, rounded, and checked
against what the product costs to run today. Adjust in the room; do not
present it as a model.

- **Raising: ₹1 crore pre-seed** (≈ $120k), 12–15 months of runway. The 2025
  deck said ₹75L–₹1Cr; the top of that range, rounded, with the extra going to
  go-to-market — which is where a room-level cold start is won or lost.
- **What it runs on today** — the line that makes the ask credible: the API
  and database on Railway, four sites on Vercel Hobby, builds on EAS, mail on
  Resend, media on Tigris, moderation on the OpenAI moderation endpoint (free),
  errors on Sentry's free tier. **Total infrastructure well under ₹5,000 a
  month** — confirm the exact figure from Railway billing before the meeting
  and put it on the slide. Money is not going to servers.
- **Use of funds, 12 months (₹1 Cr):**

  | Share | ₹ | What |
  |---|---|---|
  | 45% | 45L | **Product + team.** Two hires — a mobile engineer and a product designer — plus modest founder stipends. Ships groups, hotspots, and moderation as a first-class area |
  | 35% | 35L | **Go-to-market, Bengaluru.** Organiser partnerships, presence at 25+ recurring events, creator/meme content, referral incentives for the first rooms |
  | 12% | 12L | **Operations.** Trademark, app-store and legal, accounting, infrastructure as it stops being free |
  | 8% | 8L | **Reserve.** |

- **What it buys, stated as outcomes, not dates:** the QR code standard at
  **25 recurring Bengaluru events** · groups shipped · the first honest D7/D30
  retention curve (the activity table does not exist yet, and retention cannot
  be backfilled — `ROADMAP.md` §8b) · connections-per-attendee measured across
  real rooms · a second city ready to open · the numbers a seed round needs.

### 13 · Why now / why us

Replace "Why we will make you rich" with **Why now**:

1. **The IRL turn is real and it is 2026's story.** Bumble is teasing a
   swipe-free future and doubling down on group meetups; Tinder is running
   in-person events; Timeleft, 222 and Pie all sell dinners with strangers.
   Every one of them manufactures the occasion. We start from the event that
   already exists.
2. **Nobody verifies presence.** Festival Mode verifies a badge; Happn a
   crossed path; Whova a login. We verify the door.
3. **The organiser gets us into the room for free.** Room-level liquidity is
   the hard cold start, and a QR code on a screen solves it one night at a time.
4. **Groups are the retention loop the event can't be.** The event is
   temporary; the group persists.
5. **Moderation is the product, not compliance.** Yik Yak died of harassment,
   not of context. The difference here is a GPS-verified human behind every
   pseudonym and peer ratings that go to moderation rather than to a leaderboard.

Drop: "worth billions", "operating system", "make you rich".

---

## Access

The page is public today. Options:

- **Leave public** — simplest; nothing on it is confidential once the numbers
  are honest.
- **Light gate** — a shared password via the existing `middleware.ts` (check a
  cookie on the `pitch.` host, show a one-field form otherwise). ~20 lines, no
  dependency. Recommended if the ask and use-of-funds go on the page.

**Default: gated**, since the ask and use-of-funds are on the page. Prompt 5 in
`LOVABLE-PROMPTS.md` builds the courtesy gate.

## Still open on this page

1. Survey *n* — until known, say "our 2025 survey" with no n
2. Exact monthly infrastructure figure from Railway billing (replace "under ₹5,000")
3. The ask figures above are working numbers — adjust before the first meeting

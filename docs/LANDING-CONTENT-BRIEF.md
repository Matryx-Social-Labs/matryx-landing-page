# Matrix Social Labs — landing page content brief

**Date:** 2026-09-21
**For:** the Lovable rebuild of `matrixsociallabs.com` and `pitch.matrixsociallabs.com`
**Status:** ready to paste. Facts confirmed 2026-09-21; the few open items are in §12
**Product covered:** Blend'n only. No other studio product is named on the site.

This is every fact, every claim and every line of copy the site needs, in page
order, with the source for each claim. It was written by reading the three
product repos (`blendn-admin`, `blendn`, the two Blend'n marketing sites), the
approved product thesis, the August 2026 positioning briefs, and the pitch deck,
and by checking every domain and store link live.

**The one rule.** Nothing on the site claims a feature the product does not
have. `blendn-admin/docs/ROADMAP.md` is the source of truth for what exists and
it literally started as a list of things a Blend'n site promised that the
product did not do. Every feature line below is marked **built** or **coming**.

---

## 0. How to use this with Lovable

1. Paste **§3 (positioning)** and **§10 (voice + never-say list)** into the
   project's system prompt or first message. They govern every section.
2. Build one section at a time from **§6**, in order. Each has the final copy,
   the intent, and what is deliberately absent.
3. The open items (survey n, launch date, screenshots) are listed in §12; none blocks the build.
4. `/pitch` is a separate page with its own brief: `docs/PITCH-REFRESH.md`.
5. Keep the existing `app/api/contact/route.ts` (Resend) and add the early-access
   route in **§7**. Keep `middleware.ts` + `vercel.json` (host-rewrite for the
   pitch subdomain) — they work today.

---

## 1. Company facts

| | |
|---|---|
| Brand name | **Matrix Social Labs** |
| Legal name | **Matryx Social Labs Private Limited** |
| Nature | Startup studio. Builds socially-driven digital products; Blend'n is the first and, for now, the only one shown |
| Registered office | No 12, 11th Cross, near Kittur Rani Chennamma Road, Bendre Nagar, Banashankari 2nd Stage, Bangalore South, Bengaluru, Karnataka 560070, India *(from `blendn-admin/docs/legal/privacy-policy.html`)* |
| CIN | **U62099KA2025PTC211108** |
| Founded | **2025**, Bengaluru (the CIN encodes KA · 2025) |
| Tagline (keep) | **Digital products with a heartbeat.** |
| General email | contact@matrixsociallabs.com |
| Privacy email | privacy@blendn.app |
| LinkedIn | https://www.linkedin.com/company/matrix-social-labs/ |
| Instagram (studio) | https://www.instagram.com/matrix.social.labs/ |
| Instagram (Blend'n) | https://www.instagram.com/blendn.social/ |

### Founders (three, no others)

| Name | Title | One line | Email | LinkedIn |
|---|---|---|---|---|
| Sagar Kishore | Founder & CEO | Product, UX, community psychology, the founder narrative. Envisioned Blend'n's vibe-first approach to real-world connection | sagar.kishore@matrixsociallabs.com | https://www.linkedin.com/in/sagarkishore/ |
| Hemanth Ramesh | Co-founder & CTO | Architecture, data systems, real-time infrastructure. Builds the technology that makes safe, real-time connection possible | hemanth.ramesh@matrixsociallabs.com | https://www.linkedin.com/in/hemanthr04/ |
| Likhith Gowda | Co-founder & COO | Brand, storytelling, growth, partnerships | likhith.gowda@matrixsociallabs.com | https://www.linkedin.com/in/likhith-gowda-hc/ |

Photos exist: `public/sagar.jpeg`, `public/hemanth.jpeg`, `public/likhith.jpeg`.
COO is confirmed (2026-09-21); the pitch deck's "CMO" is superseded.

---

## 2. Domains and subdomains

| Host | What it is | Status (checked 2026-09-21) |
|---|---|---|
| `matrixsociallabs.com` | Studio site — this brief | Live (Vercel, `matryx-landing-page`) |
| `pitch.matrixsociallabs.com` | Investor pitch. Host-rewrite of `/pitch` on the same project | Live. See `docs/PITCH-REFRESH.md` |
| `blendn.app` | Blend'n attendee site (separate Lovable repo `blendnlanding`) | Live. Hosts `/privacy`, `/terms`, `/community-guidelines` |
| `organizers.blendn.app` | Blend'n organiser & venue site (separate Lovable repo `blendnorglanding`) | Live. **American spelling.** `organisers.` does not resolve |
| `dashboard.blendn.app` | Organiser dashboard. `/apply` is the public organiser application; `/claim` for venues | Live |
| `api.blendn.app` | Mobile API. `/api-docs` is public Swagger | Live |

The studio site **links out** to all of these. It does not duplicate them:
attendee conversion belongs on `blendn.app`, organiser conversion on
`organizers.blendn.app`. The studio site's job is to say who we are, what
Blend'n is and why, who built it, and how to reach us — and to send each
audience to the right door.

Suggested new subdomain, optional: none needed. Do not add `careers.` or
`blog.` until there is content for them.

---

## 3. Positioning

### 3.1 What Blend'n is, in the product's own words

> **Not an event networking app. A way to approach someone at an event without
> risking rejection.**
> — `blendn-admin/docs/ROADMAP.md`, "What this product is"

People are shy or scared to approach others at events, parties and concerts,
because they do not know whether the other person is willing to meet.
Everything in the product is mechanism for that one problem:

| Piece | What it does for the problem | Status |
|---|---|---|
| GPS check-in at the door | They are actually here, actually real, right now. No catfish. | **built** |
| Pseudonym by default | You are "Cosmic Panda" in the room until you choose otherwise. Expressing interest costs nothing. | **built** |
| Mutual consent opens the conversation | You never approach someone who has not already said yes. Rejection risk is zero. | **built** |
| The room — a chat scoped to this event, right now | A reason to say something at all, about a thing you are both currently at. | **built** |
| The board — "going alone, looking for somebody to go with" | Nobody has to walk in alone. | **built** (pre-event, RSVP-gated, pseudonymous) |
| Group check-in and group-to-group matching | Nobody approaches alone, nobody is rejected alone. | **coming** — not built in any form yet |
| Hotspots — Go Live at a venue for a bounded window | The same mechanic outside of organised events. | **coming soon** — venues API shipped, the Go Live gate is not built |

### 3.2 Three ways to say it — pick one for the hero

All three are true. They differ in who they speak to first.

**A. The fear (recommended).** Names the problem the product exists for.
Works for dating, friends and networking without choosing between them.

> **Walk over. They already said yes.**
> Blend'n is how you meet the people at the event you're actually at — without
> the risk of being turned down. Everyone is verified to be in the room, nobody
> sees your name until you both want them to, and a conversation only opens
> when both of you have said yes.

**B. The mechanism.** The one claim no competitor can make. Bluntest; tests
best with a Bengaluru audience in their twenties; the August briefs proposed it
for the attendee `/join` page.

> **You can't catfish someone standing in the same room.**
> Blend'n checks you in with GPS, keeps you pseudonymous until you both say
> yes, and only ever shows you people who are actually here, right now.

**C. The category.** Safest for a studio page that also has to talk to
organisers and investors. Least distinctive.

> **Real connection, in real time, at real events.**
> Blend'n is a privacy-first way to meet the people around you at events and
> venues — verified by presence, protected by anonymity, opened by mutual
> consent.

**Decided 2026-09-21: A is the hero H1, B is the "How it works" H2, the
tagline stays as the hero eyebrow and the page title.** C is not used. The line the site actually ends up with should come from the
assignment the thesis still owes: fifteen people at three events, asked what
stopped them approaching someone. Whatever they say replaces A.

### 3.3 Why this framing and not the old one

The December 2025 site said Blend'n "blends dating, networking, friendship and
business connections" and the pitch called it "the operating system for
India's live experiences". Both were true as ambitions and neither says why
someone would open the app tonight. The 2026 IRL wave makes the sharper framing
more valuable, not less: Bumble is "teasing a swipe-free future" and doubling
down on group meetups (TechCrunch, Aug 2026), Tinder is running IRL events
(TechCrunch, Mar 2026), and Timeleft, 222 and Pie all match strangers into
dinners. Every one of them **manufactures** the occasion. Blend'n is the only
one that starts from an event that already exists, verifies who is physically
in it, and removes the fear of walking over. That is the slot.

### 3.4 Where Blend'n sits against everyone else

| | Shared context (same event) | Verified presence (GPS, now) | Real time | Pseudonymous until mutual yes |
|---|---|---|---|---|
| Tinder / Bumble / Hinge | No | No | No | No |
| Tinder Festival Mode | Yes (badge, up to a month early) | **No** | No | No |
| Happn (180M users) | Crossed paths, 250 m | Proximity, retrospective | No | No |
| Timeleft / 222 / Pie / Bumble Plans | Manufactured dinner or group | Booking, not presence | No | No |
| Whova / Brella / Swapcard / KonfHub | Yes (registration) | No — a login | No | No |
| **Blend'n** | **Yes** | **Yes — at the door** | **Yes** | **Yes** |

Use this as a simple 4-column tick grid on the site if a comparison is wanted.
Do not name KonfHub as a competitor on the public page — they are the Bengaluru
incumbent for ticketing and Q&A, and we do not do either; the honest line is
"we do not sell tickets or run polls".

---

## 4. How Blend'n works — the attendee, accurately

Use this to write "how it works" and to brief any illustrator. Every step is
what the app does today unless marked.

**Tabs in the app today:** *Pulse* (events in your city) · *Going* (events you
said yes to and are checked into) · *Banter* (your rooms and conversations) ·
*Me*.

1. **Find the night.** Pulse shows what is on in your city — pick the city,
   browse by category. RSVP if you want; it is not required to check in.
   Events carry a minimum age and 18+ is enforced for anything tagged dating.
2. **Say you're going alone, if you are.** The board on an event is for people
   who RSVP'd and would rather not walk in by themselves. It is pseudonymous like
   everything else. *(built)*
3. **Check in at the door.** GPS against the organiser's geofence, which
   covers the queue outside. There is no manual check-in and no override; that
   is what makes every number in the product real. Check-in never turns you
   away at capacity — capacity is the organiser's signal, not a door policy.
4. **You're in the room.** A chat for this event, open while it runs and for
   24 hours after. You are "Cosmic Panda" (or whatever pseudonym the room gave
   you) until you choose to be public — per event, your call, default off.
   Every message passes moderation before anyone sees it.
5. **See who you'd get on with.** The room's roster shows cards that name what
   you share — *"you both picked Techno and Board games. Both here to network."*
   — never a face, never a percentage. Ranked on shared interests (rare ones
   count more), shared intent (dating / networking / friendship / just here),
   same field of work in larger rooms, and whether you have been at the same
   events before. Still-in-the-room beats gone-home.
6. **Say yes.** Like someone. If they like you back, a conversation opens and
   identity is exchanged. Or send a message request with a note; if they
   accept, same result. Nothing else opens a conversation. Both require having
   been in the same room.
7. **Afterwards.** Rate the people you actually met, once the event has ended.
   That rating goes to moderation only — the person you rated never sees it,
   and it is never averaged into a score. Rate the event too (that one is
   public to the organiser).

**Coming — say so plainly on the site:**

- **Groups.** Check in with your friends; two groups both opt in and the app
  tells you where the other one is. Nobody approaches alone.
- **Hotspots.** Go Live at a venue for 20, 45 or 60 minutes and see who else
  has. Nobody is visible who has not chosen to be, and only for that window.

**The rules that do not bend** (each is enforced by a test, not by memory —
`blendn-admin/docs/USER_JOURNEY.md`):

- GPS check-in is what makes attendance real. No manual check-in, no override.
- The room is pseudonymous by default.
- Mutual consent opens a conversation. Nothing else.
- Peer ratings are never visible to the person rated.
- Check-in never refuses.

Add for the site: every profile photo is checked before it is shown; blocking
someone removes them from your room, your requests and your notifications in
both directions; reports reach a human and a suspension reaches the phone.

---

## 5. What organisers and venues get — accurately

The organiser dashboard is free. Internally it is understood as the
distribution channel, not the product: we need a QR code on the screen, not a
cheque. Say "free while we're building — we'll tell you before that changes",
which is the line the organiser site already uses.

**Two numbers nobody else has** (lead with these):

1. **Did anyone actually meet anyone.** Mutual connections per event, and the
   share of attendees who made at least one. Every organiser sells networking;
   none can measure it. Suppressed below eight attendees so a number never
   names a person. *(built — `lib/connection-metrics.ts`)*
2. **Live occupancy against licensed capacity — for the whole building.** A
   venue running two events at once gets one number for how many people are
   inside, from GPS check-ins rather than bookings. It is the number a fire
   officer asks for. *(built — `lib/building-occupancy.ts`)*

**Also built, all verified by driving the dashboard (`docs/LIVE-EVENT-INSIGHTS.md`):**

- GPS-verified attendance — who turned up, not who said they would; new vs
  returning; retention across a run
- Live: headcount inside (re-entry aware), arrival curve, check-in rate,
  messages per minute, active chatters
- Live crowd mood from the room's own chat — positive / neutral / negative —
  and seven alerts with an owner and acknowledge/resolve: *safety*, *entry
  backing up*, *approaching capacity*, *over capacity*, *leaving early*, *mood
  sliding*, *room died*. Critical ones push to the phone.
- Announcements to the room; pinned organiser messages
- Post-event feedback digest, star ratings and distribution, CSV export with
  pseudonyms that cannot be reversed or matched across events
- Organisations with members, invites, roles, domain verification, audit log
- Venue owners: claim a venue, see utilisation, ratings and returning
  organisers, building occupancy across concurrent events, read-only access to
  events held there

**What organisers never get:** attendee identities from the room. Hosts see
pseudonyms everywhere except their own attendee roster, where they see names
and never emails. Say this — it is why attendees will trust the QR code.

**Not built, do not imply:** ticketing, payments, Q&A, polls, session-level
analytics, exhibitor lead capture, sponsor ROI reports. Sponsored messages in a
room exist behind an admin flag with no sponsor-facing surface; leave sponsors
off the site entirely.

---

## 6. matrixsociallabs.com — section by section

Order, intent, final copy. Anything in *italics after "Absent:"* is left out on
purpose — do not let the design tool add it back.

### 6.1 Nav

`Studio` · `Blend'n` · `For organisers` · `Team` · `Contact` · button
**Investors →** (links to `https://pitch.matrixsociallabs.com`)

### 6.2 Hero

- Eyebrow (mono): **MATRIX SOCIAL LABS — DIGITAL PRODUCTS WITH A HEARTBEAT**
- H1: **Walk over. They already said yes.**
- Sub: *We're a startup studio in Bengaluru building products that help people
  meet in the real world. Our first: **Blend'n** — a way to approach someone at
  an event without the risk of being turned down.*
- Primary CTA: **See how Blend'n works** → `#blendn`
- Secondary CTA: **Get early access** → `#early-access`
- Small line under CTAs: *Built in India, for a world that still believes in
  meeting in person.*

Absent: *live counters, avatars, "500+", "join thousands". There are no users
yet and the product is honest about that.*

### 6.3 The Studio

- Label: **The Studio**
- H2: **A studio for products that move people.**
- Body: *Matrix Social Labs (legally Matryx Social Labs Private Limited) is a
  product studio obsessed with three things: human connection, social dynamics
  and emotional resonance. We don't ship apps for the sake of it; we build
  things that make it easier to feel seen, included and connected — offline.
  Right now that means one product, built end to end by a founding team of
  three.*
- Three pillars (keep from the current site):
  - **Emotion-aware by design** — We start from feelings, not features.
  - **Digital × real-world** — Every product must make offline life better.
  - **Built to scale** — Experiments that can grow into independent brands.

### 6.4 Blend'n — the problem

- Label: **Flagship · Blend'n**
- H2: **Everyone at the event wants to meet someone. Almost nobody walks over.**
- Body: *You're at the meetup, the gig, the fest. There's someone you'd like to
  talk to. You don't, because you don't know if they want you to. Multiply that
  by every person in the room.*
- Three stat tiles, each with its source in small text:
  - **33%** of professionals say fear of rejection stops them approaching
    someone when networking; **42%** hold back because they feel they'd be
    imposing.
  - **43%** of Indians report feeling lonely; **27%** of 19–29-year-olds.
  - **52%** of dating-app users believe they've been catfished.
- Closing line: **It isn't a skills problem. It's a permission problem.**

### 6.5 Blend'n — how it works

- H2: **You can't catfish someone standing in the same room.**
- Four steps, illustrated with phone frames (record the real app —
  `PRODUCT_DEMO_GUIDE.md` has the specs):
  1. **Check in at the door.** GPS, against the venue's geofence. Everyone in
     the room is really in the room.
  2. **Be somebody else for the night.** You're *Cosmic Panda* until you say
     otherwise. The room, the roster, the requests — all pseudonymous.
  3. **See what you share, not who they are.** *"You both picked Techno and
     Board games."* Never a face, never a percentage.
  4. **Both say yes, then talk.** A like returned, or a request accepted, is
     the only thing that opens a conversation.
- Below: a row of five short "rules that don't bend" (from §4), styled as a
  guarantee, not a feature list.
- Pill on the section: **Groups — coming.** *Check in with your friends. Two
  groups both opt in and the app tells you where the other one is.*
- Pill on the section: **Hotspots — coming soon.** *Go Live at a venue for 20,
  45 or 60 minutes and see who else has. Nobody is visible who hasn't chosen
  to be.*

Absent: *"Wave", "blurred photos", "redacted usernames", "preference quiz",
"carousel of nearby profiles", airports/malls/stations as live hotspots. None
of that is how the shipped product works.*

### 6.6 For organisers and venues

- Label: **For organisers & venues**
- H2: **Free. Put a QR code on your screen.**
- Sub: *Your attendees came to meet people. Blend'n is how they do it — and how
  you find out whether they did.*
- Two headline numbers as large tiles:
  - **Connections made.** How many people actually met someone new at your
    event. Nobody else can measure it.
  - **Everyone in the building.** Live occupancy against your licensed
    capacity, across every event running at once, from GPS check-ins rather
    than bookings.
- Supporting bullets (built): GPS-verified attendance · live crowd mood read
  from the room's own chat · alerts when the queue backs up, the mood slides or
  capacity nears · announcements to the room · post-event feedback, ratings and
  export.
- Trust line: *You never see who your attendees are in the room. That's why
  they'll trust the code.*
- Price line: *Free while we're building. We'll tell you before that changes.*
- CTA: **List your event** → `https://dashboard.blendn.app/apply`
- Secondary: **How it works for organisers** → `https://organizers.blendn.app`
- Venue line: *Own a venue? Claim it and see utilisation, ratings and returning
  organisers.* → `https://dashboard.blendn.app/claim`

Absent: *tickets, payments, Q&A, polls, sponsor ROI, "analytics platform".*

### 6.7 Where we are

- H2: **Where we are, honestly.**
- Body: *Blend'n is in closed testing on iPhone and Android, starting in
  Bengaluru. The check-in, the room, the roster and mutual matching are built
  and running on real devices; the organiser dashboard is live for the first
  hosts. There are no user numbers on this page because there aren't any worth
  showing yet — when there are, they'll be real.*
- Three columns: **Built** (check-in · pseudonymous room · match cards ·
  mutual-consent conversations · organiser live view · venue building
  occupancy) · **In testing** (the full night, end to end, with real hosts in
  Bengaluru) · **Next** (groups · hotspots · more cities).
- Launch: **undated by decision** — the line reads *Launch follows closed testing.* and nothing more precise.

### 6.8 Waitlist

**Decided 2026-09-21: no download or testing links on the site while the app
is in internal testing.** Both stores' internal tracks need every tester's
email added by hand, so a public button would lead to a dead end. The section
is a plain waitlist instead; the list it builds is also the Android tester
list for later.

- H2: **Be first in Bengaluru.**
- Body: *We'll email you once, when Blend'n opens in your city. Nothing else.*
- Form: email · city (default Bengaluru) · platform (iPhone / Android) →
  `POST /api/waitlist`. Success: *You're on it. We'll write once.* No counter.
- §7 below is kept for when the public TestFlight link goes on the page.

### 6.9 Team

- Label: **Founders**
- H2: **Three people who care equally about the technology and the feeling.**
- Three cards from §1, photo, name, title, one line, LinkedIn + email icons.

Absent: *advisors, "team of 10+", hiring line — until true.*

### 6.10 Contact

- H2: **Let's build what's next.**
- Body: *If you run events, own a venue, or just recognise the problem — we'd
  like to talk.*
- Keep the existing form (name, email, message → Resend →
  contact@matrixsociallabs.com).
- Two direct lines: **Organisers & venues** → contact@matrixsociallabs.com ·
  **Investors** → `https://pitch.matrixsociallabs.com`

### 6.11 Footer

- Logo + *A startup studio building products that help people meet in the real
  world.*
- Columns: **Studio** (Studio · Blend'n · For organisers · Team · Contact ·
  Investors) · **Blend'n** (blendn.app · For organisers → organizers.blendn.app
  · Organiser dashboard → dashboard.blendn.app · API docs →
  api.blendn.app/api-docs) · **Legal** (Privacy → blendn.app/privacy · Terms →
  blendn.app/terms · Community guidelines → blendn.app/community-guidelines)
- Legal line: *© 2026 Matryx Social Labs Private Limited · CIN U62099KA2025PTC211108 ·
  Registered office: No 12, 11th Cross, Bendre Nagar, Banashankari 2nd Stage,
  Bengaluru 560070, India · Brand name: Matrix Social Labs*
- Socials: LinkedIn, Instagram (studio), Instagram (Blend'n), email.

---

## 7. Early-access flow — spec

**Why a form for Android and not for iPhone.** TestFlight external testing
supports a public link (up to 10,000 testers, no email needed). Google Play's
internal track does not: testers must be on a named list (or in a Google Group)
*and* click an opt-in URL, and the URL only works for people on the list. So
Android needs an email; iPhone does not.

**Form fields:** email (required) · platform (Android / iPhone / both) · city
(free text, default Bengaluru) · optional: "what events do you go to?"

**What happens on submit** (`app/api/early-access/route.ts`, same shape as the
existing contact route):

1. Validate + rate-limit like `app/api/contact/route.ts`.
2. Email contact@matrixsociallabs.com via Resend with the row.
3. Auto-reply to the tester: iPhone → the TestFlight link; Android → *"You'll
   get a Google Play invite from us within a day. Tap the opt-in link in it
   before opening the Play Store, or the app won't appear."* (That is the
   single most common Android "it didn't work" — `blendn/docs/TESTER_GUIDE.md`.)
4. Founder adds the Android email to the Play internal-testing list (or the
   Google Group pointed at it), which sends the opt-in URL.

**Store fact to know before launch:** a Play *personal* developer account must
run a closed test with 12 testers for 14 continuous days before production
access; organisation accounts are exempt. Matryx is a company, so it should be
exempt — verify in Play Console, do not assume (`blendn/docs/RELEASING.md`).

---

## 8. SEO and metadata

- Title: **Matrix Social Labs — Digital products with a heartbeat**
- Description: *Matrix Social Labs (Matryx Social Labs Private Limited) is a
  Bengaluru startup studio. Our first product, Blend'n, is a way to approach
  someone at an event without the risk of being turned down — GPS-verified,
  pseudonymous until you both say yes.*
- Keywords: Matrix Social Labs, Matryx Social Labs, Blend'n, Blendn, meet
  people at events, event app India, Bengaluru startup studio, anonymous event
  chat, real-time connection
- OG image: a phone frame of the room, not the logo. `public/matrix-logo.png`
  is fine as a fallback.
- Locale `en_IN`. Keep the JSON-LD `Organization` block: legal name, brand
  name, address, sameAs (LinkedIn, Instagram), founders.

---

## 9. Evidence table — every number, with its source

| Claim | Source |
|---|---|
| 33% fear rejection when networking; 42% feel they are imposing; 12% feel unworthy | Approach-anxiety thesis, 2026-08-08 (`~/.gstack/projects/Matryx-Social-Labs-Blendn-Admin/2026-08-08-design-approach-anxiety-thesis.md`), citing networking-anxiety research |
| 73% of Gen Z lonely at least sometimes; 62% globally find meaningful relationships hard | Same |
| India: 43% report loneliness; 27% among 19–29; Gen Z population 370M+ | Same |
| 52% of dating-app users believe they've met a catfish (62% recent users); FTC 70,000+ romance-scam reports 2024, $672M | Same |
| 84.8% miss events they didn't know about; 77.6% struggle to connect at events; 1.8% use a local discovery app; 50.3% uncomfortable starting conversations with strangers; 75.9% of respondents in Bangalore | Own survey, 2025 (pitch deck). Say "our 2025 survey"; n not stated until known |
| Happn 180M users | Thesis |
| Bumble swipe-free / IRL group meetups; Tinder IRL events | TechCrunch, 6 Aug 2026 and 12 Mar 2026 |
| India event-management software $372–634M (2025) → ~$1.5B by 2034 | IMARC / Grand View, via thesis |
| India events & exhibitions $6.15B (2026) → $9.04B (2031) | Mordor, via thesis |
| India MICE $4.59B (2026) → $14.62B (2033) | Coherent, via thesis |
| India dating apps $0.78B (2025) → $1.94B (2034), 28M active users | ReportCubes, via thesis |
| KonfHub: free for free events, 1.75% per ticket, WhatsApp built in | `blendn-admin/docs/ROADMAP.md`, India competitive check |

Anything not in this table does not go on the site.

---

## 10. Voice, and the never-say list

**Voice.** Plain, specific, slightly blunt. Short sentences. Concrete beats
abstract: *"42 people met someone new"* beats *"measure networking ROI"*. The
organiser site already sounds like this; match it.

**Never say:** platform · solution · seamless · engagement · ecosystem ·
AI-powered · revolutionary · operating system · "just another dating app" ·
"where events meet serendipity" · any user count · any connection count ·
"millions" · "thousands" · Wave · blurred photos · preference quiz · Hotspot
Mode as live · tickets · sponsors · analytics platform.

**Say instead:** the room · check in · pseudonym · both said yes · verified to
be here · free · Bengaluru first · in testing · coming.

---

## 11. Assets

| Have | Where |
|---|---|
| Studio logo | `public/matrix-logo.png` |
| Founder photos | `public/{sagar,hemanth,likhith}.jpeg` |
| Blend'n logo animation | `public/blendn-logo-animation.mp4` |
| Blend'n logo masters (1000 px, 1–2 MB, not for web) | `blendn-admin/docs/brand-assets/` |
| Blend'n web-ready marks | `blendn-admin/public/brand/monogram-gradient.png`, `lockup-white.png` |
| App palette / type | "Liquid Ember" tokens, Plus Jakarta Sans + Manrope (`blendn` app) — use for anything that shows the app |

**Need:** five real screen recordings or stills — check-in, the room, a match
card, a request/accept, the organiser live tab. Specs in
`PRODUCT_DEMO_GUIDE.md` (1080×1920, < 500 KB each, or one 45-second MP4 < 10 MB).
Record from the staging build, not a mock.

---

## 12. Every `[CONFIRM]` in one place

Resolved 2026-09-21: CIN, founding year, Likhith's title (COO), both LinkedIn
URLs, hero option (A), download links (none — waitlist instead).

Still open:

1. Survey *n* for the 2025 numbers — until known, say "our 2025 survey" with no n
2. Target public-launch month — **stays undated** until closed testing ends
3. Whether to show the comparison grid publicly (§3.4) — default: yes, on `/pitch` only
4. The five real screens for the phone frames — captured after the UI/UX pass
   (`docs/SCREEN-CAPTURE-PROMPT.md`)

---

## 13. What changed from the December 2025 site, for the record

| Was | Now | Why |
|---|---|---|
| "Blends dating, networking, friendship and business" | Approach-anxiety framing | It is what the product is (`ROADMAP.md`); the broad framing describes every social app |
| Wave to match · blurred photos · redacted usernames · quiz | Check in · pseudonym · shared-overlap cards · mutual yes | Those were the 2025 design; the shipped mechanics differ |
| Hotspot Mode as a live second mode with airports and malls | "Coming soon", venue Go Live | Gate not built (`docs/HOTSPOTS.md`) |
| "500+ connections this week", live avatars | Removed (shipped 2026-09-21) | Fabricated; no users yet |
| `organisers.blendn.app` | `organizers.blendn.app` | The first never resolved |
| Privacy / Terms → `#` | Real pages on blendn.app | Existed all along |
| Team of 3 with Likhith as COO; pitch had 5 | Three founders | Founder decision, 2026-09-21 |

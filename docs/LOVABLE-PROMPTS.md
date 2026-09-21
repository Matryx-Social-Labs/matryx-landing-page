# Lovable prompts — matrixsociallabs.com redesign

**Date:** 2026-09-21
**Companions:** `LANDING-CONTENT-BRIEF.md` (facts + sources), `PITCH-REFRESH.md`
(the `/pitch` route), `LOGO-BRIEF.md` (the mark), `public/brand/` (SVGs)

Lovable can read this repo over the GitHub API, so the first message is the
short **Message 1** below, which points it at Prompt 0. Prompt 0 is kept
self-contained anyway, so it also works pasted whole. Then run the follow-ups
one at a time, in order, checking each in the preview before the next.

Every line of copy below is final. Do not let Lovable "improve" copy: it will
add the words on the never-say list within two turns.

## Message 1 — repo-aware opener

```
Connect to github.com/Matryx-Social-Labs/matryx-landing-page and read these
files before doing anything: docs/LOVABLE-PROMPTS.md, docs/LANDING-CONTENT-BRIEF.md,
docs/LOGO-BRIEF.md, public/brand/msl-mark.svg, public/brand/msl-lockup.svg.

Then execute "Prompt 0" from docs/LOVABLE-PROMPTS.md exactly: it contains the
design direction ("paper by day, ember by night"), every design token, the
pulse-line brand device, the pseudonym easter egg, the never-say word list,
and the final copy for all 11 sections of "/". Use the copy verbatim. Use
public/brand/msl-mark.svg as the logo (not public/matrix-logo.png) and
public/sagar.jpeg, hemanth.jpeg, likhith.jpeg for the founders.

Constraints:
- Do NOT delete or edit .github/workflows/ci.yml, vercel.json, docs/, or
  public/brand/. Deployment is handled outside Lovable.
- If you rebuild on Vite instead of Next.js, port app/api/contact/route.ts to
  api/contact.ts as a Vercel serverless function (same Resend logic, same
  validation and rate limit) and add api/waitlist.ts alongside it. Keep the
  pitch.matrixsociallabs.com host rewrite in vercel.json and add an SPA
  fallback rewrite. Tell me explicitly if you change the framework.
- Leave "/pitch" as a routed placeholder; we do it after "/" is approved.

Build the whole "/" page now.
```

---

## Prompt 0 — the whole site, first message

```
You are building the marketing site for Matrix Social Labs, a startup studio
in Bengaluru, India. Legal name: Matryx Social Labs Private Limited. Tagline:
"Digital products with a heartbeat." Its first and only public product is
Blend'n, a mobile app that lets you approach someone at an event without the
risk of being turned down. Blend'n is pre-launch (closed testing). There are
NO user numbers, NO testimonials and NO download links yet — the site must
never invent any.

STACK: Vite + React + TypeScript + Tailwind + shadcn/ui (your defaults),
React Router with two routes: "/" (the studio site, one long page with anchor
sections) and "/pitch" (investor page, built in a later prompt — create the
route with a placeholder for now). Forms POST JSON to "/api/contact" and
"/api/waitlist" (serverless functions I will add later — just build the fetch
and the success/error states). Mobile-first, Lighthouse ≥ 95 on mobile, no
layout shift, respects prefers-reduced-motion, WCAG AA contrast, real <button>
and <a> elements, visible focus rings, alt text on everything.

DESIGN DIRECTION — "paper by day, ember by night". This is a studio, not a
SaaS dashboard. Warm, editorial, human, a little blunt. No glassmorphism, no
particle backgrounds, no gradient blobs, no 3D renders, no stock "diverse team
laughing at laptop", no AI-looking illustrations, no loader animation.

Tokens:
- paper #F6F1E8 (page background), paper-2 #EDE6DA (cards on paper)
- ink #14110E (text on paper), ink-2 #5C544B (secondary text)
- ember #E4572E (the studio accent — buttons, links, the pulse line)
- night #0F0E0E (the Blend'n section background — the product's own dark)
- night-surface #272525, night-text #FFFFFF, night-text-2 #AEAAAA
- ember-glow: linear-gradient(90deg, #FF906D, #FF6D8D) — used ONLY inside the
  Blend'n night section, because it is the app's own gradient
- radius: 16px cards, 999px pills; borders 1px ink at 12% opacity on paper,
  white at 10% on night
- type: display "Fraunces" (variable, weight 500–600, optical size large,
  slight negative tracking) for H1/H2; "Manrope" for everything else (500 body,
  700 for UI). Labels and the "rules" section in "JetBrains Mono", uppercase,
  tracking 0.12em, 12px. Load from Google Fonts with display=swap.
- spacing: sections 96px vertical on desktop, 64px mobile; max content width
  1120px; body text max 64ch.

THE BRAND DEVICE — the pulse line. A 1px horizontal line (ink at 20% on paper,
white at 15% on night) that carries one heartbeat blip: flat, small bump,
sharp spike up, sharp spike down, back to flat (an ECG beat). It appears:
under the H1 in the hero (draws itself once on load, 900ms, ease-out; static
if reduced-motion), as the divider between every section (static), and as the
hover underline on nav links (the blip slides along on hover). The logo is an
"M" whose valley is the same heartbeat — I will supply the SVG; for now use a
placeholder <svg> with a bold "M" and put it top-left with the wordmark
"Matrix" (Manrope 700) over "SOCIAL LABS" (Manrope 500, tracking 0.2em, 62%
opacity).

MEMORABLE DETAIL — the pseudonym. In the "How it works" section, step 2 shows
a small card: "Tonight you'd be" + a generated name like "Cosmic Panda" +
a "shuffle" icon button. Client-side only: pick adjective + animal from two
short arrays (Cosmic, Neon, Quiet, Velvet, Electric, Lucky, Midnight, Amber,
Brisk, Golden × Panda, Falcon, Otter, Heron, Lynx, Tiger, Sparrow, Fox, Koala,
Wolf). New name on click, with a 200ms crossfade. This is how the real app
names people in a room, so it is the truest demo the site can give.

NEVER USE THESE WORDS anywhere on the site: platform, solution, seamless,
engagement, ecosystem, AI-powered, revolutionary, operating system, dating
app, serendipity, wave, swipe, blurred photos, preference quiz, join
thousands, millions, any number of users or connections, download, TestFlight,
Play Store, tickets, sponsors, analytics platform.

PAGE "/" — sections in this order, with this copy verbatim:

1. NAV (sticky, paper with 80% opacity + backdrop blur 8px on scroll):
   left: logo + wordmark. right: Studio · Blend'n · For organisers · Team ·
   Contact · a pill button "Investors →" linking to https://pitch.matrixsociallabs.com
   Mobile: hamburger → full-screen sheet, same items, big type.

2. HERO (paper). Eyebrow (mono): "MATRIX SOCIAL LABS — DIGITAL PRODUCTS WITH A HEARTBEAT"
   H1 (Fraunces, 56–88px fluid): "Walk over. They already said yes."
   Pulse line under it.
   Sub (Manrope 20px, ink-2, max 56ch): "We're a startup studio building
   products that help people meet in the real world. Our first: Blend'n — a
   way to approach someone at an event without the risk of being turned down."
   Buttons: primary (ember pill) "See how Blend'n works" → #how ·
   secondary (outline) "Join the waitlist" → #waitlist
   Small line under buttons (mono, ink-2): "Built in India, for a world that
   still believes in meeting in person."
   Right side on desktop / below on mobile: NOT a phone mockup yet. Use a
   large, quiet typographic object: the word "Blend'n" in Fraunces at 160px,
   ember, 12% opacity, cropped by the section edge, with the pulse line
   passing through it. I will replace this with a real screen later.

3. THE STUDIO (paper-2 band). Label (mono): "THE STUDIO"
   H2: "A studio for products that move people."
   Body: "Matrix Social Labs (legally Matryx Social Labs Private Limited) is a
   product studio obsessed with three things: human connection, social
   dynamics and emotional resonance. We don't ship apps for the sake of it;
   we build things that make it easier to feel seen, included and connected —
   offline. Right now that means one product, built end to end by a founding
   team of three."
   Three pillars as plain cards (no icons, a mono number 01/02/03 top-left):
   "Emotion-aware by design — We start from feelings, not features."
   "Digital × real-world — Every product must make offline life better."
   "Built to scale — Experiments that can grow into independent brands."

4. THE PROBLEM (paper). Label: "FLAGSHIP · BLEND'N"
   H2: "Everyone at the event wants to meet someone. Almost nobody walks over."
   Body: "You're at the meetup, the gig, the fest. There's someone you'd like
   to talk to. You don't, because you don't know if they want you to.
   Multiply that by every person in the room."
   Three stat tiles (Fraunces number 64px ember, Manrope caption, mono source
   line 11px ink-2):
   "33%" — "of professionals say fear of rejection stops them approaching
   someone when networking; 42% hold back because they feel they'd be
   imposing." source: "Networking-anxiety research, 2025"
   "43%" — "of Indians report feeling lonely; 27% of 19–29-year-olds."
   source: "India loneliness data, 2025"
   "52%" — "of dating-app users believe they've been catfished."
   source: "Dating-app survey, 2025"
   Closing line (Fraunces 28px): "It isn't a skills problem. It's a
   permission problem."

5. HOW IT WORKS (id="how", NIGHT section: background night, text white, ember
   gradient allowed here only). Label: "HOW BLEND'N WORKS"
   H2: "You can't catfish someone standing in the same room."
   Four steps, vertical on mobile, 2×2 on desktop, each: mono step number,
   Manrope 700 title, body, and a 9:19.5 phone-shaped frame (night-surface,
   radius 40px, 1px white/10 border) as a placeholder for a screenshot I will
   add later — put the step number large inside the frame for now.
   01 "Check in at the door." — "GPS, against the venue's geofence. Everyone
   in the room is really in the room."
   02 "Be somebody else for the night." — "You're Cosmic Panda until you say
   otherwise. The room, the roster, the requests — all pseudonymous." (This
   step carries the "Tonight you'd be" pseudonym card described above.)
   03 "See what you share, not who they are." — "'You both picked Techno and
   Board games.' Never a face, never a percentage."
   04 "Both say yes, then talk." — "A like returned, or a request accepted,
   is the only thing that opens a conversation."
   Below the steps, a block titled (mono) "THE RULES THAT DON'T BEND", five
   lines in JetBrains Mono 14px, each with a small ember square bullet:
   "GPS check-in is what makes attendance real. No manual check-in, no override."
   "The room is pseudonymous by default."
   "Mutual consent opens a conversation. Nothing else."
   "Ratings you give about people go to moderation. The person rated never sees them."
   "Check-in never turns you away."
   Then two small "coming" cards side by side (night-surface, mono label
   "COMING" in ember):
   "Groups" — "Check in with your friends. Two groups both opt in and the app
   tells you where the other one is. Nobody approaches alone."
   "Hotspots" — "Go Live at a venue for 20, 45 or 60 minutes and see who else
   has. Nobody is visible who hasn't chosen to be."

6. FOR ORGANISERS & VENUES (id="organisers", paper). Label: "FOR ORGANISERS &
   VENUES"
   H2: "Free. Put a QR code on your screen."
   Sub: "Your attendees came to meet people. Blend'n is how they do it — and
   how you find out whether they did."
   Two big tiles (paper-2, Fraunces title 32px):
   "Connections made." — "How many people actually met someone new at your
   event. Nobody else can measure it."
   "Everyone in the building." — "Live occupancy against your licensed
   capacity, across every event running at once, from GPS check-ins rather
   than bookings."
   Then a single row of five short items (mono): "GPS-verified attendance" ·
   "Live crowd mood, read from the room's own chat" · "Alerts when the queue
   backs up, the mood slides or capacity nears" · "Announcements to the room"
   · "Post-event feedback, ratings and export"
   Trust line (Manrope 18px, ink): "You never see who your attendees are in
   the room. That's why they'll trust the code."
   Price line (mono, ink-2): "Free while we're building. We'll tell you before
   that changes."
   Buttons: primary "List your event" → https://dashboard.blendn.app/apply ·
   secondary "How it works for organisers" → https://organizers.blendn.app
   Venue line under the buttons: "Own a venue? Claim it and see utilisation,
   ratings and returning organisers." linking "Claim it" →
   https://dashboard.blendn.app/claim

7. WHERE WE ARE (paper-2 band). H2: "Where we are, honestly."
   Body: "Blend'n is in closed testing on iPhone and Android, starting in
   Bengaluru. The check-in, the room, the roster and mutual matching are built
   and running on real devices; the organiser dashboard is live for the first
   hosts. There are no user numbers on this page because there aren't any
   worth showing yet — when there are, they'll be real."
   Three columns with mono headers:
   BUILT: Check-in · Pseudonymous room · Match cards · Mutual-consent
   conversations · Organiser live view · Venue building occupancy
   IN TESTING: The full night, end to end, with real hosts in Bengaluru
   NEXT: Groups · Hotspots · More cities

8. WAITLIST (id="waitlist", NIGHT section, compact). H2: "Be first in
   Bengaluru."
   Body: "We'll email you once, when Blend'n opens in your city. Nothing
   else."
   Form: email (required) · city (text, placeholder "Bengaluru") · platform
   (segmented: iPhone / Android) · button "Put me on the list" (ember
   gradient). POST JSON {email, city, platform} to /api/waitlist. Success
   state replaces the form: "You're on it. We'll write once." Error state
   inline under the button. No "join N others" counter.

9. TEAM (id="team", paper). Label: "FOUNDERS"
   H2: "Three people who care equally about the technology and the feeling."
   Three cards, portrait 4:5 image placeholder (I will upload photos), name
   (Manrope 700 20px), title (mono), one line, two icon links (LinkedIn,
   email):
   "Sagar Kishore" — "FOUNDER & CEO" — "Product, UX, community psychology,
   the founder narrative." — mailto:sagar.kishore@matrixsociallabs.com,
   https://www.linkedin.com/in/sagarkishore/
   "Hemanth Ramesh" — "CO-FOUNDER & CTO" — "Architecture, data systems,
   real-time infrastructure." — mailto:hemanth.ramesh@matrixsociallabs.com,
   https://www.linkedin.com/in/hemanthr04/
   "Likhith Gowda" — "CO-FOUNDER & COO" — "Brand, storytelling, growth,
   partnerships." — mailto:likhith.gowda@matrixsociallabs.com,
   https://www.linkedin.com/in/likhith-gowda-hc/

10. CONTACT (id="contact", paper-2). H2: "Let's build what's next."
    Body: "If you run events, own a venue, or just recognise the problem —
    we'd like to talk."
    Form: name · email · message (textarea, placeholder "Tell us about your
    event, your venue, or the idea.") · button "Send". POST JSON {name, email,
    message} to /api/contact. Success: "Thank you — we'll be in touch."
    Beside the form, two direct lines: "Organisers & venues →
    contact@matrixsociallabs.com" and "Investors → pitch.matrixsociallabs.com".

11. FOOTER (night). Logo + "A startup studio building products that help
    people meet in the real world."
    Columns: STUDIO (Studio, Blend'n, For organisers, Team, Contact,
    Investors) · BLEND'N (blendn.app → https://blendn.app · For organisers →
    https://organizers.blendn.app · Organiser dashboard →
    https://dashboard.blendn.app · API docs → https://api.blendn.app/api-docs)
    · LEGAL (Privacy → https://blendn.app/privacy · Terms →
    https://blendn.app/terms · Community guidelines →
    https://blendn.app/community-guidelines)
    Social icons: LinkedIn https://www.linkedin.com/company/matrix-social-labs/
    · Instagram https://www.instagram.com/matrix.social.labs/ · Instagram
    (Blend'n) https://www.instagram.com/blendn.social/ · mail
    contact@matrixsociallabs.com
    Legal line (mono 11px, night-text-2): "© 2026 Matryx Social Labs Private
    Limited · CIN U62099KA2025PTC211108 · Registered office: No 12, 11th Cross, Bendre
    Nagar, Banashankari 2nd Stage, Bengaluru 560070, India · Brand name:
    Matrix Social Labs"

HEAD: title "Matrix Social Labs — Digital products with a heartbeat";
meta description "Matrix Social Labs (Matryx Social Labs Private Limited) is
a Bengaluru startup studio. Our first product, Blend'n, is a way to approach
someone at an event without the risk of being turned down — GPS-verified,
pseudonymous until you both say yes."; og:locale en_IN; JSON-LD Organization
with legalName, brand, address, sameAs (the LinkedIn + Instagram URLs) and
the three founders as Person.

Build the whole page now. Use the exact copy. There are no placeholders left
in the copy; if you think one is missing, ask instead of inventing.
```

---

## Prompt 1 — hero and pulse line polish

```
Hero: make the pulse line the only motion on the page. It should draw from
left to right under the H1 over 900ms after fonts load, with the blip in the
last third of the line. On prefers-reduced-motion, render it fully drawn.
Nav links: on hover, the blip slides along the 1px underline (300ms). Check
the H1 wraps to at most three lines at 390px wide and two at 1280px. The
"Blend'n" typographic object on the right must never overflow horizontally
on mobile — hide it below 900px.
```

## Prompt 2 — the night section

```
"How it works" and "Waitlist" are the only night sections. Ensure the
transition paper → night is a hard edge, not a gradient. Inside night, the
only colour besides white/greys is the ember gradient (#FF906D → #FF6D8D),
used on: the primary button, the "COMING" labels, the pseudonym name text,
and the small square bullets in "The rules that don't bend". Nothing else.
Phone frames: 9:19.5, radius 40px, 1px white/10 border, inner background
#141313, a 6px white/20 notch pill at the top. Keep them empty apart from
the large step number in Fraunces at 20% white.
```

## Prompt 3 — accessibility and performance pass

```
Run through: every image has alt (decorative ones alt=""); all form fields
have <label>s; focus is visible on paper AND night; tab order follows the
visual order; the mobile nav traps focus and closes on Escape; headings are
a single H1 then H2s in order; colour contrast passes AA (check ink-2 on
paper-2, and night-text-2 on night). Lazy-load below-the-fold images, set
width/height on all images, preload the two font files actually used.
Report Lighthouse mobile scores.
```

## Prompt 4 — the /pitch route

```
Build "/pitch" as a separate long page, same tokens, night background
throughout with paper "cards" for data, a thin progress bar (ember) at the
top that fills with scroll, and a left-hand mono section index on desktop
(01–13) that highlights the active section. Sections and copy come from the
next messages, one section per message. Add a "Back to matrixsociallabs.com"
link in the nav and no other nav items.
```

Then paste each section from `PITCH-REFRESH.md`, 1 → 13, one message each,
the working ask figures are already in it.

## Prompt 5 — password gate for /pitch (optional)

```
Add a light gate to "/pitch": if sessionStorage has "pitch-ok", render the
page; otherwise render a centred paper card on night with the logo, the line
"This page is for investors we're talking to.", a password field and a
"Continue" button. The password is checked client-side against an env var
VITE_PITCH_PASSWORD (I will set it). On success, set sessionStorage
"pitch-ok" and render the page. This is a courtesy gate, not security — say
so in a code comment.
```

---

## After Lovable — the handover (done 2026-09-21)

**Done.** `/` and `/pitch` were ported from `paper-ember` into this repo
(commits `3a95d4b`, and the pitch commit after it); Lovable's repo is the design
reference, this one is production. Kept for the record:

Lovable creates its own GitHub repo. When the design is approved:

1. Add `.github/workflows/ci.yml` (same as this repo's) and the three secrets
   to the Lovable repo.
2. Add `api/contact.ts` and `api/waitlist.ts` as Vercel serverless functions
   (Resend, same validation as today's `app/api/contact/route.ts`).
3. Add `vercel.json`: SPA fallback + the `pitch.matrixsociallabs.com` host
   rewrite to `/pitch` + the `X-Content-Type-Options` header.
4. Switch the Vercel project's framework preset from Next.js to Vite.
5. Push — CI deploys to the same project, the domain does not move.
6. Replace the logo placeholder with `public/brand/msl-mark.svg`, drop in the
   founder photos, add the real screenshots into the phone frames.

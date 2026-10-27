import type { Metadata } from "next";
import Image from "next/image";
import { cookies } from "next/headers";
import { PitchRail } from "@/components/pitch/rail";
import { ScreenStory } from "@/components/site/screen-story";
import { screens } from "@/components/site/screens";
import { founders } from "@/components/site/sections";
import { SplitStage } from "@/components/site/split-stage";
import { PITCH_URL, SITE_URL } from "@/lib/site";
import { PitchGate } from "./gate";

// Decided per request, never at build: PITCH_PASSWORD is a runtime secret and
// is empty during a CI `vercel build`, which would otherwise prerender the page
// public and the gate would never run.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blend'n — investor pitch · Matrix Social Labs",
  description: "Blend'n removes the fear of walking over to someone at an event. The organizer dashboard is how we get into the room.",
  robots: { index: false, follow: false },
  // Not the company page's canonical (inherited from the layout): this page has
  // its own host and is never indexed.
  alternates: { canonical: null },
  openGraph: { url: PITCH_URL, title: "Blend'n — investor pitch · Matrix Social Labs" },
};

// Content follows docs/PITCH-REFRESH.md, section for section. Numbers that are
// working figures are labelled as such on the page; nothing here is traction.
const sections = [
  { id: "cover", number: "01", title: "Cover" },
  { id: "problem", number: "02", title: "Problem" },
  { id: "solution", number: "03", title: "Solution" },
  { id: "demo", number: "04", title: "Product" },
  { id: "market", number: "05", title: "Market" },
  { id: "model", number: "06", title: "Business model" },
  { id: "competition", number: "07", title: "Competition" },
  { id: "built", number: "08", title: "What's built" },
  { id: "gtm", number: "09", title: "Go-to-market" },
  { id: "team", number: "10", title: "Team" },
  { id: "progress", number: "11", title: "Progress" },
  { id: "ask", number: "12", title: "The ask" },
  { id: "why-now", number: "13", title: "Why now" },
];

const mono = "font-mono text-xs font-bold uppercase tracking-[0.12em]";
const tile = "rounded-2xl border border-paper-line bg-paper-2 p-5";

function Section({ id, number, title, kicker, children }: { id: string; number: string; title: string; kicker?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-2xl border border-night-line bg-paper p-6 text-ink sm:p-8 lg:p-10">
      <p className={`${mono} text-ink-2`}>
        {number}
        {kicker ? <span className="ml-3 normal-case tracking-normal">· {kicker}</span> : null}
      </p>
      <h2 className="mt-4 max-w-[22ch] font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      <div className="mt-8 grid gap-6">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="relative overflow-x-auto rounded-2xl border border-paper-line">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-paper-2">
            {head.map((h) => (
              <th key={h} className={`${mono} px-4 py-3 text-ink-2`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-paper-line align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 leading-6 ${j === 0 ? "font-bold text-ink" : "text-ink-2"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Small ember text on paper is 3.3:1, so status words are ink with an ember
// marker (the list bullet from the company page) rather than ember type.
const Marker = () => <span className="mr-2 inline-block h-1.5 w-1.5 bg-ember align-middle" aria-hidden="true" />;
const Yes = () => (
  <span className="font-bold text-ink">
    <Marker />
    Yes
  </span>
);
const No = () => (
  <span className="text-ink-2">
    <span aria-hidden="true">—</span>
    <span className="sr-only">No</span>
  </span>
);
const Built = () => (
  <span className={`${mono} text-ink`}>
    <Marker />
    Built
  </span>
);
const Next_ = ({ children = "Next" }: { children?: string }) => <span className={`${mono} text-ink-2`}>{children}</span>;

// The pitch's bar and cover copy, drawn twice by SplitStage: ink on paper (the
// real, focusable copy) and white inside the night window (decorative).
function PitchBar({ tone }: { tone: "day" | "night" }) {
  const day = tone === "day";
  const brand = (
    <>
      <img src={day ? "/brand/msl-mark-ink.svg" : "/brand/msl-mark-white.svg"} alt="" width="40" height="40" className="h-10 w-10" />
      <span className={`hidden ${mono} sm:block`}>Matrix Social Labs</span>
    </>
  );
  const bar = `mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-6 lg:px-8 ${day ? "text-ink" : "text-night-text"}`;
  return day ? (
    <div className={bar}>
      <a href={SITE_URL} className="flex items-center gap-3" aria-label="Matrix Social Labs home">
        {brand}
      </a>
      <a href={SITE_URL} className="nav-pulse-link text-sm font-bold">
        Back to matrixsociallabs.com
      </a>
    </div>
  ) : (
    <div className={bar}>
      <span className="flex items-center gap-3">{brand}</span>
      <span className="nav-pulse-link text-sm font-bold">Back to matrixsociallabs.com</span>
    </div>
  );
}

function CoverCopy({ tone }: { tone: "day" | "night" }) {
  const day = tone === "day";
  const muted = day ? "text-ink-2" : "text-night-text-2";
  const headline = "settle mt-5 max-w-[12ch] font-display text-[clamp(3rem,7.6vw,7.25rem)] font-semibold leading-[0.9] tracking-[-0.03em]";
  return (
    <>
      <p className={`${mono} ${muted}`}>Blend&apos;n · Pre-seed · Bengaluru</p>
      {day ? (
        <h1 data-cut-anchor className={`${headline} text-ink`}>Walk over. They already said yes.</h1>
      ) : (
        <p className={`${headline} text-night-text`}>Walk over. They already said yes.</p>
      )}
      <p className={`mt-7 max-w-[40ch] text-lg leading-8 ${muted}`}>
        A way to approach someone at an event without risking rejection. GPS-verified. Pseudonymous until you both say yes. Launching in India and Canada, Bengaluru first in India.
      </p>
      <p className={`mt-8 ${mono} ${muted}`}>Matrix Social Labs (legally Matryx Social Labs Private Limited)</p>
    </>
  );
}

export default async function PitchPage({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const gated = Boolean(process.env.PITCH_PASSWORD);
  if (gated) {
    const jar = await cookies();
    if (jar.get("pitch-ok")?.value !== "1") {
      const { wrong } = await searchParams;
      return <PitchGate wrong={wrong === "1"} />;
    }
  }

  return (
    <div className="min-h-screen bg-night text-night-text">
      {/* 01 Cover: the site's paper | night cut, with the heartbeat seam. */}
      <SplitStage
        id="cover"
        dayBar={<PitchBar tone="day" />}
        nightBar={<PitchBar tone="night" />}
        day={<CoverCopy tone="day" />}
        night={<CoverCopy tone="night" />}
        screens={[screens.roster, screens.room, screens.bothSaidYes]}
      />

      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[140px_1fr] lg:px-8 lg:py-20">
        <PitchRail sections={sections} />

        <main className="grid gap-8">
          {/* 02 Problem */}
          <Section id="problem" number="02" title="Everyone at the event wants to meet someone. Almost nobody walks over.">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["33%", "fear rejection outright when networking; 42% hold back because they feel they're imposing. It is sensitivity to social evaluation, not a skills gap.", "Networking-anxiety research"],
                ["50.3%", "of our 2025 survey respondents are uncomfortable starting a conversation with a stranger; 77.6% struggle to form meaningful connections at events they attend.", "Our 2025 survey, 75.9% in Bengaluru"],
                ["43%", "of Indians report loneliness; 27% of 19–29-year-olds — against a Gen Z population of 370M+.", "India loneliness data"],
              ].map(([n, copy, src]) => (
                // Paper, not paper-2: ember display type is 3.3:1 on paper, 3.0:1 on paper-2.
                <div key={n} className="rounded-2xl border border-paper-line bg-paper p-5">
                  <p className="font-display text-5xl font-semibold text-ember">{n}</p>
                  <p className="mt-3 text-sm leading-6 text-ink-2">{copy}</p>
                  <p className={`mt-3 ${mono} text-ink-2`}>{src}</p>
                </div>
              ))}
            </div>
            <p className="font-display text-2xl font-semibold sm:text-3xl">People feel stuck. Organizers can&apos;t see what&apos;s happening. Nobody can prove anyone met anyone.</p>
          </Section>

          {/* 03 Solution */}
          <Section id="solution" number="03" title="Blend'n removes the fear of walking over. Everything else is mechanism.">
            <Table
              head={["Piece", "What it does"]}
              rows={[
                ["GPS check-in at the door", "Everyone in the room is actually in the room. No catfish."],
                ["Pseudonym by default", "“Cosmic Panda” until you choose otherwise. Expressing interest costs nothing."],
                ["Mutual consent opens the conversation", "You never approach someone who hasn't already said yes. Rejection risk: zero."],
                ["The room", "A chat about the thing you are both at, right now. A reason to speak at all."],
                ["The board", "“Going alone, looking for somebody to go with.” Nobody walks in alone."],
                ["Crews and Blends", "Friends go as a crew. Two crews — or a crew and one person — like each other at the same event and a Blend opens: a room for both, until it closes. Nobody approaches alone, nobody is rejected alone."],
                ["Go Live", "No event on? Be visible at a venue for 20, 45 or 60 minutes, then you're gone."],
              ]}
            />
            <p className="font-display text-2xl font-semibold sm:text-3xl">This is not a dating app and not an event app. It is the permission layer for the room you&apos;re already in.</p>
          </Section>

          {/* 04 Product */}
          <Section id="demo" number="04" title="One night, both sides." kicker="the same evening, from the attendee and the organizer">
            <ScreenStory
              tone="paper"
              label="One night with Blend'n, in four steps"
              steps={[
                { title: "Check in at the door", body: "GPS, against the geofence.", screen: screens.tonight },
                { title: "The room", body: "Pseudonymous chat, moderated before delivery.", screen: screens.room },
                { title: "The roster", body: "Cards name shared interests — never a face or a %.", screen: screens.roster },
                { title: "Both say yes", body: "Conversation opens, identity exchanged.", screen: screens.bothSaidYes },
              ]}
            />
            <div className={tile}>
              <h3 className="font-bold">The same night, from the other side: the organizer&apos;s live tab</h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">Headcount, room mood and alerts on dashboard.blendn.app while the event runs.</p>
            </div>
            <p className={`${mono} text-ink-2`}>Real screens from closed testing; events, pseudonyms and counts are test data.</p>
          </Section>

          {/* 05 Market */}
          <Section id="market" number="05" title="We don't sell into the events market. We ride it.">
            <Table
              head={["India", "Size", "Source"]}
              rows={[
                ["Events & exhibitions", "$6.15B (2026) → $9.04B (2031)", "Mordor"],
                ["MICE", "$4.59B (2026) → $14.62B (2033), 18% CAGR", "Coherent"],
                ["Event-management software", "$372–634M (2025) → ~$1.5B (2034), ~16% CAGR", "IMARC / Grand View"],
                ["Dating apps", "$0.78B (2025) → $1.94B (2034), 28M active users", "ReportCubes"],
              ]}
            />
            <p className="max-w-[64ch] text-lg leading-8 text-ink-2">
              Every event in a Tier-1 city is a room that needs what we do, and the organizer gets us in for free. Revenue comes from attendees who want more, from
              the analytics organizers and venues cannot get anywhere else, and from sponsors who want to be in the room.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Worst", "One city; organizer adoption stalls."],
                ["Realistic", "Bengaluru, then Mumbai and Delhi. The QR code becomes standard at meetups and club nights."],
                ["Best", "The room-level social layer for nightlife and meetups in India and Canada, with crews as the retention loop."],
              ].map(([t, b]) => (
                <div key={t} className={tile}>
                  <p className={`${mono} text-ink-2`}>{t}</p>
                  <p className="mt-3 leading-7">{b}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* 06 Business model */}
          <Section id="model" number="06" title="Free to use. Paid for depth." kicker="India prices, before 18% GST; Canada pricing not yet set">
            <p className="max-w-[64ch] text-lg leading-8 text-ink-2">
              Running an event on Blend&apos;n is free, and so is using it: the QR code on the screen is how we get into the room, and room-level liquidity is
              the hard cold start. Money comes from four places, all of them built.
            </p>
            <Table
              head={["Who pays", "For what", "How"]}
              rows={[
                ["Attendees", "Blend'n+, an optional subscription, and the Night Pass, a one-off. Blend'n itself stays free.", "In the app, through the App Store and Google Play, priced in-app"],
                ["Organizers", "An Event Pass (₹499) for one event's deeper analytics, or Analytics (₹1,999/month or ₹19,990/year) for every event: who came back, RSVP pacing, events side by side.", "The dashboard, billed through Razorpay"],
                ["Venues", "Venue Pro (₹2,999/month or ₹29,990/year per venue): venue insights, and regulars offers once the venue switches them on.", "The dashboard, billed through Razorpay"],
                ["Sponsors", "Placements in the app, priced by the reach they delivered, in four bands.", "Set per band by us for now; no list price yet"],
              ]}
            />
            <p className="text-sm leading-6 text-ink-2">
              The free organizer tier is not a teaser: unlimited events, GPS check-in, live headcount and alerts, the moderated room, and turn-up and connections
              for every event. What is paid is depth — the numbers nobody else can compute, over time.
            </p>
          </Section>

          {/* 07 Competition */}
          <Section id="competition" number="07" title="Nobody verifies presence.">
            <Table
              head={["", "Shared context", "Verified presence", "Real time", "Pseudonymous until mutual yes"]}
              rows={[
                ["Tinder / Bumble / Hinge", <No key="a" />, <No key="b" />, <No key="c" />, <No key="d" />],
                ["Tinder Festival Mode", "Badge, up to a month early", <No key="b" />, <No key="c" />, <No key="d" />],
                ["Happn (180M users)", "Crossed paths, 250 m", "Proximity, retrospective", <No key="c" />, <No key="d" />],
                ["Timeleft / 222 / Pie / Bumble Plans", "Manufactured dinner or group", "A booking, not presence", <No key="c" />, <No key="d" />],
                ["Whova / Brella / Swapcard / KonfHub", "Registration", "A login", <No key="c" />, <No key="d" />],
                ["Blend'n", <Yes key="a" />, <><Yes /> — at the door</>, <Yes key="c" />, <Yes key="d" />],
              ]}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <div className={tile}>
                <p className="leading-7">
                  Tinder&apos;s Face Check verifies a photo is a real person; it cannot verify someone will show up. Presence is what the photo was always a proxy
                  for. We skip the proxy.
                </p>
              </div>
              <div className={tile}>
                <p className="leading-7">
                  Happn at 180M users kills the &ldquo;proximity social always fails&rdquo; objection. Proximity works when there is a reason to care. An event is the
                  reason.
                </p>
              </div>
            </div>
          </Section>

          {/* 08 What's built */}
          <Section id="built" number="08" title="What's built." kicker="verified on real devices, each guarded by tests">
            <Table
              head={["", "Status"]}
              rows={[
                ["Geo-verified check-in — geofence with extent, buffer and accuracy; never refuses", <Built key="s" />],
                ["Pseudonymous room, per event; moderation before delivery (keyword, spam, OpenAI)", <Built key="s" />],
                ["Identity gate — real name and face only on mutual like, accepted request, or opt-in reveal; enforced in one place", <Built key="s" />],
                ["Roster ranking on structured interests (IDF-weighted), intent, work field, co-attendance; no score ever shown", <Built key="s" />],
                ["Live sentiment from the room's own chat, classified within a minute", <Built key="s" />],
                ["Seven live alerts with an owner and acknowledge/resolve; critical ones push to the phone", <Built key="s" />],
                ["Connection metrics — did anyone meet anyone — suppressed below eight attendees", <Built key="s" />],
                ["Building occupancy across concurrent events against licensed capacity", <Built key="s" />],
                ["Peer ratings routed to moderation, never displayed; harassment never averaged", <Built key="s" />],
                ["Photo checks on every profile photo; age gating; date of birth write-only", <Built key="s" />],
                ["Crews of 2–12 friends; crew-to-crew and crew-to-person Blends, each a room of its own, with a crew reveal scoped to that Blend", <Built key="s" />],
                ["Go Live — visible at a venue for 20, 45 or 60 minutes, then gone; staying longer is Blend'n+", <Built key="s" />],
                ["The board — going alone, looking for somebody to go with — and DMs behind message requests", <Built key="s" />],
                ["Events, places and the map in one Pulse; 18+ only", <Built key="s" />],
                ["Blend'n+ and the Night Pass in the app; Event Pass, Analytics and Venue Pro in the dashboard through Razorpay", <Built key="s" />],
                ["Regulars offers — a venue rewards the people who keep coming back, once the venue switches it on", <Next_ key="s" />],
              ]}
            />
            <p className="text-sm leading-6 text-ink-2">
              The moat is specific: co-attendance is the only ranking signal a person cannot type about themselves — you cannot tick a box to have been somewhere —
              and no product without verified attendance can compute it.
            </p>
          </Section>

          {/* 09 GTM */}
          <Section id="gtm" number="09" title="Two countries, one room at a time." kicker="undated until closed testing ends">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Now — closed testing, Bengaluru", "TestFlight and Play internal track; organizer dashboard live for the first hosts; the full night driven end to end on real devices."],
                ["Phase 1 — the room-level cold start", "Organizers put a QR code on the screen and a line in the pre-event email. Tech meetups, club nights, college fests, singles and social nights. Success: share of a room checked in, connections per attendee."],
                ["Launch — India and Canada", "Blend'n launches in both countries at v1.0, Bengaluru first in India. Crews and Blends are in the app from day one: the retention loop the event cannot be — and for many women, the precondition for using this at all."],
                ["Then — more cities", "Mumbai, Delhi, Hyderabad, on the same motion. Once Bengaluru works, the QR code travels."],
              ].map(([t, b]) => (
                <div key={t} className={tile}>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-2">{b}</p>
                </div>
              ))}
            </div>
            <p className={`${mono} text-ink-2`}>Launch follows closed testing.</p>
          </Section>

          {/* 10 Team */}
          <Section id="team" number="10" title="Vision, engineering, brand. Everything on the previous slide was built by these three.">
            <div className="grid gap-4 md:grid-cols-3">
              {founders.map((f) => (
                <div key={f.name} className={tile}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                    <Image src={f.image} alt={f.name} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{f.name}</h3>
                  <p className={`mt-1 ${mono} text-ink-2`}>{f.title}</p>
                  <p className="mt-3 text-sm leading-6 text-ink-2">{f.line}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* 11 Progress */}
          <Section id="progress" number="11" title="Progress, not traction." kicker="there are no user numbers on this page because there aren't any worth showing yet">
            <div className="grid gap-4 md:grid-cols-2">
              <div className={tile}>
                <p className={`${mono} text-ink-2`}>Checkable in the repos</p>
                <ul className="mt-3 grid gap-2 text-sm leading-6">
                  <li>API at release 0.75, a changelog entry per release, 1,100+ automated tests</li>
                  <li>App at iOS build 106 / Android build 13 on both stores&apos; testing tracks</li>
                  <li>Four production sites; a tester guide; a written testing playbook</li>
                  <li>The whole thing runs on a few thousand rupees a month of infrastructure</li>
                </ul>
              </div>
              <div className={tile}>
                <p className={`${mono} text-ink-2`}>Open questions we&apos;re honest about</p>
                <ul className="mt-3 grid gap-2 text-sm leading-6">
                  <li>Demand evidence — fifteen people at three events, in their own words. Whatever they say becomes the headline.</li>
                  <li>GPS accuracy indoors on mid-range Android in dense venues: the execution risk against the core mechanic.</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* 12 The ask */}
          <Section id="ask" number="12" title="Raising ₹1 crore, pre-seed." kicker="working figures — built bottom-up, adjusted in the room">
            <p className="max-w-[64ch] text-lg leading-8 text-ink-2">
              12–15 months of runway for a team of three in Bengaluru to reach the metrics a seed round asks for. Infrastructure today — Railway, Vercel, EAS,
              Resend, Tigris, the OpenAI moderation endpoint, Sentry — costs a few thousand rupees a month. Money is not going to servers.
            </p>
            <Table
              head={["Share", "₹", "Use of funds, 12 months"]}
              rows={[
                ["45%", "45L", "Product + team. Two hires — a mobile engineer and a product designer — plus modest founder stipends. Takes crews, Blends and Go Live from closed testing to launch, with moderation as a first-class area."],
                ["35%", "35L", "Go-to-market, Bengaluru. Organizer partnerships, presence at 25+ recurring events, creator content, referral incentives for the first rooms."],
                ["12%", "12L", "Operations. Trademark, app-store and legal, accounting, infrastructure as it stops being free."],
                ["8%", "8L", "Reserve."],
              ]}
            />
            <div className={tile}>
              <p className={`${mono} text-ink-2`}>What it buys — outcomes, not dates</p>
              <p className="mt-3 leading-7">
                The QR code standard at 25 recurring Bengaluru events · crews and Blends in real rooms · the first honest D7/D30 retention curve · connections-per-attendee
                measured across real rooms · a second city ready to open · the numbers a seed round needs.
              </p>
            </div>
          </Section>

          {/* 13 Why now */}
          <Section id="why-now" number="13" title="Why now.">
            <ol className="grid list-none gap-4 p-0">
              {[
                ["The IRL turn is 2026's story.", "Bumble is teasing a swipe-free future and doubling down on group meetups; Tinder is running in-person events; Timeleft, 222 and Pie sell dinners with strangers. Every one of them manufactures the occasion. We start from the event that already exists."],
                ["Nobody verifies presence.", "Festival Mode verifies a badge; Happn a crossed path; Whova a login. We verify the door."],
                ["The organizer gets us into the room for free.", "Room-level liquidity is the hard cold start, and a QR code on a screen solves it one night at a time."],
                ["Crews are the retention loop the event can't be.", "The event is temporary; the crew persists."],
                ["Moderation is the product, not compliance.", "Yik Yak died of harassment, not of context. The difference here is a GPS-verified human behind every pseudonym and peer ratings that go to moderation rather than a leaderboard."],
              ].map(([t, b], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-paper-line pt-4 first:border-t-0 first:pt-0">
                  <span className="font-display text-3xl font-semibold text-ember">{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-2">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="mailto:sagar.kishore@matrixsociallabs.com" className="btn btn-ember">
                Talk to Sagar
              </a>
              <a href={SITE_URL} className="btn btn-outline">
                Back to Matrix Social Labs
              </a>
            </div>
          </Section>
        </main>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactFormView, Field } from "@/components/site/forms";
import { SiteFooter } from "@/components/site/footer";
import { MapHero } from "@/components/site/map-hero";
import { SiteNav } from "@/components/site/nav";
import { PhoneFrame } from "@/components/site/phone-frame";
import { stills } from "@/components/site/screens";
import { SectionHeader } from "@/components/site/section-header";
import { Panes, StatusWindows, WindowCard, WindowPair } from "@/components/site/windows";
import { ArrowUpRight } from "lucide-react";

// Every part of the site in every state, for whoever builds or checks a page. Nothing
// links here, the sitemap leaves it out, and search engines are told to do the same.
export const metadata: Metadata = {
  title: "Parts of the site: Matrix Social Labs",
  description: "The design system’s tokens, and every component in every state.",
  alternates: { canonical: "/design" },
  robots: { index: false, follow: false },
};

const GROUNDS = [
  ["paper", "bg-paper text-ink"],
  ["paper-2", "bg-paper-2 text-ink"],
  ["field", "bg-field text-ink"],
  ["night", "bg-night text-night-text"],
  ["night-2", "bg-night-2 text-night-text"],
  ["window-1", "bg-window-1 text-ink"],
  ["window-2", "bg-window-2 text-ink"],
  ["window-3", "bg-window-3 text-ink"],
];

const TYPE = [
  ["h1", "text-h1", "It only counts if you’re both there."],
  ["say", "text-say", "Every product we build has to end with people in the same place."],
  ["h2", "text-h2", "Talk to the room you walked into."],
  ["claim", "text-claim", "Everyone in the building."],
  ["h3", "text-h3", "Check in. You get a nickname."],
  ["lede", "text-lede", "Our app, Blend’n, opens a chat with the people at your event once you’ve checked in."],
  ["body", "text-body", "When a wave comes back, a private chat opens for the two of you."],
  ["small", "text-small", "In beta on iPhone, Bengaluru first. Android is coming."],
  ["legal", "text-legal", "Matryx Social Labs Private Limited"],
];

const LONG = "This label is far longer than any we would write, and it wraps inside the button";

function Part({ name, note, children }: { name: string; note?: string; children: ReactNode }) {
  return (
    <section className="border-t border-rule py-12">
      <h2 className="text-h3">{name}</h2>
      {note ? <p className="mt-1 max-w-[38rem] text-quiet">{note}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

const State = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="grid content-start justify-items-start gap-2">
    <p className="text-small text-quiet">{name}</p>
    {children}
  </div>
);

function Actions({ ground }: { ground: string }) {
  const main = ground.includes("bg-window") ? "btn-outline" : "btn-ember"; // ember is lost on a lit window
  return (
    <div className={`grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4 ${ground}`}>
      <State name="Main">
        <a href="#actions" className={`btn ${main}`}>
          Get Blend’n <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </State>
      <State name="Lined">
        <a href="#actions" className="btn btn-outline">
          How it works for organizers
        </a>
      </State>
      <State name="Small">
        <a href="#actions" className={`btn ${main} btn-small`}>
          Get Blend’n
        </a>
      </State>
      <State name="Link alone">
        <a href="#actions" className="link link-alone font-bold">
          LinkedIn <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </State>
      <State name="Main, disabled">
        <button type="button" disabled className={`btn ${main}`}>
          Send
        </button>
      </State>
      <State name="Main, busy">
        <button type="button" aria-disabled="true" className={`btn ${main}`}>
          Sending…
        </button>
      </State>
      <State name="Lined, disabled">
        <button type="button" disabled className="btn btn-outline">
          Send
        </button>
      </State>
      <State name="Long text">
        <button type="button" className="btn btn-outline">
          {LONG}
        </button>
      </State>
      <p className="sm:col-span-2 lg:col-span-4">
        A link in a sentence:{" "}
        <a href="#actions" className="link">
          Claim it
        </a>
        , and <span className="text-quiet">the second text colour</span>.
      </p>
    </div>
  );
}

export default function DesignPage() {
  return (
    <>
      <SiteNav home="/" />
      <main id="main" className="text-body text-pretty">
        <MapHero label="Map hero">
          <p className="font-bold">Matrix Social Labs · Bengaluru</p>
          <p className="text-balance text-h1">It only counts if you’re both there.</p>
          <p className="max-w-[38rem] text-lede text-quiet lg:max-w-[34rem]">
            Our app, Blend’n, opens a chat with the people at your event once you’ve checked in. It’s in beta on iPhone, Bengaluru first.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 max-sm:w-full">
            <a href="#panes" className="btn btn-ember max-sm:w-full">
              See how Blend’n works
            </a>
            <a href="#form" className="btn btn-outline max-sm:w-full">
              Talk to us
            </a>
          </div>
        </MapHero>

        <div className="wrap pt-section pb-12">
          <h1 className="text-h2">Every part, in every state.</h1>
          <p className="mt-4 max-w-[38rem] text-lede text-quiet">
            The rules are in DESIGN.md. Hover, focus and press are real here: point at a part, tab to it, press it. Turn on reduced motion and nothing on this page moves.
          </p>
        </div>

        <div className="wrap">
          <Part name="Colour" note="Paper is the company’s ground, night is the city and the app. A lit window stands on either.">
            <ul role="list" className="grid grid-cols-2 sm:grid-cols-4">
              {GROUNDS.map(([name, ground]) => (
                <li key={name} className={`grid h-32 content-end p-4 ${ground}`}>
                  <span className="font-bold">{name}</span>
                  <span className="text-small text-quiet">quiet</span>
                </li>
              ))}
            </ul>
          </Part>

          <Part name="Type" note="One face, Manrope, in two weights.">
            <dl className="grid gap-6">
              {TYPE.map(([name, style, words]) => (
                <div key={name} className="grid gap-1 lg:grid-cols-[6rem_minmax(0,1fr)] lg:items-baseline">
                  <dt className="text-small text-quiet">{name}</dt>
                  <dd className={style}>{words}</dd>
                </div>
              ))}
            </dl>
          </Part>

          <div id="actions">
            <Part name="Buttons and links" note="One solid, one lined, one alone. Each takes its edges and focus ring from the ground it stands on.">
              <Actions ground="bg-paper" />
              <Actions ground="bg-paper-2" />
              <Actions ground="bg-night text-night-text" />
              <Actions ground="bg-window-1 text-ink" />
            </Part>
          </div>

          <Part name="Section header" note="With words beside it, alone, and with a title that runs long.">
            <div className="grid gap-12">
              <SectionHeader title="What works today, and what’s next.">
                <p>
                  <strong>For organizers &amp; venues.</strong> There are no user numbers on this page because there aren’t any worth showing yet. When there are, they’ll be real.
                </p>
              </SectionHeader>
              <SectionHeader title="The short answers." />
              <SectionHeader title="Every product we build has to end with people in the same place, however long the title gets.">
                <p>If you run events, own a venue, want to partner, or write about how people meet, we’d like to hear from you.</p>
              </SectionHeader>
            </div>
          </Part>

          <Part name="Window cards" note="A claim in a lit window. Two stand together, the first a little wider.">
            <WindowPair>
              <WindowCard lit={2} title="Connections made.">
                The number of pairs where both guests wanted to talk. It shows once eight people have checked in, so it never points at one person.
              </WindowCard>
              <WindowCard lit={1} title="Everyone in the building.">
                How many people are inside against your venue’s capacity, across every event running at once. It counts check-ins, so a booking that never turned up isn’t in it.
              </WindowCard>
            </WindowPair>
          </Part>

          <Part name="Status windows" note="Lit when it works, half lit in testing, dark until it is next.">
            <StatusWindows
              groups={[
                {
                  state: "built",
                  title: "Built",
                  items: [
                    "Events, places and the map",
                    "Check-in and the event room",
                    "A nickname in every room",
                    "Waves, message requests and private chats",
                    "Crews and Mixes",
                    "Go Live",
                    "Message checks, and blocking",
                    "The organizer and venue dashboard",
                  ],
                },
                { state: "testing", title: "In testing", items: ["The iPhone beta, starting in Bengaluru"] },
                { state: "next", title: "Next", items: ["Android", "Launch in Bengaluru", "Canada after that"] },
              ]}
            />
          </Part>

          <Part name="Phone frame" note="It only ever holds a real Blend’n screen. The events and people are invented.">
            <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Object.values(stills).map((screen) => (
                <li key={screen.still}>
                  <PhoneFrame screen={screen} className="max-w-[18rem]" />
                </li>
              ))}
            </ul>
          </Part>
        </div>

        <div id="panes" className="bg-night pt-section text-night-text">
          <div className="wrap pb-18">
            <SectionHeader title="Panes">
              <p>Three windows on one wall. They come on one after another as the wall scrolls in; the words under them are always lit.</p>
            </SectionHeader>
          </div>
          <Panes
            panes={[
              {
                screen: stills.checkIn,
                crop: "bottom",
                title: "Check in. You get a nickname.",
                body: (
                  <>
                    Check in at the event and its room opens to you. The room knows you as <strong className="text-strong">Cosmic Panda</strong> until you choose to show more.
                  </>
                ),
              },
              {
                screen: stills.roster,
                crop: "top",
                title: "See what you have in common.",
                body: "People in the room see the interests you share. Your name stays off the card until you choose to show it.",
              },
              {
                screen: stills.waved,
                crop: "middle",
                title: "You both wave, then talk.",
                body: "When a wave comes back, a private chat opens for the two of you. You keep your nicknames until you both tap Swap names.",
              },
            ]}
          />
        </div>

        <div id="form" className="bg-paper-2 py-section">
          <div className="wrap grid gap-18">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <h2 className="text-h2">Form</h2>
                <p className="mt-6 text-lede text-quiet">The form at rest, then the states it passes through. Nothing is sent from this page.</p>
              </div>
              <FormState name="At rest">
                <ContactFormView state={{ status: "idle" }} />
              </FormState>
            </div>
            {/* Pictures of the states: inert, so none of them can be sent. */}
            <div className="grid gap-12 lg:grid-cols-2">
              <FormState name="Sending">
                <ContactFormView state={{ status: "sending" }} />
              </FormState>
              <FormState name="Sent">
                <ContactFormView state={{ status: "sent" }} />
              </FormState>
              <FormState name="A field to correct">
                <ContactFormView state={{ status: "error", error: { field: "email", message: "Please provide a valid email address" } }} />
              </FormState>
              <FormState name="Not sent">
                <ContactFormView state={{ status: "error", error: { message: "That didn’t send. Try again, or write to contact@matrixsociallabs.com." } }} />
              </FormState>
              <FormState name="Fields filled, and with long text">
                <div className="grid gap-6">
                  <Field label="Name" readOnly value="Cosmic Panda" />
                  <Field label="A label that runs on for longer than any we would write, to show that it wraps" readOnly value={LONG} error="An error that runs on too, so that it is clear where the second line goes" />
                </div>
              </FormState>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter home="/" />
    </>
  );
}

const FormState = ({ name, children }: { name: string; children: ReactNode }) => (
  <div>
    <h3 className="mb-6 text-h3">{name}</h3>
    <div inert>{children}</div>
  </div>
);

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PITCH_URL } from "@/lib/site";
import { ContactForm } from "./forms";
import { SectionHeader } from "./section-header";
import { StatusWindows, WindowCard, WindowPair, type StatusGroup } from "./windows";

const FACTS: [string, string][] = [
  ["You have to be there", "An event’s room opens to you when you check in at the event. That’s how we keep the app about the evening."],
  ["It takes two", "A private chat opens when a wave comes back or a request is accepted. Messages are checked automatically."],
  ["Bengaluru first", "Made in Bengaluru, and starting here. Canada comes next."],
];

export function AboutSection() {
  return (
    <section id="about" className="wrap py-section">
      <SectionHeader title="What is Matrix Social Labs?">
        <p>
          Matrix Social Labs is a company in Bengaluru, India. We build products that help people find what’s on, and then meet the people who are there.
          Our legal name is Matryx Social Labs Private Limited.
        </p>
        <p>
          <strong>Our mission is more real-world connection.</strong> Cities are full of events, and it’s still hard to walk over to somebody and say
          hello. Right now we’re three founders with one product, Blend’n.
        </p>
        <ul role="list" className="mt-2 grid gap-6 text-body">
          {FACTS.map(([title, body]) => (
            <li key={title}>
              <h3 className="mb-1 text-h3 text-strong">{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </SectionHeader>
    </section>
  );
}

// One belief, in the brand's own words. The page's headline is the rule; this is the reason for it.
export function ManifestoSection() {
  return (
    <section className="wrap pb-section">
      <p className="max-w-[17em] text-balance text-say">Every product we build has to end with people in the same place.</p>
    </section>
  );
}

const HOST_TOOLS = [
  "GPS check-in",
  "Live crowd mood, read from the room’s own chat",
  "Alerts when the queue backs up, the mood slides or capacity nears",
  "Announcements to the room",
  "Post-event feedback, ratings and export",
];

export function OrganizersSection() {
  return (
    <section id="organizers" className="wrap scroll-mt-12 pb-section">
      <SectionHeader title="See how many guests connected.">
        <p>
          <strong>For organizers &amp; venues.</strong> Your guests came to meet people. Blend’n gives them a room to do it in, and shows you how many
          connections were made. Running your events is free.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a href="https://dashboard.blendn.app/apply" className="btn btn-ember">
            List your event
          </a>
          <a href="https://organizers.blendn.app" className="btn btn-outline text-ink">
            How it works for organizers
          </a>
        </div>
      </SectionHeader>
      <div className="mt-18">
        <WindowPair>
          <WindowCard lit={2} title="Connections made.">
            The number of pairs where both guests wanted to talk. It shows once eight people have checked in, so it never points at one person.
          </WindowCard>
          <WindowCard lit={1} title="Everyone in the building.">
            How many people are inside against your venue’s capacity, across every event running at once. It counts check-ins, so a booking that never
            turned up isn’t in it.
          </WindowCard>
        </WindowPair>
      </div>
      <ul role="list" className="two-cols mt-8 gap-y-0">
        {HOST_TOOLS.map((item) => (
          <li key={item} className="border-t border-rule py-3">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-h3">In the room, your guests go by nicknames.</p>
      <div className="two-cols mt-4 gap-y-4 text-quiet">
        <p>
          Own a venue?{" "}
          <a className="link text-ink" href="https://organizers.blendn.app/venues">
            Claim it
          </a>{" "}
          and see turn-up, ratings and returning organizers.
        </p>
        <p>
          A person reads every application. For organizers and venues in India. Hosting somewhere else?{" "}
          <a className="link text-ink" href="#contact">
            Write to us.
          </a>
        </p>
      </div>
    </section>
  );
}

const STATUS: StatusGroup[] = [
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
];

export function WhereWeAre() {
  return (
    <section className="wrap pb-section">
      <SectionHeader title="What works today, and what’s next.">
        <p>
          Blend’n is in beta on iPhone, Bengaluru first, and Android is coming. The organizer dashboard is open to hosts who apply. There are no user
          numbers on this page because there aren’t any worth showing yet. When there are, they’ll be real.
        </p>
      </SectionHeader>
      <div className="mt-12">
        <StatusWindows groups={STATUS} />
      </div>
      <p className="mt-8 font-bold">Launch follows the beta.</p>
    </section>
  );
}

export const founders = [
  {
    name: "Sagar Kishore",
    title: "Founder & CEO",
    line: "Product, UX, community psychology, the founder narrative.",
    email: "sagar.kishore@matrixsociallabs.com",
    linkedIn: "https://www.linkedin.com/in/sagarkishore/",
    image: "/sagar.jpeg",
    crop: { width: 750, height: 1000, left: 147, top: 209, across: 455 },
  },
  {
    name: "Hemanth Ramesh",
    title: "Co-founder & CTO",
    line: "Architecture, data systems, real-time infrastructure.",
    email: "hemanth.ramesh@matrixsociallabs.com",
    linkedIn: "https://www.linkedin.com/in/hemanthr04/",
    image: "/hemanth.jpeg",
    crop: { width: 861, height: 1000, left: 70, top: 0, across: 714 },
  },
  {
    name: "Likhith Gowda",
    title: "Co-founder & COO",
    line: "Brand, storytelling, growth, partnerships.",
    email: "likhith.gowda@matrixsociallabs.com",
    linkedIn: "https://www.linkedin.com/in/likhith-gowda-hc/",
    image: "/likhith.jpeg",
    crop: { width: 1000, height: 836, left: 263, top: 134, across: 561 },
  },
];

/** A 4 by 5 cut of the picture: `across` of its pixels from `left`, `top`, so that the three heads are one size at one height. */
function Portrait({ name, image, crop: { width, height, left, top, across } }: Pick<(typeof founders)[number], "name" | "image" | "crop">) {
  const drawn = width / across; // how many frames wide the whole picture is
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
      <Image
        src={image}
        alt={name}
        width={width}
        height={height}
        sizes={`(min-width: 80rem) ${Math.round(25 * drawn)}rem, (min-width: 40rem) ${Math.round(33 * drawn)}vw, ${Math.round(100 * drawn)}vw`}
        className="absolute max-w-none"
        style={{ width: `${100 * drawn}%`, left: `${(-100 * left) / across}%`, top: `${(-80 * top) / across}%` }}
      />
    </div>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="wrap scroll-mt-12 pb-section">
      <h2 className="text-balance text-h2">Built end to end by three founders.</h2>
      <ul role="list" className="mt-12 grid gap-y-8 sm:grid-cols-3">
        {founders.map((f, i) => (
          <li key={f.name}>
            <Portrait {...f} />
            <div className="pr-6">
              <h3 id={`founder-${i}`} className="mt-4 text-h3">
                {f.name}
              </h3>
              <p className="text-small font-bold">{f.title}</p>
              <p className="mt-2 text-quiet">{f.line}</p>
              <div className="flex flex-wrap gap-x-6 font-bold">
                <a href={f.linkedIn} id={`linkedin-${i}`} aria-labelledby={`linkedin-${i} founder-${i}`} className="link-alone">
                  LinkedIn <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a href={`mailto:${f.email}`} id={`email-${i}`} aria-labelledby={`email-${i} founder-${i}`} className="link-alone">
                  Email
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-paper-2 py-section">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className="text-balance text-h2">Let’s build what’s next.</h2>
          <p className="mt-6 max-w-[38rem] text-lede text-quiet">If you run events, own a venue, want to partner, or write about how people meet — we’d like to talk.</p>
          <dl className="mt-6 grid gap-3">
            <div>
              <dt className="text-small font-bold">Organizers &amp; venues</dt>
              <dd>
                <a href="mailto:contact@matrixsociallabs.com" className="link-alone text-quiet">
                  contact@matrixsociallabs.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small font-bold">Investors</dt>
              <dd>
                <a href={PITCH_URL} className="link-alone text-quiet">
                  pitch.matrixsociallabs.com
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

import Image from "next/image";
import { Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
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
    items: ["Events, places and the map", "GPS check-in and the room", "Pseudonyms and reveal", "Crews and Blends", "Go Live", "DMs, requests and the board", "Message moderation", "Organizer and venue dashboard"],
  },
  { state: "testing", title: "In testing", items: ["The full night, end to end, with real hosts in Bengaluru"] },
  { state: "next", title: "Next", items: ["Launch in India and Canada"] },
];

export function WhereWeAre() {
  return (
    <section className="wrap pb-section">
      <SectionHeader title="Where we are, honestly.">
        <p>
          Blend’n is in beta on iPhone through TestFlight, with Android coming soon, starting in Bengaluru. The check-in, the room, the roster, mutual
          waves, crews and Go Live are built and running on real devices; the organizer dashboard is live for the first hosts. There are no user numbers
          on this page because there aren’t any worth showing yet — when there are, they’ll be real.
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
  },
  {
    name: "Hemanth Ramesh",
    title: "Co-founder & CTO",
    line: "Architecture, data systems, real-time infrastructure.",
    email: "hemanth.ramesh@matrixsociallabs.com",
    linkedIn: "https://www.linkedin.com/in/hemanthr04/",
    image: "/hemanth.jpeg",
  },
  {
    name: "Likhith Gowda",
    title: "Co-founder & COO",
    line: "Brand, storytelling, growth, partnerships.",
    email: "likhith.gowda@matrixsociallabs.com",
    linkedIn: "https://www.linkedin.com/in/likhith-gowda-hc/",
    image: "/likhith.jpeg",
  },
];

export function TeamSection() {
  return (
    <section id="team" className="wrap scroll-mt-12 pb-section">
      <h2 className="text-balance text-h2">Built end to end by three founders.</h2>
      <ul role="list" className="mt-12 grid gap-y-8 sm:grid-cols-3">
        {founders.map((f) => (
          <li key={f.name}>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
              <Image src={f.image} alt={f.name} fill sizes="(min-width: 80rem) 25rem, (min-width: 40rem) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="pr-6">
              <h3 className="mt-4 text-h3 [overflow-wrap:anywhere]">{f.name}</h3>
              <p className="text-small font-bold">{f.title}</p>
              <p className="mt-2 text-quiet">{f.line}</p>
              <div className="mt-3 flex gap-3">
                <a href={f.linkedIn} aria-label={`${f.name} on LinkedIn`} className="link-icon">
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a href={`mailto:${f.email}`} aria-label={`Email ${f.name}`} className="link-icon">
                  <Mail aria-hidden="true" className="h-4 w-4" />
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

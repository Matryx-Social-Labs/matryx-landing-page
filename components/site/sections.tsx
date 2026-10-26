import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { BLENDN_URL, PITCH_URL } from "@/lib/site";
import { ContactForm, WaitlistForm } from "./forms";
import { PhoneFrame } from "./phone-frame";
import { screens } from "./screens";

function Label({ children, night = false }: { children: React.ReactNode; night?: boolean }) {
  return <p className={`font-mono text-xs font-bold uppercase tracking-[0.12em] ${night ? "text-night-text-2" : "text-ink-2"}`}>{children}</p>;
}

const h2 = "font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl";
const card = "rounded-2xl border border-paper-line bg-paper-2 p-6";
const iconLink = "inline-flex rounded-full border border-paper-line p-2 text-ink hover:bg-paper";

export function AboutSection() {
  const pillars: [string, string][] = [
    ["Real world first", "Every product has to end with people in the same place, not more time on a screen."],
    ["Safe by design", "Pseudonymous until both people say yes, and moderated before anything is delivered."],
    ["Built for cities", "Made in Bengaluru, launching in India and Canada, for the way people actually go out."],
  ];
  return (
    <section id="about" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Label>The company</Label>
        <div className="mt-5 grid gap-8 lg:grid-cols-[0.56fr_0.44fr]">
          <h2 className={`${h2} text-ink`}>What is Matrix Social Labs?</h2>
          <div className="grid gap-5 text-lg leading-8 text-ink-2">
            <p>
              Matrix Social Labs is a company in Bengaluru, India, that builds social discovery for the real world: products that help people find
              what&apos;s on, and then meet the people who are there. Our legal name is Matryx Social Labs Private Limited.
            </p>
            <p>
              <strong className="font-bold text-ink">Our mission is more real-world connection.</strong> Cities are full of events, and people
              still struggle to walk over and say hello. We are launching in India and Canada. Right now that means one product, Blend&apos;n, built end to end by a founding
              team of three.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map(([title, body], i) => (
            <article key={title} className={card}>
              <p className="font-mono text-xs font-bold text-ink-2">0{i + 1}</p>
              <h3 className="mt-4 text-xl font-bold text-ink">{title}</h3>
              <p className="mt-3 leading-7 text-ink-2">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FlagshipSection() {
  return (
    <section id="blendn" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 lg:grid-cols-[0.55fr_0.45fr]">
        <div>
          <Label>Flagship · Blend&apos;n</Label>
          <h2 className={`mt-5 ${h2} text-ink`}>Walk over. They already said yes.</h2>
          <p className="mt-7 max-w-[64ch] text-lg leading-8 text-ink-2">
            Blend&apos;n is our app for iPhone and Android. It shows you what&apos;s on in your city, events and places, and lets you meet the people at
            the event you&apos;re actually at. You check in with GPS, stay a pseudonym in the room, and a conversation opens only when you both say yes.
          </p>
          <p className="mt-8 font-display text-2xl font-semibold text-ink sm:text-3xl">It isn&apos;t a skills problem. It&apos;s a permission problem.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={BLENDN_URL} className="btn btn-ember">
              Get Blend&apos;n at blendn.app <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href="#how" className="btn btn-outline">
              How it works
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-ink-2">Launching in India and Canada on iPhone and Android. In testing in Bengaluru now.</p>
        </div>
        <figure>
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
            <PhoneFrame {...screens.places} sizes="(min-width: 1024px) 230px, 45vw" className="max-w-[230px]" />
            <PhoneFrame {...screens.scene} sizes="(min-width: 1024px) 230px, 45vw" className="mt-12 max-w-[230px]" />
          </div>
          <figcaption className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">
            Places and an event page, from the current test build
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function OrganizersSection() {
  return (
    <section id="organizers" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Label>For organizers &amp; venues</Label>
        <div className="mt-5 grid gap-9 lg:grid-cols-[0.52fr_0.48fr]">
          <div>
            <h2 className={`${h2} text-ink`}>Free. Put a QR code on your screen.</h2>
            <p className="mt-7 max-w-[64ch] text-lg leading-8 text-ink-2">
              Your attendees came to meet people. Blend&apos;n is how they do it — and how you find out whether they did.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="https://dashboard.blendn.app/apply" className="btn btn-ember">
                List your event
              </a>
              <a href="https://organizers.blendn.app" className="btn btn-outline">
                How it works for organizers
              </a>
            </div>
          </div>
          <div className="grid gap-4">
            <article className={card}>
              <h3 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Connections made.</h3>
              <p className="mt-3 leading-7 text-ink-2">How many people actually met someone new at your event. Nobody else can measure it.</p>
            </article>
            <article className={card}>
              <h3 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Everyone in the building.</h3>
              <p className="mt-3 leading-7 text-ink-2">
                Live occupancy against your licensed capacity, across every event running at once, from GPS check-ins rather than bookings.
              </p>
            </article>
          </div>
        </div>
        <div className={`mt-10 ${card}`}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">
            {[
              "GPS-verified attendance",
              "Live crowd mood, read from the room's own chat",
              "Alerts when the queue backs up, the mood slides or capacity nears",
              "Announcements to the room",
              "Post-event feedback, ratings and export",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-ember" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg font-bold text-ink">You never see who your attendees are in the room. That&apos;s why they&apos;ll trust the code.</p>
          <p className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">Free while we&apos;re building. We&apos;ll tell you before that changes.</p>
          <p className="mt-5 text-sm text-ink-2">
            Own a venue?{" "}
            <a className="font-bold text-ink underline underline-offset-4" href="https://dashboard.blendn.app/claim">
              Claim it
            </a>{" "}
            and see utilisation, ratings and returning organizers.
          </p>
        </div>
      </div>
    </section>
  );
}

export function WhereWeAre() {
  return (
    <section className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <h2 className={`${h2} text-ink`}>Where we are, honestly.</h2>
        <p className="mt-7 max-w-[64ch] text-lg leading-8 text-ink-2">
          Blend&apos;n is in closed testing on iPhone and Android, starting in Bengaluru. The check-in, the room, the roster and mutual matching are built
          and running on real devices; the organizer dashboard is live for the first hosts. There are no user numbers on this page because there
          aren&apos;t any worth showing yet — when there are, they&apos;ll be real.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Built", ["Check-in", "Pseudonymous room", "Match cards", "Mutual-consent conversations", "Organizer live view", "Venue building occupancy"]],
            ["In testing", ["The full night, end to end, with real hosts in Bengaluru"]],
            ["Next", ["Groups", "Hotspots", "More cities"]],
          ].map(([title, items]) => (
            <article key={title as string} className={card}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">{title}</h3>
              <ul className="mt-4 grid gap-2 leading-7 text-ink-2">
                {(items as string[]).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">Launch follows closed testing.</p>
      </div>
    </section>
  );
}

export function WaitlistSection() {
  return (
    <section id="waitlist" className="bg-night px-5 py-16 text-night-text sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.52fr_0.48fr]">
        <div>
          <h2 className={`${h2} text-night-text`}>Be first in your city.</h2>
          <p className="mt-7 max-w-[64ch] text-lg leading-8 text-night-text-2">We&apos;ll email you once, when Blend&apos;n opens in your city. Nothing else.</p>
        </div>
        <WaitlistForm />
      </div>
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
    <section id="team" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Label>Founders</Label>
        <h2 className={`mt-5 max-w-[780px] ${h2} text-ink`}>Three people who care equally about the technology and the feeling.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {founders.map((f) => (
            <article key={f.name} className="rounded-2xl border border-paper-line bg-paper-2 p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image src={f.image} alt={f.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-2 pt-5">
                <h3 className="text-2xl font-bold text-ink">{f.name}</h3>
                <p className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">{f.title}</p>
                <p className="mt-4 text-sm leading-6 text-ink-2">{f.line}</p>
                <div className="mt-5 flex gap-3">
                  <a href={f.linkedIn} aria-label={`${f.name} on LinkedIn`} className={iconLink} target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a href={`mailto:${f.email}`} aria-label={`Email ${f.name}`} className={iconLink}>
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-paper-2 px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.45fr_0.55fr]">
        <div>
          <h2 className={`${h2} text-ink`}>Let&apos;s build what&apos;s next.</h2>
          <p className="mt-7 max-w-[64ch] text-lg leading-8 text-ink-2">If you run events, own a venue, want to partner, or write about how people meet — we&apos;d like to talk.</p>
          <div className="mt-8 grid gap-2 text-sm text-ink-2">
            <p>
              <strong className="text-ink">Organizers &amp; venues</strong> →{" "}
              <a href="mailto:contact@matrixsociallabs.com" className="underline underline-offset-4">
                contact@matrixsociallabs.com
              </a>
            </p>
            <p>
              <strong className="text-ink">Investors</strong> →{" "}
              <a href={PITCH_URL} className="underline underline-offset-4">
                pitch.matrixsociallabs.com
              </a>
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function SiteFooter() {
  const groups: [string, [string, string][]][] = [
    ["Company", [["About", "#about"], ["Team", "#team"], ["FAQ", "#faq"], ["Contact", "#contact"], ["Investors", PITCH_URL]]],
    ["Blend'n", [["blendn.app", BLENDN_URL], ["For organizers", "https://organizers.blendn.app"], ["Organizer dashboard", "https://dashboard.blendn.app"], ["API docs", "https://api.blendn.app/api-docs"]]],
    ["Legal", [["Privacy", "https://www.blendn.app/privacy"], ["Terms", "https://www.blendn.app/terms"], ["Community guidelines", "https://www.blendn.app/community-guidelines"]]],
  ];
  const social: [string, string, React.ComponentType<{ className?: string }>][] = [
    ["https://www.linkedin.com/company/matrix-social-labs/", "Matrix Social Labs on LinkedIn", LinkedInIcon],
    ["https://www.instagram.com/matrix.social.labs/", "Matrix Social Labs on Instagram", InstagramIcon],
    ["https://www.instagram.com/blendn.social/", "Blend'n on Instagram", InstagramIcon],
    ["mailto:contact@matrixsociallabs.com", "Email Matrix Social Labs", Mail],
  ];
  return (
    <footer className="bg-night px-5 py-12 text-night-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <img src="/brand/msl-mark.svg" alt="Matrix Social Labs" width="44" height="44" loading="lazy" className="h-11 w-11 invert" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-night-text-2">A Bengaluru company building social discovery for the real world.</p>
            <div className="mt-6 flex gap-3">
              {social.map(([href, label, Icon]) => (
                <a key={label} href={href} aria-label={label} className="inline-flex rounded-full border border-night-line p-2 text-night-text hover:bg-night-surface">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {groups.map(([title, links]) => (
              <div key={title}>
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-night-text">{title}</h3>
                <ul className="mt-4 grid gap-3 text-sm text-night-text-2">
                  {links.map(([label, href]) => (
                    <li key={`${title}-${label}`}>
                      <a className="hover:text-night-text" href={href}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t border-night-line pt-6 font-mono text-[0.68rem] leading-6 text-night-text-2">
          © {new Date().getFullYear()} Matryx Social Labs Private Limited · CIN U62099KA2025PTC211108 · Registered office: No 12, 11th Cross, Bendre Nagar,
          Banashankari 2nd Stage, Bengaluru 560070, India · Brand name: Matrix Social Labs
        </p>
      </div>
    </footer>
  );
}

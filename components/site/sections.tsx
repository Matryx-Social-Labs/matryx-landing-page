import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { ContactForm, WaitlistForm } from "./forms";

function Label({ children, night = false }: { children: React.ReactNode; night?: boolean }) {
  return <p className={`font-mono text-xs font-bold uppercase tracking-[0.12em] ${night ? "text-night-text-2" : "text-ink-2"}`}>{children}</p>;
}

const h2 = "font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl";
const card = "rounded-2xl border border-paper-line bg-paper-2 p-6";
const iconLink = "inline-flex rounded-full border border-paper-line p-2 text-ink hover:bg-paper";

export function StudioSection() {
  return (
    <section id="studio" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Label>The Studio</Label>
        <div className="mt-5 grid gap-8 lg:grid-cols-[0.56fr_0.44fr]">
          <h2 className={`${h2} text-ink`}>A studio for products that move people.</h2>
          <p className="max-w-[64ch] text-lg leading-8 text-ink-2">
            Matrix Social Labs (legally Matryx Social Labs Private Limited) is a product studio obsessed with three things: human connection, social
            dynamics and emotional resonance. We don&apos;t ship apps for the sake of it; we build things that make it easier to feel seen, included and
            connected — offline. Right now that means one product, built end to end by a founding team of three.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            ["Emotion-aware by design", "We start from feelings, not features."],
            ["Digital × real-world", "Every product must make offline life better."],
            ["Built to scale", "Experiments that can grow into independent brands."],
          ].map(([title, body], i) => (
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

export function ProblemSection() {
  const stats: [string, string, string][] = [
    ["33%", "of professionals say fear of rejection stops them approaching someone when networking; 42% hold back because they feel they'd be imposing.", "Networking-anxiety research, 2025"],
    ["43%", "of Indians report feeling lonely; 27% of 19–29-year-olds.", "India loneliness data, 2025"],
    ["52%", "of dating-app users believe they've been catfished.", "Dating-app survey, 2025"],
  ];
  return (
    <section id="blendn" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Label>Flagship · Blend&apos;n</Label>
        <div className="mt-5 grid gap-9 lg:grid-cols-[0.58fr_0.42fr]">
          <div>
            <h2 className={`${h2} text-ink`}>Everyone at the event wants to meet someone. Almost nobody walks over.</h2>
            <p className="mt-7 max-w-[64ch] text-lg leading-8 text-ink-2">
              You&apos;re at the meetup, the gig, the fest. There&apos;s someone you&apos;d like to talk to. You don&apos;t, because you don&apos;t know if
              they want you to. Multiply that by every person in the room.
            </p>
            <p className="mt-8 font-display text-2xl font-semibold text-ink sm:text-3xl">It isn&apos;t a skills problem. It&apos;s a permission problem.</p>
          </div>
          <div className="grid gap-4">
            {stats.map(([n, copy, source]) => (
              <article key={n} className={card}>
                <p className="font-display text-5xl font-semibold text-ember">{n}</p>
                <p className="mt-3 text-sm leading-6 text-ink-2">{copy}</p>
                <p className="mt-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.12em] text-ink-2/70">{source}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OrganisersSection() {
  return (
    <section id="organisers" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Label>For organisers &amp; venues</Label>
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
                How it works for organisers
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
            and see utilisation, ratings and returning organisers.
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
          and running on real devices; the organiser dashboard is live for the first hosts. There are no user numbers on this page because there
          aren&apos;t any worth showing yet — when there are, they&apos;ll be real.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Built", ["Check-in", "Pseudonymous room", "Match cards", "Mutual-consent conversations", "Organiser live view", "Venue building occupancy"]],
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
          <h2 className={`${h2} text-night-text`}>Be first in Bengaluru.</h2>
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
          <p className="mt-7 max-w-[64ch] text-lg leading-8 text-ink-2">If you run events, own a venue, or just recognise the problem — we&apos;d like to talk.</p>
          <div className="mt-8 grid gap-2 text-sm text-ink-2">
            <p>
              <strong className="text-ink">Organisers &amp; venues</strong> →{" "}
              <a href="mailto:contact@matrixsociallabs.com" className="underline underline-offset-4">
                contact@matrixsociallabs.com
              </a>
            </p>
            <p>
              <strong className="text-ink">Investors</strong> →{" "}
              <Link href="/pitch" className="underline underline-offset-4">
                pitch.matrixsociallabs.com
              </Link>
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
    ["Studio", [["Studio", "#studio"], ["Blend'n", "#blendn"], ["For organisers", "#organisers"], ["Team", "#team"], ["Contact", "#contact"], ["Investors", "/pitch"]]],
    ["Blend'n", [["blendn.app", "https://blendn.app"], ["For organisers", "https://organizers.blendn.app"], ["Organiser dashboard", "https://dashboard.blendn.app"], ["API docs", "https://api.blendn.app/api-docs"]]],
    ["Legal", [["Privacy", "https://blendn.app/privacy"], ["Terms", "https://blendn.app/terms"], ["Community guidelines", "https://blendn.app/community-guidelines"]]],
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
            <p className="mt-5 max-w-sm text-sm leading-6 text-night-text-2">A startup studio building products that help people meet in the real world.</p>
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
                      {href.startsWith("/") ? (
                        <Link className="hover:text-night-text" href={href}>
                          {label}
                        </Link>
                      ) : (
                        <a className="hover:text-night-text" href={href}>
                          {label}
                        </a>
                      )}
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

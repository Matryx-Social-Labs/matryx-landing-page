// Answer-first, so a person scanning and a search or AI engine quoting get the
// same self-contained sentence. The FAQPage markup is built from the same list,
// so it can't drift from what the page shows.
const faqs: [string, string][] = [
  [
    "What is Matrix Social Labs?",
    "Matrix Social Labs is a company in Bengaluru, India, that builds social discovery for the real world: products that help people find what's on and meet the people who are there. Its legal name is Matryx Social Labs Private Limited, and its flagship product is Blend'n.",
  ],
  [
    "What is Blend'n?",
    "Blend'n is a mobile app made by Matrix Social Labs. It shows you events and places in your city and lets you meet the people at the event you're at: you check in with GPS, stay a pseudonym in the room, and a conversation opens only when you both say yes.",
  ],
  [
    "Where can I get Blend'n?",
    "Blend'n is in beta on iPhone through TestFlight, with Android coming soon. It launches in India and Canada, starting in Bengaluru. See www.blendn.app.",
  ],
  [
    "Is Blend'n free?",
    "Yes. Blend'n is free to download and use.",
  ],
  [
    "How do organizers and venues use Blend'n?",
    "Organizers list their events and run the room from the dashboard at dashboard.blendn.app, and running an event on Blend'n is free; deeper analytics are a paid plan. Venue owners can claim their venue there too, with Venue Pro as its paid plan. The details for both are at organizers.blendn.app.",
  ],
  [
    "Who founded Matrix Social Labs?",
    "Sagar Kishore (Founder & CEO), Hemanth Ramesh (Co-founder & CTO) and Likhith Gowda (Co-founder & COO) founded Matrix Social Labs in Bengaluru in 2025.",
  ],
];

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export function FaqSection() {
  return (
    <section id="faq" className="bg-paper px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1120px]">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-2">Questions</p>
        <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">The short answers.</h2>
        <dl className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2">
          {faqs.map(([q, a]) => (
            <div key={q} className="border-t border-paper-line pt-5">
              <dt className="text-xl font-bold text-ink">{q}</dt>
              <dd className="mt-3 leading-7 text-ink-2">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage).replace(/</g, "\\u003c") }} />
    </section>
  );
}

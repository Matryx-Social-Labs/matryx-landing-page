import { Minus, Plus } from "lucide-react";

// Answer-first, so a person scanning and a search or AI engine quoting get the
// same self-contained sentence. The FAQPage markup is built from the same list,
// so it can’t drift from what the page shows.
const faqs: [string, string][] = [
  [
    "What is Matrix Social Labs?",
    "Matrix Social Labs is a company in Bengaluru, India, that builds social discovery for the real world: products that help people find what’s on and meet the people who are there. Its legal name is Matryx Social Labs Private Limited, and its flagship product is Blend’n.",
  ],
  [
    "What is Blend’n?",
    "Blend’n is a free app for meeting people at events, starting in Bengaluru. It shows you events and places in your city, you check in when you get there, and you talk to the room under a nickname. A private chat opens only when both people want it. It’s for adults 18 and over.",
  ],
  [
    "Where can I get Blend’n?",
    "Blend’n is in beta on iPhone through TestFlight, Apple’s app for testing new apps, and Android is coming. We’re starting in Bengaluru, and Canada comes next. See www.blendn.app.",
  ],
  [
    "Is Blend’n free?",
    "Yes. Blend’n is free.",
  ],
  [
    "How do organizers and venues use Blend’n?",
    "To run events on Blend’n, apply at dashboard.blendn.app/apply; a person reads every application. Then you list your events, run the room and watch check-ins live. Running an event on Blend’n is free. Venue owners can claim their venue there too. The details for both are at organizers.blendn.app.",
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

// The addresses in an answer are links on the page, and stay plain words in the markup.
const ADDRESS = /((?:www|dashboard|organizers)\.blendn\.app(?:\/apply)?)/;
const withLinks = (answer: string) =>
  answer.split(ADDRESS).map((part) =>
    ADDRESS.test(part) ? (
      <a key={part} href={`https://${part}`} className="link text-ink">
        {part}
      </a>
    ) : (
      part
    ),
  );

export function FaqSection() {
  return (
    <section id="faq" className="wrap two-cols scroll-mt-12 pb-section">
      <h2 className="text-balance text-h2">The short answers.</h2>
      <div className="border-b border-rule">
        {faqs.map(([q, a], i) => (
          <details key={q} open={i === 0} className="group border-t border-rule print:details-content:[content-visibility:visible]">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg leading-snug font-bold [&::-webkit-details-marker]:hidden">
              {q}
              <Plus aria-hidden="true" className="h-5 w-5 flex-none group-open:hidden" />
              <Minus aria-hidden="true" className="hidden h-5 w-5 flex-none group-open:block" />
            </summary>
            <p className="max-w-[42rem] pb-6 text-quiet">{withLinks(a)}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage).replace(/</g, "\\u003c") }} />
    </section>
  );
}

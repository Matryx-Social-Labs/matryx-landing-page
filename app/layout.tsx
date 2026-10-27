import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { founders } from "@/components/site/sections";
import { BLENDN_URL, SITE_URL } from "@/lib/site";
import "./globals.css";

// Variable: the opsz axis is what gives the display sizes their sharper
// serifs; a static 600 would render the 90 px H1 with text-size details.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-manrope",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  variable: "--font-jetbrains",
});

const title = "Matrix Social Labs: social discovery for the real world";
const description =
  "Matrix Social Labs is a Bengaluru company building social discovery for the real world. Its flagship app, Blend'n, launches in India and Canada.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Matrix Social Labs",
    "Matryx Social Labs",
    "Blend'n",
    "Blendn",
    "social discovery app India",
    "meet people at events",
    "Bengaluru startup",
    "real-world connection",
  ],
  authors: [{ name: "Matrix Social Labs", url: SITE_URL }],
  creator: "Matrix Social Labs",
  publisher: "Matryx Social Labs Private Limited",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Matrix Social Labs",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const ORG_ID = `${SITE_URL}/#organization`;
const APP_ID = `${BLENDN_URL}#app`;

// One graph, three entities: the company, this website, and Blend'n as the
// company's app. Names follow the one-entity rule: "Matrix Social Labs" is the
// name, "Matryx Social Labs Private Limited" the legal name, never two
// companies. Blend'n's alternateName matches blendn.app's own markup.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Matrix Social Labs",
      legalName: "Matryx Social Labs Private Limited",
      alternateName: "Matryx Social Labs",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: "contact@matrixsociallabs.com",
      description,
      foundingDate: "2025",
      foundingLocation: { "@type": "Place", name: "Bengaluru, India" },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "Canada" },
      ],
      knowsAbout: ["Social discovery", "Real-world connection", "Event-based social apps"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "No 12, 11th Cross, Bendre Nagar, Banashankari 2nd Stage",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560070",
        addressCountry: "IN",
      },
      sameAs: ["https://www.linkedin.com/company/matrix-social-labs/", "https://www.instagram.com/matrix.social.labs/"],
      founder: founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.title, sameAs: [f.linkedIn] })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Matrix Social Labs",
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
      about: [{ "@id": ORG_ID }, { "@id": APP_ID }],
    },
    {
      "@type": "MobileApplication",
      "@id": APP_ID,
      name: "Blend'n",
      alternateName: "Blendn",
      url: BLENDN_URL,
      description: "Blend'n shows you what's on in your city and lets you meet the people at the event you're at: GPS check-in, a pseudonym in the room, and a conversation only when you both say yes. Free to use, with an optional paid tier, Blend'n+, bought in the app.",
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "iOS, Android",
      publisher: { "@id": ORG_ID },
      creator: { "@id": ORG_ID },
      sameAs: ["https://www.instagram.com/blendn.social/"],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

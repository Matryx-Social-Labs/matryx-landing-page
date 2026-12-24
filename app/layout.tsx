import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { founders } from "@/components/site/sections";
import { BLENDN_URL, SITE_URL } from "@/lib/site";
import { fontVariables } from "./fonts";
import "./globals.css";

const title = "Matrix Social Labs: the company behind Blend’n";
const description = "Matrix Social Labs is the Bengaluru company behind Blend’n, a free app for meeting people at events. In beta on iPhone.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Matrix Social Labs",
    "Matryx Social Labs",
    "Blend’n",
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
};

const ORG_ID = `${SITE_URL}/#organization`;
const APP_ID = `${BLENDN_URL}#app`;

// One graph, three entities: the company, this website, and Blend’n as the
// company's app. Names follow the one-entity rule: "Matrix Social Labs" is the
// name, "Matryx Social Labs Private Limited" the legal name, never two
// companies. Blend’n's alternateName matches blendn.app's own markup.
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
      description:
        "Matrix Social Labs is a Bengaluru company building social discovery for the real world. It makes Blend’n, an app for meeting the people at the event you’re at.",
      foundingDate: "2025",
      foundingLocation: { "@type": "Place", name: "Bengaluru, India" },
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: ["Social discovery", "Real-world connection"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "No 12, 11th Cross, near Kittur Rani Chennamma Road, Bendre Nagar, Banashankari 2nd Stage, Bangalore South",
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
      name: "Blend’n",
      alternateName: "Blendn",
      url: BLENDN_URL,
      description:
        "Blend’n shows you what’s on in your city and lets you meet the people at the event you’re at. You check in, the room sees a nickname, and a private chat opens only when you both want it. Free, for adults 18 and over.",
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "iOS",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@id": ORG_ID },
      creator: { "@id": ORG_ID },
      sameAs: ["https://www.instagram.com/blendn.social/"],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={fontVariables}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

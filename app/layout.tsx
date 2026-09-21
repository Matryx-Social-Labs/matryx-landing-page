import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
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

const description =
  "Matrix Social Labs (Matryx Social Labs Private Limited) is a Bengaluru startup studio. Our first product, Blend'n, is a way to approach someone at an event without the risk of being turned down — GPS-verified, pseudonymous until you both say yes.";

export const metadata: Metadata = {
  metadataBase: new URL("https://matrixsociallabs.com"),
  title: "Matrix Social Labs — Digital products with a heartbeat",
  description,
  keywords: [
    "Matrix Social Labs",
    "Matryx Social Labs",
    "Blend'n",
    "Blendn",
    "meet people at events",
    "event app India",
    "Bengaluru startup studio",
    "anonymous event chat",
    "real-time connection",
  ],
  authors: [{ name: "Matryx Social Labs Private Limited" }],
  creator: "Matryx Social Labs Private Limited",
  publisher: "Matryx Social Labs Private Limited",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://matrixsociallabs.com",
    siteName: "Matrix Social Labs",
    title: "Matrix Social Labs — Digital products with a heartbeat",
    description:
      "A Bengaluru startup studio building Blend'n, a way to approach someone at an event without the risk of being turned down.",
    images: [{ url: "/matrix-logo.png", width: 1024, height: 1024, alt: "Matrix Social Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrix Social Labs — Digital products with a heartbeat",
    description:
      "A Bengaluru startup studio building Blend'n, a way to approach someone at an event without the risk of being turned down.",
    images: ["/matrix-logo.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/brand/msl-mark.svg", type: "image/svg+xml" }, { url: "/icon.png" }],
    apple: "/icon.png",
  },
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Matrix Social Labs",
  legalName: "Matryx Social Labs Private Limited",
  url: "https://matrixsociallabs.com",
  email: "contact@matrixsociallabs.com",
  logo: "https://matrixsociallabs.com/brand/msl-mark.svg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 12, 11th Cross, Bendre Nagar, Banashankari 2nd Stage",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560070",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/matrix-social-labs/",
    "https://www.instagram.com/matrix.social.labs/",
    "https://www.instagram.com/blendn.social/",
  ],
  founder: [
    { "@type": "Person", name: "Sagar Kishore", jobTitle: "Founder & CEO" },
    { "@type": "Person", name: "Hemanth Ramesh", jobTitle: "Co-founder & CTO" },
    { "@type": "Person", name: "Likhith Gowda", jobTitle: "Co-founder & COO" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

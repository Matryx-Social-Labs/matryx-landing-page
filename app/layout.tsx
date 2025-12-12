import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matrixsociallabs.com"),
  title: "Matrix Social Labs – Digital products with a heartbeat",
  description:
    "Matrix Social Labs, legally Matryx Social Labs Private Limited, is a startup studio building emotionally intelligent, socially-driven digital products. Our flagship product is Blend'n – a real-time connection and engagement app for events and city hotspots.",
  keywords: [
    "Matrix Social Labs",
    "Matryx Social Labs",
    "Blend'n",
    "event app",
    "networking app",
    "real-time connection",
    "social connection",
    "event technology",
    "startup studio",
  ],
  authors: [{ name: "Matryx Social Labs Private Limited" }],
  creator: "Matryx Social Labs Private Limited",
  publisher: "Matryx Social Labs Private Limited",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://matrixsociallabs.com",
    siteName: "Matrix Social Labs",
    title: "Matrix Social Labs – Digital products with a heartbeat",
    description:
      "Matrix Social Labs, legally Matryx Social Labs Private Limited, is a startup studio building emotionally intelligent, socially-driven digital products. Our flagship product is Blend'n – a real-time connection and engagement app for events and city hotspots.",
    images: [
      {
        url: "/matrix-logo.png",
        width: 512,
        height: 512,
        alt: "Matrix Social Labs Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrix Social Labs – Digital products with a heartbeat",
    description:
      "A startup studio building emotionally intelligent, socially-driven digital products. Our flagship: Blend'n – real-time connection for events and hotspots.",
    images: ["/matrix-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/matrix-logo.png",
    apple: "/matrix-logo.png",
    shortcut: "/matrix-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-slate-950 text-white min-h-screen">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

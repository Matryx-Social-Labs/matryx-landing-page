import localFont from "next/font/local";

// Every face is served from our own domain and is under the SIL Open Font License 1.1
// (the licences stand beside the files).

// Manrope is the site's one face, and the only file a page asks for before it draws.
const manrope = localFont({ src: "./manrope-latin.woff2", weight: "500 700", display: "swap", variable: "--font-manrope" });

// The rest of Manrope's Latin (₹ among it), fetched only by a page that prints one of these characters.
const manropeExt = localFont({
  src: "./manrope-latin-ext.woff2",
  weight: "500 700",
  display: "swap",
  variable: "--font-manrope-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

// Pages not rebuilt yet still set their headings and labels in these two.
const fraunces = localFont({ src: "./fraunces-latin.woff2", weight: "100 900", display: "swap", variable: "--font-fraunces", preload: false, adjustFontFallback: "Times New Roman" });
const jetbrains = localFont({ src: "./jetbrains-mono-latin.woff2", weight: "700", display: "swap", variable: "--font-jetbrains", preload: false });

export const fontVariables = [manrope, manropeExt, fraunces, jetbrains].map((font) => font.variable).join(" ");

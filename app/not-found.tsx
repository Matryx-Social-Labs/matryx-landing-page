import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site/footer";
import { SiteNav } from "@/components/site/nav";

// Next adds the noindex; without the null this page would give the home page as its canonical address.
export const metadata: Metadata = { title: "Page not found · Matrix Social Labs", alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <SiteNav home="/" />
      <main id="main" className="bg-night pt-40 pb-section text-body text-night-text">
        <div className="wrap grid justify-items-start gap-6">
          <h1 className="text-balance text-h1">This page isn’t here.</h1>
          <p className="text-lede text-quiet">The link may be old, or the page may have moved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:w-full">
            <Link href="/" className="btn btn-ember max-sm:w-full">
              Go to the home page
            </Link>
            <Link href="/#blendn" className="btn btn-outline max-sm:w-full">
              See Blend’n
            </Link>
            <Link href="/#contact" className="btn btn-outline max-sm:w-full">
              Write to us
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter home="/" />
    </>
  );
}

import { FaqSection } from "@/components/site/faq";
import { Flagship, RulesBand } from "@/components/site/flagship";
import { SiteFooter } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { SiteNav } from "@/components/site/nav";
import { AboutSection, ContactSection, ManifestoSection, OrganizersSection, TeamSection, WhereWeAre } from "@/components/site/sections";

// The company speaks on paper, Blend’n lives at night, and the two meet at a hard edge.
export default function Home() {
  return (
    <>
      <SiteNav />
      {/* The bar's ground, until the first screen is the map. */}
      <div className="h-20 bg-night" />
      <main id="main" className="text-body text-pretty">
        <Hero />
        <AboutSection />
        <ManifestoSection />
        <Flagship />
        <RulesBand />
        <OrganizersSection />
        <WhereWeAre />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

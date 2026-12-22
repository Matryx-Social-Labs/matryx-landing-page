import { FaqSection } from "@/components/site/faq";
import { Flagship, RulesBand } from "@/components/site/flagship";
import { SiteFooter } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { SiteNav } from "@/components/site/nav";
import { AboutSection, ContactSection, ManifestoSection, OrganizersSection, TeamSection, WhereWeAre } from "@/components/site/sections";

// Night first: the city, then the app. The paper half opens on the company.
export default function Home() {
  return (
    <>
      <SiteNav />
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

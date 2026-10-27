import { FaqSection } from "@/components/site/faq";
import { Flagship, RulesBand } from "@/components/site/flagship";
import { Hero } from "@/components/site/hero";
import { SectionDivider } from "@/components/site/pulse-line";
import {
  AboutSection,
  ContactSection,
  ManifestoSection,
  OrganizersSection,
  SiteFooter,
  TeamSection,
  WaitlistSection,
  WhereWeAre,
} from "@/components/site/sections";

// Day into night. The company speaks on paper (hero, what it is, what it
// believes); Blend'n lives at night (the flagship on the same cut, then the
// rules); then who it serves, where it is, who built it, the short answers and
// how to reach us. Paper sections meet over a thin heartbeat; paper and night
// meet at a hard edge.
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <AboutSection />
        <ManifestoSection />
        <Flagship />
        <RulesBand />
        <OrganizersSection />
        <SectionDivider />
        <WhereWeAre />
        <WaitlistSection />
        <TeamSection />
        <SectionDivider />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { SiteNav } from "@/components/site/nav";
import { SectionDivider } from "@/components/site/pulse-line";
import {
  ContactSection,
  OrganisersSection,
  ProblemSection,
  SiteFooter,
  StudioSection,
  TeamSection,
  WaitlistSection,
  WhereWeAre,
} from "@/components/site/sections";

// Paper sections are separated by a static pulse line; a night section is a
// hard edge, so nothing sits between paper and night.
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <SectionDivider />
        <StudioSection />
        <SectionDivider />
        <ProblemSection />
        <HowItWorks />
        <OrganisersSection />
        <SectionDivider />
        <WhereWeAre />
        <WaitlistSection />
        <TeamSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

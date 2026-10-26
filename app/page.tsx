import { FaqSection } from "@/components/site/faq";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { SiteNav } from "@/components/site/nav";
import { SectionDivider } from "@/components/site/pulse-line";
import {
  AboutSection,
  ContactSection,
  FlagshipSection,
  OrganizersSection,
  SiteFooter,
  TeamSection,
  WaitlistSection,
  WhereWeAre,
} from "@/components/site/sections";

// Company first, then its flagship: who we are and why, Blend'n and how it
// works, who it serves, where it is, who built it, the short answers, and how
// to reach us. Paper sections are separated by a static pulse line; a night
// section is a hard edge, so nothing sits between paper and night.
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <FlagshipSection />
        <HowItWorks />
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

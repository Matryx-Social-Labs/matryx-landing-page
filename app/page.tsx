import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import StudioSection from "@/components/sections/StudioSection";
import BlendnSection from "@/components/sections/BlendnSection";
import WhyBlendnSection from "@/components/sections/WhyBlendnSection";
import WhoWeBuildForSection from "@/components/sections/WhoWeBuildForSection";
import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import ParticleField from "@/components/effects/ParticleField";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Interactive particle background */}
      <ParticleField />
      
      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <StudioSection />
        <BlendnSection />
        <WhyBlendnSection />
        <WhoWeBuildForSection />
        <TeamSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}

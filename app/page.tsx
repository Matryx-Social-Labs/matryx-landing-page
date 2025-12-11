"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import MatrixLoader from "@/components/effects/MatrixLoader";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    // Small delay before showing content for smooth transition
    setTimeout(() => {
      setContentVisible(true);
    }, 300);
  };

  return (
    <main className="min-h-screen relative">
      {/* Matrix Loading Animation */}
      <AnimatePresence>
        {isLoading && <MatrixLoader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* Main content with fade-in animation */}
      <AnimatePresence>
        {contentVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* Interactive particle background */}
            <ParticleField />
            
            {/* Subtle scanline effect for futuristic feel */}
            <div className="scanline-overlay" />
            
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
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

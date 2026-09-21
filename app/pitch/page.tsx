"use client";

import "../legacy-pitch.css";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleField from "@/components/effects/ParticleField";
import MatrixLoader from "@/components/effects/MatrixLoader";
import ScrollProgress from "@/components/pitch/effects/ScrollProgress";
import PitchHero from "@/components/pitch/PitchHero";
import ProblemSection from "@/components/pitch/ProblemSection";
import SolutionSection from "@/components/pitch/SolutionSection";
import ProductDemoSection from "@/components/pitch/ProductDemoSection";
import MarketSection from "@/components/pitch/MarketSection";
import BusinessModelSection from "@/components/pitch/BusinessModelSection";
import CompetitionSection from "@/components/pitch/CompetitionSection";
import MagicSection from "@/components/pitch/MagicSection";
import GTMSection from "@/components/pitch/GTMSection";
import TeamPitchSection from "@/components/pitch/TeamPitchSection";
import TractionSection from "@/components/pitch/TractionSection";
import FundraisingSection from "@/components/pitch/FundraisingSection";
import WhyInvestSection from "@/components/pitch/WhyInvestSection";

export default function PitchPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    setTimeout(() => {
      setContentVisible(true);
    }, 300);
  };

  return (
    <main className="min-h-screen relative bg-slate-950">
      {/* Matrix Loading Animation */}
      <AnimatePresence>
        {isLoading && <MatrixLoader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <ScrollProgress />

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
              <PitchHero />
              <ProblemSection />
              <SolutionSection />
              <ProductDemoSection />
              <MarketSection />
              <BusinessModelSection />
              <CompetitionSection />
              <MagicSection />
              <GTMSection />
              <TeamPitchSection />
              <TractionSection />
              <FundraisingSection />
              <WhyInvestSection />
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}


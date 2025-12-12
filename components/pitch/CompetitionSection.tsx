"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

// 2x2 Grid: X-axis: Real-time ↔ Not Real-time | Y-axis: Connection-first ↔ Not connection-first
const competitors = [
  { name: "Tinder", description: "Connection-focused, not real-time", quadrant: "top-left" },
  { name: "Bumble", description: "Professional + dating, not event-based", quadrant: "top-left" },
  { name: "Hinge", description: "Intent-first dating, no event layer", quadrant: "top-left" },
  { name: "District (Zomato)", description: "Real-time venues, not people", quadrant: "bottom-right" },
  { name: "BookMyShow", description: "Ticketing only, no social layer", quadrant: "bottom-right" },
];

export default function CompetitionSection() {
  return (
    <Section id="competition" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-cyan-500/5 via-transparent to-transparent rounded-full" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            7. Competition
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Blend'n sits{" "}
            <span className="gradient-text">alone</span>
          </h2>
        </motion.div>

        {/* 2x2 Steve Jobs-style Grid */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="glass-premium rounded-3xl p-4 sm:p-6 md:p-12">
            <div className="relative">
              {/* Y-axis Label (Left) */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pr-8 hidden lg:block">
                <div className="text-white text-sm font-semibold whitespace-nowrap transform -rotate-90 origin-center">
                  Connection-first
                </div>
              </div>

              {/* Grid Container - Stack on mobile, grid on desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                {/* Top Row Header - Only show on desktop */}
                <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-4 md:gap-6 mb-2">
                  <div className="text-center">
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Not Real-time</span>
                  </div>
                  <div className="text-center">
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Real-time</span>
                  </div>
                </div>

                {/* Quadrant 1: Connection-first + Not Real-time */}
                <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-violet-500/20 min-h-[200px] sm:min-h-[240px] md:min-h-[280px]">
                  <div className="text-xs sm:text-sm text-violet-400 font-semibold mb-3 md:mb-4 uppercase tracking-wider">Connection-first</div>
                  <div className="space-y-2 sm:space-y-3">
                    {competitors.filter(c => c.quadrant === "top-left").map((competitor, index) => (
                      <motion.div
                        key={index}
                        variants={fadeInUp}
                        className="p-2 sm:p-3 bg-white/5 rounded-lg"
                      >
                        <h4 className="text-white font-semibold text-xs sm:text-sm mb-1">{competitor.name}</h4>
                        <p className="text-gray-400 text-[10px] sm:text-xs leading-relaxed">{competitor.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Quadrant 2: Connection-first + Real-time (Blend'n) */}
                <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-violet-500/50 min-h-[200px] sm:min-h-[240px] md:min-h-[280px] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-fuchsia-500/10" />
                  <div className="relative z-10">
                    <div className="text-xs sm:text-sm text-violet-400 font-semibold mb-3 md:mb-4 uppercase tracking-wider">Connection-first</div>
                    <motion.div
                      variants={fadeInUp}
                      className="p-3 sm:p-4 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 rounded-lg"
                    >
                      <h4 className="text-white font-bold text-base sm:text-lg mb-2">Blend'n</h4>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                        Real-time, Privacy-first, Connection-focused, Analytics-enabled, Sponsorship-integrated
                      </p>
                    </motion.div>
                  </div>
                </div>

                {/* Quadrant 3: Not Connection-first + Not Real-time (Empty) */}
                <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-gray-500/20 min-h-[200px] sm:min-h-[240px] md:min-h-[280px] opacity-50">
                  <div className="text-xs sm:text-sm text-gray-500 font-semibold mb-3 md:mb-4 uppercase tracking-wider">Not Connection-first</div>
                  <div className="flex items-center justify-center h-full">
                    <span className="text-gray-500 text-xs sm:text-sm">Empty</span>
                  </div>
                </div>

                {/* Quadrant 4: Not Connection-first + Real-time */}
                <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-orange-500/20 min-h-[200px] sm:min-h-[240px] md:min-h-[280px]">
                  <div className="text-xs sm:text-sm text-orange-400 font-semibold mb-3 md:mb-4 uppercase tracking-wider">Not Connection-first</div>
                  <div className="space-y-2 sm:space-y-3">
                    {competitors.filter(c => c.quadrant === "bottom-right").map((competitor, index) => (
                      <motion.div
                        key={index}
                        variants={fadeInUp}
                        className="p-2 sm:p-3 bg-white/5 rounded-lg"
                      >
                        <h4 className="text-white font-semibold text-xs sm:text-sm mb-1">{competitor.name}</h4>
                        <p className="text-gray-400 text-[10px] sm:text-xs leading-relaxed">{competitor.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Y-axis Label (Right) - Not Connection-first */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full pl-8 hidden lg:block">
                <div className="text-white text-sm font-semibold whitespace-nowrap transform rotate-90 origin-center">
                  Not Connection-first
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blend'n Advantage */}
        <motion.div variants={fadeInUp} className="max-w-4xl mx-auto">
          <div className="glass-premium rounded-3xl p-8 md:p-12 border-2 border-violet-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-fuchsia-500/10" />
            <div className="relative z-10">
              <h3 className="text-white text-3xl font-bold mb-6 text-center">
                Blend'n: The Only Platform With All Five Pillars
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Real-time",
                  "Privacy-first",
                  "Connection-focused",
                  "Analytics-enabled",
                  "Sponsorship-integrated",
                ].map((pillar, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-white text-lg"
                  >
                    <span className="text-violet-400 text-xl">✓</span>
                    <span>{pillar}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-center text-gray-300 mt-8 text-lg">
                No competitor has all five pillars simultaneously.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

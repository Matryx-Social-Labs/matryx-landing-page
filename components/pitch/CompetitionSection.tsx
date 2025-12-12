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

        {/* Redesigned Competition Grid with Clear Axes */}
        <div className="max-w-6xl mx-auto mb-12 px-4 sm:px-6">
          <div className="glass-premium rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 relative">
            {/* Mobile: Top Axis */}
            <div className="md:hidden grid grid-cols-2 gap-4 mb-4 pb-4 border-b-2 border-white/10">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <span className="text-orange-400 text-xs sm:text-sm font-bold uppercase tracking-wider">Not Real-time</span>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  <span className="text-cyan-400 text-xs sm:text-sm font-bold uppercase tracking-wider">Real-time</span>
                </div>
              </div>
            </div>

            {/* Desktop: Complete Grid Structure */}
            <div className="hidden md:block relative">
              {/* Main Grid: [Empty Corner] [X-Axis Labels] [Y-Axis Labels] */}
              <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 md:gap-6">
                {/* Empty top-left corner */}
                <div></div>
                
                {/* X-Axis Labels Row */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 relative">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30">
                      <span className="text-orange-400 text-xs sm:text-sm font-bold uppercase tracking-wider">Not Real-time</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                      <span className="text-cyan-400 text-xs sm:text-sm font-bold uppercase tracking-wider">Real-time</span>
                    </div>
                  </div>
                  {/* Vertical divider in X-axis labels */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-white/20 to-transparent transform -translate-x-1/2 z-0" />
                </div>
                
                {/* Empty top-right corner */}
                <div></div>
              </div>

              {/* Quadrants Grid: [Y-Axis Label] [Quadrants] [Y-Axis Label] */}
              <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 md:gap-6 mt-4 md:mt-6 relative">
                {/* Y-Axis Label: Connection-first (Left side, top) */}
                <div className="flex items-center justify-end pr-4">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-violet-500/10 border border-violet-500/30">
                    <span className="text-violet-400 text-xs font-bold uppercase tracking-wider">Connection-first</span>
                  </div>
                </div>

                {/* Top Row Quadrants */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 relative">
                  {/* Vertical Divider */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-white/20 to-transparent transform -translate-x-1/2 z-0" />
                  
                  {/* Quadrant 1: Connection-first + Not Real-time */}
                  <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-violet-500/30 relative z-10">
                    <div className="mt-0">
                      <div className="space-y-2 sm:space-y-3">
                        {competitors.filter(c => c.quadrant === "top-left").map((competitor, index) => (
                          <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 hover:border-violet-500/30 transition-colors"
                          >
                            <h4 className="text-white font-semibold text-sm sm:text-base mb-1">{competitor.name}</h4>
                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{competitor.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quadrant 2: Connection-first + Real-time (Blend'n) */}
                  <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-violet-500/50 relative overflow-hidden z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-cyan-500/10 to-fuchsia-500/10" />
                    <div className="relative z-10 mt-0">
                      <motion.div
                        variants={fadeInUp}
                        className="p-4 sm:p-5 bg-gradient-to-br from-violet-500/20 via-cyan-500/20 to-fuchsia-500/20 rounded-lg border border-violet-500/30"
                      >
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                          <h4 className="text-white font-bold text-lg sm:text-xl">Blend'n</h4>
                          <span className="text-violet-400 text-xs font-semibold bg-violet-500/20 px-2 py-1 rounded">YOU ARE HERE</span>
                        </div>
                        <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                          Real-time, Privacy-first, Connection-focused, Analytics-enabled, Sponsorship-integrated
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Y-Axis Label: Connection-first (Right side, top) */}
                <div className="flex items-center justify-start pl-4">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-violet-500/10 border border-violet-500/30">
                    <span className="text-violet-400 text-xs font-bold uppercase tracking-wider">Connection-first</span>
                  </div>
                </div>
              </div>

              {/* Horizontal Divider - spans across all columns */}
              <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" style={{ top: 'calc(50% + 0.5rem)' }} />

              {/* Bottom Row Quadrants */}
              <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 md:gap-6 mt-4 md:mt-6 relative">
                {/* Y-Axis Label: Not Connection-first (Left side, bottom) */}
                <div className="flex items-center justify-end pr-4">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-500/10 border border-gray-500/30">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Not Connection-first</span>
                  </div>
                </div>

                {/* Bottom Row Quadrants */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 relative">
                  {/* Vertical Divider */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-white/20 to-transparent transform -translate-x-1/2 z-0" />
                  
                  {/* Quadrant 3: Not Connection-first + Not Real-time (Empty) */}
                  <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-gray-500/20 opacity-60 relative z-10">
                    <div className="flex items-center justify-center h-full min-h-[150px] md:min-h-[200px]">
                      <div className="text-center">
                        <span className="text-gray-500 text-sm sm:text-base block mb-2">Empty Quadrant</span>
                        <span className="text-gray-600 text-xs">No major competitors</span>
                      </div>
                    </div>
                  </div>

                  {/* Quadrant 4: Not Connection-first + Real-time */}
                  <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-orange-500/30 relative z-10">
                    <div className="mt-0">
                      <div className="space-y-2 sm:space-y-3">
                        {competitors.filter(c => c.quadrant === "bottom-right").map((competitor, index) => (
                          <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 hover:border-orange-500/30 transition-colors"
                          >
                            <h4 className="text-white font-semibold text-sm sm:text-base mb-1">{competitor.name}</h4>
                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{competitor.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Y-Axis Label: Not Connection-first (Right side, bottom) */}
                <div className="flex items-center justify-start pl-4">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-500/10 border border-gray-500/30">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Not Connection-first</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile: Quadrants (stacked) */}
            <div className="md:hidden space-y-4 mt-4">
              {/* Quadrant 1: Connection-first + Not Real-time */}
              <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-violet-500/30 relative">
                <div className="absolute top-2 left-2">
                  <span className="text-violet-400 text-[10px] font-bold uppercase tracking-wider bg-violet-500/10 px-2 py-1 rounded">Connection-first</span>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="text-orange-400 text-[10px] font-bold uppercase tracking-wider bg-orange-500/10 px-2 py-1 rounded">Not Real-time</span>
                </div>
                <div className="mt-6">
                  <div className="space-y-2 sm:space-y-3">
                    {competitors.filter(c => c.quadrant === "top-left").map((competitor, index) => (
                      <motion.div
                        key={index}
                        variants={fadeInUp}
                        className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 hover:border-violet-500/30 transition-colors"
                      >
                        <h4 className="text-white font-semibold text-sm sm:text-base mb-1">{competitor.name}</h4>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{competitor.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quadrant 2: Connection-first + Real-time (Blend'n) */}
              <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-violet-500/50 relative overflow-hidden">
                <div className="absolute top-2 left-2">
                  <span className="text-violet-400 text-[10px] font-bold uppercase tracking-wider bg-violet-500/10 px-2 py-1 rounded">Connection-first</span>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 px-2 py-1 rounded">Real-time</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-cyan-500/10 to-fuchsia-500/10" />
                <div className="relative z-10 mt-6">
                  <motion.div
                    variants={fadeInUp}
                    className="p-4 sm:p-5 bg-gradient-to-br from-violet-500/20 via-cyan-500/20 to-fuchsia-500/20 rounded-lg border border-violet-500/30"
                  >
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                      <h4 className="text-white font-bold text-lg sm:text-xl">Blend'n</h4>
                      <span className="text-violet-400 text-xs font-semibold bg-violet-500/20 px-2 py-1 rounded">YOU ARE HERE</span>
                    </div>
                    <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                      Real-time, Privacy-first, Connection-focused, Analytics-enabled, Sponsorship-integrated
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Quadrant 3: Not Connection-first + Not Real-time (Empty) */}
              <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-gray-500/20 opacity-60 relative">
                <div className="absolute top-2 left-2">
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider bg-gray-500/10 px-2 py-1 rounded">Not Connection-first</span>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="text-orange-400 text-[10px] font-bold uppercase tracking-wider bg-orange-500/10 px-2 py-1 rounded">Not Real-time</span>
                </div>
                <div className="flex items-center justify-center h-full min-h-[150px] md:min-h-[200px]">
                  <div className="text-center">
                    <span className="text-gray-500 text-sm sm:text-base block mb-2">Empty Quadrant</span>
                    <span className="text-gray-600 text-xs">No major competitors</span>
                  </div>
                </div>
              </div>

              {/* Quadrant 4: Not Connection-first + Real-time */}
              <div className="glass-card rounded-xl p-4 sm:p-5 md:p-6 border-2 border-orange-500/30 relative">
                <div className="absolute top-2 left-2">
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider bg-gray-500/10 px-2 py-1 rounded">Not Connection-first</span>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 px-2 py-1 rounded">Real-time</span>
                </div>
                <div className="mt-6">
                  <div className="space-y-2 sm:space-y-3">
                    {competitors.filter(c => c.quadrant === "bottom-right").map((competitor, index) => (
                      <motion.div
                        key={index}
                        variants={fadeInUp}
                        className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 hover:border-orange-500/30 transition-colors"
                      >
                        <h4 className="text-white font-semibold text-sm sm:text-base mb-1">{competitor.name}</h4>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{competitor.description}</p>
                      </motion.div>
                    ))}
                  </div>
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

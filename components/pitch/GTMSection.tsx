"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const phases = [
  {
    phase: "PHASE 1",
    title: "Alpha",
    timeline: "Aug 2025",
    items: [
      "Launch exclusively in Bangalore, where 75.9% of survey respondents are based.",
      "Target tech meetups, nightlife venues, and college fests.",
      "Pilot mood analytics + issue detection with select organizers.",
      "Meme-led marketing (Instagram + LinkedIn micro-influencers).",
    ],
    color: "from-violet-500 to-purple-600",
  },
  {
    phase: "PHASE 2",
    title: "Beta",
    timeline: "Sept 2025",
    items: [
      "Expand to Bangalore + Pune.",
      "Onboard 25+ events.",
      "Launch sponsored chatrooms for brands.",
      "Begin premium pricing at ₹99–299.",
    ],
    color: "from-cyan-500 to-blue-600",
  },
  {
    phase: "PHASE 3",
    title: "National Expansion",
    timeline: "2026",
    items: [
      "Enter Mumbai, Delhi, Hyderabad.",
      "Release Blend'n Tickets + Hotspot Mode.",
      "Launch AI mood engine across large festivals.",
    ],
    color: "from-fuchsia-500 to-pink-600",
  },
];

export default function GTMSection() {
  return (
    <Section id="gtm" className="bg-slate-950 relative overflow-hidden">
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
            9. Go-To-Market Plan
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Go-To-Market Plan
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.01 }}
              className="glass-card rounded-2xl p-8 relative group"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${phase.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">
                      {phase.phase}
                    </span>
                    <h3 className="text-white text-3xl font-bold mt-2">{phase.title}</h3>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 rounded-lg text-white font-semibold">
                      {phase.timeline}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {phase.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="text-violet-400 mt-1">•</span>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}


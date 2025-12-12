"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import MetricCounter from "./effects/MetricCounter";

const milestones = [
  {
    title: "Built So Far",
    subtitle: "(strong execution)",
    items: [
      { label: "MVP", description: "Event check-in, anonymous chatroom, wave-to-match" },
      { label: "Mood Analytics", description: "Pipeline (backend functional)" },
      { label: "Sponsor Integration", description: "Architecture (ready for pilots)" },
      { label: "Early Testers", description: "100+" },
      { label: "Active Conversations", description: "4–5 organizers" },
    ],
  },
  {
    title: "Planned Milestones",
    subtitle: "",
    items: [
      { label: "Q3 2025", description: "Alpha launch (3–5 curated events)" },
      { label: "Q4 2025", description: "Beta launch (25+ events, sponsor pilots)" },
      { label: "Q1 2026", description: "Hotspot Mode" },
      { label: "Q2 2026", description: "Ticketing integration" },
      { label: "Q3 2026", description: "AI vibe engine" },
      { label: "Q4 2026", description: "Tier-1 city expansion" },
    ],
  },
];

export default function TractionSection() {
  return (
    <Section id="traction" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-green-500/5 via-transparent to-transparent rounded-full" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            11. Traction / Milestones
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Execution{" "}
            <span className="gradient-text">In Progress</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-2xl p-8"
            >
              <h3 className="text-white text-2xl font-bold mb-2">{milestone.title}</h3>
              {milestone.subtitle && (
                <p className="text-gray-400 text-sm mb-6">{milestone.subtitle}</p>
              )}
              <ul className="space-y-4">
                {milestone.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <span className="text-violet-400 mt-1">✓</span>
                    <div>
                      <span className="text-white font-semibold">{item.label}: </span>
                      <span className="text-gray-300">{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}


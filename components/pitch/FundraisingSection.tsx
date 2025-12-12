"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import MetricCounter from "./effects/MetricCounter";
import InteractiveChart from "./effects/InteractiveChart";

const useOfFunds = [
  { label: "Product", value: 35, color: "rgba(139, 92, 246, 0.8)", description: "Organizer dashboard, issue engine, Hotspot Mode" },
  { label: "Marketing", value: 40, color: "rgba(6, 182, 212, 0.8)", description: "Event partnerships, influencer strategy, GTM" },
  { label: "Team + Ops", value: 25, color: "rgba(236, 72, 153, 0.8)", description: "Hiring + infra" },
];

const expectedOutcomes = [
  "50K active users",
  "10+ anchor event partners",
  "Sponsor-backed chatrooms delivering ROI",
  "Clear metrics for a strong Seed Round raise",
];

export default function FundraisingSection() {
  return (
    <Section id="fundraising" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-violet-500/5 via-transparent to-transparent rounded-full" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            12. Fundraising Info
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Raising:{" "}
            <span className="gradient-text">
              ₹75 Lakhs – ₹1 Crore
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Pre-Seed Round (12 months)
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {/* Use of Funds */}
          <motion.div variants={fadeInUp} className="glass-card rounded-2xl p-8">
            <h3 className="text-white text-2xl font-bold mb-6">Use of Funds (12 months)</h3>
            <div className="mb-6">
              <InteractiveChart data={useOfFunds} type="pie" height={250} />
            </div>
            <ul className="space-y-3">
              {useOfFunds.map((item, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-white font-semibold">{item.label}: </span>
                    <MetricCounter
                      value={item.value}
                      suffix="%"
                      className="text-violet-400 font-bold"
                    />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2">
              {useOfFunds.map((item, index) => (
                <p key={index} className="text-gray-400 text-sm">
                  <span className="text-violet-400 font-semibold">{item.label}:</span> {item.description}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Expected Outcomes */}
          <motion.div variants={fadeInUp} className="glass-card rounded-2xl p-8">
            <h3 className="text-white text-2xl font-bold mb-6">Expected Outcomes</h3>
            <ul className="space-y-4">
              {expectedOutcomes.map((outcome, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-violet-400 text-xl mt-1">✓</span>
                  <span className="text-gray-300 text-lg">{outcome}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}


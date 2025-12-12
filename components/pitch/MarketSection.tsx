"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import MetricCounter from "./effects/MetricCounter";
import InteractiveChart from "./effects/InteractiveChart";

const marketData = [
  { label: "TAM", value: 15000, color: "rgba(139, 92, 246, 0.8)", description: "Total Addressable Market (₹ Crore)" },
  { label: "SAM", value: 9000, color: "rgba(6, 182, 212, 0.8)", description: "Serviceable Addressable Market (₹ Crore)" },
  { label: "SOM", value: 450, color: "rgba(236, 72, 153, 0.8)", description: "Serviceable Obtainable Market (₹ Crore)" },
  { label: "TOM", value: 45, color: "rgba(251, 146, 60, 0.8)", description: "Target Obtainable Market Year 1 (₹ Crore)" },
];

const scenarios = [
  {
    type: "Worst Case",
    description: "Penetration in 1–2 cities → limited organizer adoption.",
    color: "from-red-500/20 to-red-600/20",
    borderColor: "border-red-500/30",
  },
  {
    type: "Realistic Case",
    description: "Capture 5% of event ecosystem across 5 Tier-1 cities.",
    color: "from-violet-500/20 to-purple-600/20",
    borderColor: "border-violet-500/30",
  },
  {
    type: "Best Case",
    description: "Blend'n becomes the standard event connection layer in India → exponential B2B & sponsor revenue.",
    color: "from-green-500/20 to-emerald-600/20",
    borderColor: "border-green-500/30",
  },
];

export default function MarketSection() {
  return (
    <Section id="market" className="bg-slate-950 relative overflow-hidden">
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
            5. Market Size
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            <span className="gradient-text">₹15,000 Crore</span> TAM
          </h2>
        </motion.div>

        {/* Market Size Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {marketData.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -8 }}
              className="glass-card rounded-2xl p-6 text-center relative group"
            >
              <div className="relative z-10">
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl font-bold">
                    <MetricCounter
                      value={item.value}
                      suffix=" Cr"
                      className="bg-gradient-to-r from-violet-500 via-cyan-500 to-fuchsia-500 bg-clip-text text-transparent"
                    />
                  </span>
                </div>
                <h3 className="text-white text-lg font-semibold mb-2">{item.label}</h3>
                <p className="text-gray-400 text-xs">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Market Breakdown */}
        <motion.div variants={fadeInUp} className="mb-16">
          <div className="glass-premium rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-white text-2xl font-bold mb-4">TAM: ₹15,000 Crore ($1.8B)</h3>
                <p className="text-gray-300 mb-6">
                  Total India event + social discovery + online networking market.
                  <br />
                  <span className="text-gray-400 text-sm">(Events alone = ₹10,000 crore; networking grows at 9.2% CAGR)</span>
                </p>
                
                <h3 className="text-white text-2xl font-bold mb-4">SAM: ₹9,000 Crore ($1.08B)</h3>
                <p className="text-gray-300 mb-6">
                  Focus on Tier-1 cities (60% of national event economy).
                </p>
              </div>
              <div>
                <h3 className="text-white text-2xl font-bold mb-4">SOM (3–5 years): ₹450 Crore ($54M)</h3>
                <p className="text-gray-300 mb-6">
                  Capturing 5% of Tier-1 event economy.
                </p>
                
                <h3 className="text-white text-2xl font-bold mb-4">TOM (Year 1): ₹45 Crore ($5.4M)</h3>
                <p className="text-gray-300">
                  Capturing 10% of SOM in the first year.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scenarios */}
        <motion.div variants={fadeInUp} className="mb-8">
          <h3 className="text-white text-3xl font-bold text-center mb-8">SCENARIOS</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((scenario, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03, y: -8 }}
                className={`glass-card rounded-2xl p-6 border-2 ${scenario.borderColor} relative group`}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${scenario.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-xl`} />
                <div className="relative z-10">
                  <h4 className="text-white text-xl font-bold mb-3">{scenario.type}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{scenario.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}


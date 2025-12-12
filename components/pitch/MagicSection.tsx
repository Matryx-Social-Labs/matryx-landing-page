"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const magicFeatures = [
  {
    title: "Real-time Sentiment Analytics Engine",
    description: "Understands crowd mood using anonymized chat signals → no privacy risk.",
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Live Issue Detection",
    description: 'Identifies spikes in words like "sound", "crowded", "can\'t hear", "hot", "stuck", "delay."',
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Geo-verified Check-in",
    description: "Ensures authenticity, eliminates fake presence, improves trust.",
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    title: "Anonymous Social Layer",
    description: "Backed by survey insight: 50.3% feel uncomfortable starting conversations with strangers.",
    color: "from-orange-500 to-amber-600",
  },
  {
    title: "Two-sided AI Engine (Attendee + Organizer)",
    description: "Creates a data moat competitors cannot replicate quickly.",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Sponsor Conversation Engine",
    description: "Blend'n is the first platform where sponsors become active participants, not passive logos.",
    color: "from-pink-500 to-rose-600",
  },
  {
    title: "Scalable Modular Architecture",
    description: "Future ready for: Hotspot mode, NFT/POAP tickets, AI vibe maps, City-wide real-time social graph.",
    color: "from-indigo-500 to-blue-600",
  },
];

export default function MagicSection() {
  return (
    <Section id="magic" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-fuchsia-500/5 via-transparent to-transparent rounded-full" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            8. Underlying Magic
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Underlying Magic
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {magicFeatures.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.03, y: -8 }}
              className="glass-card rounded-2xl p-6 relative group"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
              
              <div className="relative z-10">
                <h3 className="text-white text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}


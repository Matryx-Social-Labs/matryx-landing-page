"use client";

import { motion } from "framer-motion";
import Section from "../Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const pillars = [
  {
    title: "Emotion-aware by design",
    description: "We start from feelings, not features.",
    icon: "💜",
    gradient: "from-violet-500 to-purple-600",
    shadowColor: "group-hover:shadow-violet-500/20",
  },
  {
    title: "Digital × Real-world",
    description: "Every product must meaningfully enhance offline life.",
    icon: "🌍",
    gradient: "from-cyan-500 to-blue-600",
    shadowColor: "group-hover:shadow-cyan-500/20",
  },
  {
    title: "Built to scale",
    description: "Experiments that can grow into independent brands.",
    icon: "🚀",
    gradient: "from-fuchsia-500 to-pink-600",
    shadowColor: "group-hover:shadow-fuchsia-500/20",
  },
];

export default function StudioSection() {
  return (
    <Section id="studio" className="bg-slate-950 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl" />
      
      {/* Connection dots pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.5" fill="rgba(139, 92, 246, 0.3)" />
          </pattern>
          <rect x="0" y="0" width="100" height="100" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column - Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px", amount: 0.2 }}
          variants={staggerContainer}
          style={{ willChange: "transform, opacity" }}
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4"
          >
            The Studio
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          >
            A startup studio for products that{" "}
            <span className="relative">
              <span className="gradient-text">move people</span>
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </span>.
          </motion.h2>

          <motion.div variants={fadeInUp} className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed">
            <p>
              Matrix Social Labs (legally Matryx Social Labs Private Limited) is a
              product studio obsessed with three things:{" "}
              <span className="text-white font-semibold">human connection</span>,{" "}
              <span className="text-white font-semibold">social dynamics</span>, and{" "}
              <span className="text-white font-semibold">emotional resonance</span>.
            </p>

            <p>
              We don&apos;t just ship apps — we craft experiences that help people
              feel seen, included, and connected in the real world.
            </p>

            <p>
              Right now, our focus is on one flagship product:{" "}
              <a 
                href="https://blendn.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-400 font-semibold hover:text-violet-300 transition-colors"
              >
                Blend&apos;n
              </a>.
              Over time, Matrix Social Labs will power a family of products that
              blend technology with human behaviour, one use case at a time.
            </p>
          </motion.div>

          {/* Connection visualization */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {[
                { name: "Alex Rivera", seed: "alex-rivera" },
                { name: "Maya Singh", seed: "maya-singh" },
                { name: "James Park", seed: "james-park" },
                { name: "Zara Ahmed", seed: "zara-ahmed" },
                { name: "Ryan O'Connor", seed: "ryan-oconnor" },
              ].map((user, i) => (
                <motion.div
                  key={user.seed}
                  className="relative group"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  whileHover={{ scale: 1.15, zIndex: 10 }}
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}&backgroundColor=b6e3f4,c0aede,ffd5dc,ffdfbf,d1d4f9&radius=50`}
                    alt={user.name}
                    className="w-10 h-10 rounded-full border-2 border-slate-950 ring-2 ring-violet-500/20 group-hover:ring-violet-500/50 transition-all object-cover"
                    title={user.name}
                  />
                  {/* Online indicator */}
                  <motion.div
                    className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-950"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                  />
                </motion.div>
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              Building for millions of meaningful connections
            </p>
          </motion.div>
        </motion.div>

        {/* Right Column - Pillars */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px", amount: 0.2 }}
          variants={staggerContainer}
          className="space-y-4"
          style={{ willChange: "transform, opacity" }}
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, x: 10 }}
              transition={{ duration: 0.2 }}
              className={`glass-card rounded-xl p-6 group cursor-pointer interactive-card ${pillar.shadowColor} hover:shadow-2xl`}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-r ${pillar.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-2xl" role="img" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                    {pillar.description}
                  </p>
                </div>
                
                {/* Arrow indicator */}
                <motion.div
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

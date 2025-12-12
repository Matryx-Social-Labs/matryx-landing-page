"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import MetricCounter from "./effects/MetricCounter";

const problems = [
  {
    stat: 84.8,
    label: "of people miss events they would have attended",
    description: "simply because they didn't know about them",
    color: "from-violet-500 to-purple-600",
    icon: "📅",
  },
  {
    stat: 77.6,
    label: "struggle to form meaningful connections",
    description: "at events, even when they want to",
    color: "from-cyan-500 to-blue-600",
    icon: "🤝",
  },
  {
    stat: 1.8,
    label: "use any existing local event discovery app",
    description: "most rely on messy social media feeds",
    color: "from-fuchsia-500 to-pink-600",
    icon: "📱",
  },
];

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <Section ref={sectionRef} id="problem" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background with parallax */}
      <motion.div
        style={{ opacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-gradient-radial from-red-500/10 via-red-500/5 to-transparent rounded-full"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-6"
          >
            2. Problem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
          >
            People feel disconnected.
            <br />
            <span className="gradient-text">Organizers feel blind.</span>
            <br />
            Sponsors feel unsure.
          </motion.h2>
        </motion.div>

        {/* Large Stat Cards with Better Visual Hierarchy */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -12, rotateY: 5 }}
              className="glass-card rounded-3xl p-10 text-center relative group perspective-1000"
            >
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${problem.color} opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-2xl`} />
              
              <div className="relative z-10">
                {/* Large Stat Number */}
                <div className="mb-6">
                  <span className="text-7xl md:text-8xl font-bold block">
                    <MetricCounter
                      value={problem.stat}
                      suffix="%"
                      decimals={1}
                      className={`bg-gradient-to-r ${problem.color} bg-clip-text text-transparent drop-shadow-2xl`}
                    />
                  </span>
                </div>
                
                {/* Label */}
                <p className="text-white text-xl font-bold mb-3 leading-tight">{problem.label}</p>
                
                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">{problem.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pain Points Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.02, x: 8 }}
            className="glass-premium rounded-3xl p-8 border-l-4 border-red-500/50"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <span className="text-red-400 text-2xl">👁️</span>
              </div>
              <div>
                <h3 className="text-white text-2xl font-bold mb-3">Organizers</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Have no real-time insight into how the crowd is feeling or where issues are happening.
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.02, x: 8 }}
            className="glass-premium rounded-3xl p-8 border-l-4 border-yellow-500/50"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <span className="text-yellow-400 text-2xl">💰</span>
              </div>
              <div>
                <h3 className="text-white text-2xl font-bold mb-3">Sponsors</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Spend large budgets without any understanding of engagement or ROI.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const solutions = [
  {
    title: "Comfortable Connections",
    description: "Helps attendees comfortably meet people around them without awkwardness.",
    color: "from-violet-500 to-purple-600",
    gradient: "from-violet-500/20 to-purple-600/20",
  },
  {
    title: "Anonymous Chatrooms",
    description: "Anonymous chatrooms help break the ice before revealing identity.",
    color: "from-cyan-500 to-blue-600",
    gradient: "from-cyan-500/20 to-blue-600/20",
  },
  {
    title: "Real-time Insights",
    description: "Organizers see real-time mood, engagement, and crowd issues live as they happen.",
    color: "from-fuchsia-500 to-pink-600",
    gradient: "from-fuchsia-500/20 to-pink-600/20",
  },
  {
    title: "Sponsor Visibility",
    description: "Sponsors gain interactive, measurable visibility inside the event conversation.",
    color: "from-orange-500 to-amber-600",
    gradient: "from-orange-500/20 to-amber-600/20",
  },
  {
    title: "Enhanced Experience",
    description: "Everyone at the event experiences more connection, more context, and more control.",
    color: "from-green-500 to-emerald-600",
    gradient: "from-green-500/20 to-emerald-600/20",
  },
];

export default function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <Section ref={sectionRef} id="solution" className="bg-slate-950 relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-gradient-radial from-violet-500/10 via-violet-500/5 to-transparent rounded-full"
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
            3. Solution
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
          >
            Blend'n makes real-world events
            <br />
            <span className="gradient-text">more human, more connected,</span>
            <br />
            and more intelligent.
          </motion.h2>
        </motion.div>

        {/* Solution Cards with Staggered Animation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -12, rotateY: 5, z: 50 }}
              className="glass-premium rounded-3xl p-8 relative group perspective-1000"
            >
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${solution.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${solution.color} mb-6 flex items-center justify-center shadow-lg`}>
                  <span className="text-white text-2xl font-bold">{index + 1}</span>
                </div>
                <h3 className="text-white text-2xl font-bold mb-4">{solution.title}</h3>
                <p className="text-gray-300 text-base leading-relaxed">{solution.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <div className="glass-premium rounded-3xl p-12 md:p-16 border-2 border-violet-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-fuchsia-500/10" />
            <div className="relative z-10">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-white leading-relaxed"
              >
                Blend'n transforms every event into an{" "}
                <span className="gradient-text-animated">emotionally aware</span>,{" "}
                <span className="gradient-text-animated">data-informed</span>,{" "}
                <span className="gradient-text-animated">socially alive</span> experience.
              </motion.p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

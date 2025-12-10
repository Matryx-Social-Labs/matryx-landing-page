"use client";

import { motion } from "framer-motion";
import Section from "../Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const features = [
  {
    title: "Built for the moment",
    description:
      "Connections are context-aware — based on where you are and what you're doing now, not just a static profile.",
    icon: "⚡",
    gradient: "from-violet-500 to-purple-600",
    bgGlow: "bg-violet-500/10",
    hoverShadow: "hover:shadow-violet-500/20",
  },
  {
    title: "Multi-intent by design",
    description:
      "Dating, networking, friendship, collaborations, business — Blend'n supports them all through clear intent tagging.",
    icon: "🎯",
    gradient: "from-cyan-500 to-blue-600",
    bgGlow: "bg-cyan-500/10",
    hoverShadow: "hover:shadow-cyan-500/20",
  },
  {
    title: "Respectful anonymity",
    description:
      "You control how much of yourself you reveal and when. Mutual interest comes before identity disclosure.",
    icon: "🔒",
    gradient: "from-fuchsia-500 to-pink-600",
    bgGlow: "bg-fuchsia-500/10",
    hoverShadow: "hover:shadow-fuchsia-500/20",
  },
];

export default function WhyBlendnSection() {
  return (
    <Section className="bg-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-violet-500/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px", amount: 0.2 }}
          variants={staggerContainer}
          className="text-center mb-16"
          style={{ willChange: "transform, opacity" }}
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-fuchsia-400 text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Why Blend&apos;n
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            Not a dating app. Not a ticketing app.
            <br />
            <span className="gradient-text-animated">Something in between.</span>
          </motion.h2>
          
          <motion.p
            variants={fadeInUp}
            className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto"
          >
            We&apos;re redefining how people meet in the real world — with intention, context, and respect.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`glass-card rounded-2xl p-8 text-center relative group overflow-hidden interactive-card hover:shadow-2xl ${feature.hoverShadow}`}
            >
              {/* Background glow on hover */}
              <div className={`absolute inset-0 ${feature.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl`} />
              
              {/* Animated border */}
              <motion.div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-20`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.2 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                <motion.div
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg`}
                  whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-4xl" role="img" aria-hidden="true">
                    {feature.icon}
                  </span>
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Decorative line */}
                <motion.div
                  className={`mt-6 h-1 w-12 mx-auto rounded-full bg-gradient-to-r ${feature.gradient} opacity-50 group-hover:opacity-100 group-hover:w-20 transition-all duration-300`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card">
            <motion.div
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-gray-400 text-sm">
              Real connections happening right now
            </span>
            <div className="flex -space-x-2">
              {[
                { name: "Sarah Chen", seed: "sarah" },
                { name: "Marcus Johnson", seed: "marcus" },
                { name: "Priya Patel", seed: "priya" },
                { name: "David Kim", seed: "david" },
                { name: "Emma Wilson", seed: "emma" },
              ].map((user, i) => (
                <motion.div
                  key={user.seed}
                  className="relative"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}&backgroundColor=b6e3f4,c0aede,ffd5dc,ffdfbf,d1d4f9&radius=50`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border-2 border-slate-900 ring-2 ring-violet-500/30 object-cover"
                    title={user.name}
                  />
                  {/* Online indicator */}
                  <motion.div
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

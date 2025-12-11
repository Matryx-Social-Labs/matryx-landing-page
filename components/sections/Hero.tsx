"use client";

import { motion } from "framer-motion";
import Button from "../ui/Button";
import FloatingIcons from "../effects/FloatingIcons";
import NetworkGraph from "../effects/NetworkGraph";
import { fadeInUp, staggerContainer, floatAnimation, floatAnimationSlow } from "@/lib/motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute inset-0 bg-radial-gradient" />

      {/* Network Graph - Human Connection Visualization */}
      <div className="absolute inset-0 opacity-40">
        <NetworkGraph />
      </div>

      {/* Floating Icons */}
      <FloatingIcons />

      {/* Heartbeat Pulse Rings - Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-violet-500/10"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-cyan-500/10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.1, 0.2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-fuchsia-500/15"
          animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Animated Blobs */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/15 to-blue-600/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, 20, 0],
          scale: [1, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-gradient-to-r from-pink-500/15 to-rose-500/15 rounded-full blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            style={{ willChange: "transform, opacity" }}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeInUp}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight relative">
                <span className="holographic-text">Matrix Social Labs</span>
                {/* Subtle glow effect */}
                <motion.span
                  className="absolute inset-0 blur-2xl opacity-30"
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Matrix Social Labs
                </motion.span>
              </h1>
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
                {/* Heartbeat icon */}
                <motion.div
                  className="flex items-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                >
                  <svg className="w-8 h-8 text-pink-500 drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </motion.div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-light gradient-text-animated relative">
                  Digital products with a heartbeat.
                  <motion.span
                    className="absolute inset-0 blur-xl opacity-20"
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Digital products with a heartbeat.
                  </motion.span>
                </p>
              </div>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-gray-300 text-base md:text-lg lg:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              We are a startup studio building emotionally intelligent,
              socially-driven products. Our first flagship:{" "}
              <a 
                href="https://blendn.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-violet-400 font-semibold hover:text-violet-300 transition-colors underline decoration-violet-400/30 hover:decoration-violet-300"
              >
                Blend&apos;n
              </a>, a real-time connection and engagement app for events and high-energy city hotspots.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
            >
              <Button href="#blendn" size="lg">
                Explore Blend&apos;n
              </Button>
              <Button href="#contact" variant="ghost" size="lg">
                Partner with the Studio
              </Button>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-gray-500 text-sm flex items-center justify-center lg:justify-start gap-2"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Based in India. Built for a world that still believes in meeting in person.
            </motion.p>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[500px]">
              {/* Central Heartbeat Visualization */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.div
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-violet-500/40 to-fuchsia-500/40 flex items-center justify-center"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                >
                  <motion.div
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/50"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                  />
                </motion.div>
              </motion.div>

              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-violet-500/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-cyan-500/20"
              />

              {/* Abstract Visual - Layered Glass Cards */}
              <motion.div
                animate={floatAnimation}
                className="absolute top-10 left-10 w-48 h-64 glass-card rounded-2xl p-4 hover:shadow-violet-500/20 hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <div className="w-full h-20 bg-gradient-to-r from-violet-500/30 to-fuchsia-500/30 rounded-lg mb-3" />
                <div className="space-y-2">
                  <div className="h-3 bg-white/20 rounded w-3/4" />
                  <div className="h-3 bg-white/10 rounded w-1/2" />
                  <div className="h-3 bg-white/10 rounded w-2/3" />
                </div>
                <div className="mt-4 flex gap-2">
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-rose-500"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                  />
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-400 to-purple-500"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                  />
                </div>
              </motion.div>

              <motion.div
                animate={floatAnimationSlow}
                className="absolute top-32 right-0 w-56 h-72 glass-card rounded-2xl p-4 hover:shadow-cyan-500/20 hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <motion.div 
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 to-teal-500"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div className="flex-1">
                    <div className="h-3 bg-white/30 rounded w-3/4 mb-1" />
                    <div className="h-2 bg-white/15 rounded w-1/2" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-violet-500/30 rounded-full text-xs text-violet-300">Networking</span>
                    <span className="px-3 py-1 bg-cyan-500/30 rounded-full text-xs text-cyan-300">Tech</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded" />
                  <div className="h-3 bg-white/10 rounded w-4/5" />
                </div>
                <motion.div 
                  className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 flex items-center justify-center shadow-lg shadow-fuchsia-500/25"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  whileHover={{ scale: 1.2 }}
                >
                  <span className="text-white text-xl">👋</span>
                </motion.div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -8, 0],
                  transition: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut" as const,
                  },
                }}
                className="absolute bottom-10 left-1/4 w-44 h-52 glass-card rounded-2xl p-4 hover:shadow-pink-500/20 hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <div className="text-center mb-3">
                  <motion.div 
                    className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-orange-400 to-amber-500 mb-2"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div className="h-3 bg-white/20 rounded w-1/2 mx-auto" />
                </div>
                <div className="flex justify-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-violet-400/60"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
                <div className="flex justify-center gap-4">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-red-500/20 hover:text-red-400 transition-colors cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ✕
                  </motion.div>
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/50 transition-shadow cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ✓
                  </motion.div>
                </div>
              </motion.div>

              {/* Connecting Lines / Nodes */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 400 500"
              >
                <motion.circle
                  cx="200"
                  cy="250"
                  r="6"
                  fill="#8b5cf6"
                  animate={{ opacity: [0.3, 1, 0.3], r: [6, 8, 6] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.circle
                  cx="120"
                  cy="180"
                  r="4"
                  fill="#06b6d4"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                />
                <motion.circle
                  cx="280"
                  cy="320"
                  r="4"
                  fill="#ec4899"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
                <motion.line
                  x1="120"
                  y1="180"
                  x2="200"
                  y2="250"
                  stroke="url(#line-gradient)"
                  strokeWidth="2"
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.line
                  x1="200"
                  y1="250"
                  x2="280"
                  y2="320"
                  stroke="url(#line-gradient)"
                  strokeWidth="2"
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                />
                <defs>
                  <linearGradient
                    id="line-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

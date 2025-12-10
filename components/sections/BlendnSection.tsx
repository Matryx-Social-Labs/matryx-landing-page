"use client";

import { motion } from "framer-motion";
import Section from "../Section";
import Button from "../ui/Button";
import { ExternalLinkIcon } from "../ui/SocialIcons";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const eventModeFeatures = [
  "Check into an event and see a carousel of nearby profiles (no swiping, no endless scrolling).",
  "Stay partially anonymous with blurred photos and redacted usernames until there's a mutual vibe.",
  "Use \"Wave\" to match – if you both wave, your full profiles unlock and you can chat.",
  "Onboarding preference quiz tailors the pool of people you see by intent, interests, and archetypes.",
  "Perfect for conferences, concerts, marathons, meetups, college fests, and private gatherings.",
];

const hotspotModeFeatures = [
  "View real-time busy hotspots in the city – airports, stations, malls, co-working spaces and more.",
  "Check into a hotspot and match with people already there, ideal for delays, layovers or spontaneous meetups.",
  "No anonymous group chaos. Only private, mutual matches with consent-driven reveals.",
];

const privacyFeatures = [
  "Blurred profile photos before mutual wave",
  "Redacted names / handles in the discovery phase",
  "No stalking, no maps showing exact live locations to strangers",
  "No \"performative chatting\" without the option to actually meet",
  "Designed to nudge people from screens back into shared spaces, safely and respectfully.",
];

export default function BlendnSection() {
  return (
    <Section
      id="blendn"
      className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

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
            className="inline-block text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Flagship Product
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Blend&apos;n – Real-time connection for events and city hotspots.
          </motion.h2>

          <motion.div
            variants={fadeInUp}
            className="max-w-3xl mx-auto space-y-4 text-gray-300 text-base md:text-lg leading-relaxed"
          >
            <p>
              Blend&apos;n is our first flagship product: a privacy-first, intent-based
              platform that helps people connect{" "}
              <span className="text-white font-semibold">in the moment</span> — at
              events, conferences, concerts, marathons, airports, malls, co-working
              spaces, and more.
            </p>
            <p>
              It&apos;s not &quot;just another dating app&quot; and not just an event discovery
              tool. Blend&apos;n blends{" "}
              <span className="text-cyan-400 font-semibold">dating</span>,{" "}
              <span className="text-violet-400 font-semibold">networking</span>,{" "}
              <span className="text-fuchsia-400 font-semibold">friendship</span>, and{" "}
              <span className="text-pink-400 font-semibold">business connections</span>{" "}
              into one fluid, real-world experience.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          >
            <Button
              href="https://blendn.app"
              size="lg"
              className="group"
            >
              Visit Blend&apos;n
              <ExternalLinkIcon className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              href="https://organisers.blendn.app"
              variant="ghost"
              size="lg"
              className="group"
            >
              For Event Organisers
              <ExternalLinkIcon className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Active Users Showcase */}
          <motion.div
            variants={fadeInUp}
            className="mt-12 flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span>Live: People connecting right now</span>
            </div>
            <div className="flex -space-x-3">
              {[
                { name: "Sarah", seed: "sarah-blendn", event: "Tech Summit" },
                { name: "Marcus", seed: "marcus-blendn", event: "Music Fest" },
                { name: "Priya", seed: "priya-blendn", event: "Startup Mixer" },
                { name: "David", seed: "david-blendn", event: "Co-working" },
                { name: "Emma", seed: "emma-blendn", event: "Conference" },
                { name: "Liam", seed: "liam-blendn", event: "Meetup" },
                { name: "Sofia", seed: "sofia-blendn", event: "Festival" },
                { name: "Noah", seed: "noah-blendn", event: "Workshop" },
              ].map((user, i) => (
                <motion.div
                  key={user.seed}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.2, zIndex: 20 }}
                >
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}&backgroundColor=b6e3f4,c0aede,ffd5dc,ffdfbf,d1d4f9&radius=50`}
                    alt={user.name}
                    className="w-12 h-12 rounded-full border-2 border-slate-900 ring-2 ring-violet-500/30 group-hover:ring-violet-500/60 transition-all object-cover shadow-lg"
                    title={`${user.name} at ${user.event}`}
                  />
                  <motion.div
                    className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-900"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30">
                    {user.name} at {user.event}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800" />
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-2">
              <span className="text-violet-400 font-semibold">500+</span> active connections this week
            </p>
          </motion.div>
        </motion.div>

        {/* Two Modes Subheader */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h3 className="text-xl md:text-2xl font-semibold text-white">
            Two modes. One goal:{" "}
            <span className="gradient-text">better real-life encounters.</span>
          </h3>
        </motion.div>

        {/* Mode Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16"
        >
          {/* Event Mode Card */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
            className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 relative overflow-hidden group"
          >
            {/* Animated border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/0 via-violet-500/50 to-violet-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ padding: '1px' }}>
              <div className="w-full h-full bg-slate-900 rounded-2xl" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
                  <span className="text-2xl">🎪</span>
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-white">
                  Event Mode
                </h4>
              </div>
              <p className="text-gray-400 text-sm mb-4">(for live events)</p>
              <ul className="space-y-3">
                {eventModeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Hotspot Mode Card */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.3 }}
            className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 relative overflow-hidden group"
          >
            {/* Animated border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ padding: '1px' }}>
              <div className="w-full h-full bg-slate-900 rounded-2xl" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <span className="text-2xl">📍</span>
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-white">
                  Hotspot Mode
                </h4>
              </div>
              <p className="text-gray-400 text-sm mb-4">(for busy public places)</p>
              <ul className="space-y-3">
                {hotspotModeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* Privacy Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center"
        >
          <motion.h3
            variants={fadeInUp}
            className="text-xl md:text-2xl font-semibold text-white mb-8"
          >
            Privacy-first. Vibe-first. Real-world first.
          </motion.h3>

          <motion.div
            variants={fadeInUp}
            className="glass-card rounded-2xl p-6 md:p-8 max-w-3xl mx-auto"
          >
            <ul className="space-y-3 text-left">
              {privacyFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1 text-green-400">✓</span>
                  <span className="text-gray-300 text-sm md:text-base">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}

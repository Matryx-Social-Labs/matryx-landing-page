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
          viewport={{ once: true, margin: "-150px 0px", amount: 0 }}
          variants={staggerContainer}
          className="text-center mb-16"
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
              <span className="text-white font-semibold">in the moment</span> at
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
              href="https://organizers.blendn.app"
              variant="ghost"
              size="lg"
              className="group"
            >
              For Event Organisers
              <ExternalLinkIcon className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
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
                <span className="ml-auto px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  Coming soon
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-4">(for busy public places — in development)</p>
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

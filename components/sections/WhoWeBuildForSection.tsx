"use client";

import { motion } from "framer-motion";
import Section from "../Section";
import Button from "../ui/Button";
import { ExternalLinkIcon } from "../ui/SocialIcons";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const peopleFeatures = [
  "People who are tired of awkward cold starts at events.",
  "Solo attendees who don't want to feel alone in a crowd.",
  "Travelers stuck in long waits who still enjoy meeting people offline.",
  "Anyone who values vibes, boundaries, and real-world energy.",
];

const organisersFeatures = [
  "Event organisers who want deeper, smarter engagement at their events.",
  "Venues & hotspots that want to be more than just a location on a map.",
  "Brands that care about meaningful community-building, not empty reach.",
];

export default function WhoWeBuildForSection() {
  return (
    <Section
      id="organisers"
      className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-pink-400 text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Who We Work With
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
          >
            We&apos;re building for both sides of the experience.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12"
        >
          {/* People Column */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ scale: 1.01 }}
            className="glass-card rounded-2xl p-6 md:p-8 relative group"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/0 via-violet-500/10 to-violet-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center shadow-lg shadow-violet-500/25"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-2xl">👥</span>
                </motion.div>
                <h3 className="text-2xl font-bold text-white">People</h3>
              </div>

              <ul className="space-y-4">
                {peopleFeatures.map((feature, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="https://blendn.app"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
                whileHover={{ x: 5 }}
              >
                Download Blend&apos;n
                <ExternalLinkIcon />
              </motion.a>
            </div>
          </motion.div>

          {/* Organisers Column */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ scale: 1.01 }}
            className="glass-card rounded-2xl p-6 md:p-8 relative group"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500/0 via-pink-500/10 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-500/25"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-2xl">🎯</span>
                </motion.div>
                <h3 className="text-2xl font-bold text-white">
                  Organisers & Partners
                </h3>
              </div>

              <ul className="space-y-4">
                {organisersFeatures.map((feature, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-pink-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm md:text-base">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="https://organisers.blendn.app"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors text-sm font-medium"
                whileHover={{ x: 5 }}
              >
                Organiser Dashboard
                <ExternalLinkIcon />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* Supporting Text & CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center"
        >
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-8">
            We help organisers turn events into{" "}
            <span className="text-white font-semibold">connection ecosystems</span>{" "}
            – with tools that enhance discovery, engagement, and post-event
            relationships.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              href="https://organisers.blendn.app" 
              size="lg"
              className="group"
            >
              Host your event on Blend&apos;n
              <ExternalLinkIcon className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button href="#contact" variant="ghost" size="lg">
              Talk to our team
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

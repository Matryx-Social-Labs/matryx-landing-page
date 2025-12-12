"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const revenueStreams = [
  {
    title: "Organizer Revenue",
    subtitle: "(largest future stream)",
    items: [
      "Analytics dashboard",
      "Live issue alerts",
      "Event performance insights",
      "Paid per-event activation",
      "Subscription model",
    ],
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Sponsor Revenue",
    subtitle: "",
    items: [
      "Branded chatrooms",
      "Sponsored reactions, banners",
      "Sponsor sentiment analytics",
      "Event category partnerships",
    ],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "User Revenue",
    subtitle: "(Freemium)",
    items: [
      "Limited waves for free",
      "Premium = unlimited waves + priority + ad-free",
      "Early access to popular events (high demand)",
    ],
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    title: "Future Revenue Streams",
    subtitle: "",
    items: [
      "Blend'n Tickets",
      "POAP collectibles",
      "Hotspot Mode partner integrations",
    ],
    color: "from-orange-500 to-amber-600",
  },
];

export default function BusinessModelSection() {
  return (
    <Section id="business-model" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-violet-500/5 via-transparent to-transparent rounded-full" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            6. Business Model
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Business Model
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {revenueStreams.map((stream, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -8 }}
              className="glass-card rounded-2xl p-8 relative group"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stream.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
              
              <div className="relative z-10">
                <div className="mb-4">
                  <h3 className="text-white text-2xl font-bold mb-2">{stream.title}</h3>
                  {stream.subtitle && (
                    <p className="text-gray-400 text-sm">{stream.subtitle}</p>
                  )}
                </div>
                <ul className="space-y-3">
                  {stream.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="text-violet-400 mt-1">•</span>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}


"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import Image from "next/image";

const teamMembers = [
  {
    name: "Sagar Kishore",
    role: "CEO (Hustler + Vision)",
    description: "Product, UX, community psychology, founder narrative.",
    image: "/sagar.jpeg",
    gradient: "from-violet-500 to-purple-600",
    shadowColor: "shadow-violet-500/25",
  },
  {
    name: "Hemanth Ramesh",
    role: "CTO (Hacker)",
    description: "Architecture, data systems, AI intelligence, backend infrastructure.",
    image: "/hemanth.jpeg",
    gradient: "from-cyan-500 to-blue-600",
    shadowColor: "shadow-cyan-500/25",
  },
  {
    name: "Likhith Gowda",
    role: "CMO (Hipster)",
    description: "Brand, storytelling, growth, partnerships.",
    image: "/likhith.jpeg",
    gradient: "from-fuchsia-500 to-pink-600",
    shadowColor: "shadow-fuchsia-500/25",
  },
  {
    name: "Nikhil Gowda",
    role: "COO (Operator)",
    description: "Event execution, logistics, operational efficiency.",
    image: null,
    gradient: "from-orange-500 to-amber-600",
    shadowColor: "shadow-orange-500/25",
    initials: "NG",
  },
  {
    name: "Nikshep Gowda",
    role: "VP Sales (Closer)",
    description: "Organizer acquisition, sponsor deals, revenue engine.",
    image: null,
    gradient: "from-green-500 to-emerald-600",
    shadowColor: "shadow-green-500/25",
    initials: "NSG",
  },
];

export default function TeamPitchSection() {
  return (
    <Section id="team-pitch" className="bg-slate-950 relative overflow-hidden">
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
            10. Team
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Full-Stack{" "}
            <span className="gradient-text">Founding Team</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Vision + Engineering + Brand + Operations + Sales
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.03, y: -8 }}
              className="glass-card rounded-2xl p-6 relative group flex flex-col"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${member.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />

              <div className="relative z-10 flex flex-col h-full">
                {/* Avatar */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-24 h-24">
                    <div className={`w-full h-full rounded-full bg-gradient-to-r ${member.gradient} p-[3px] shadow-lg ${member.shadowColor}`}>
                      <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 flex items-center justify-center relative">
                        {member.image ? (
                          <div className="absolute inset-0">
                            <Image
                              src={member.image}
                              alt={member.name}
                              width={96}
                              height={96}
                              className="w-full h-full object-cover"
                              style={
                                member.name === "Hemanth Ramesh"
                                  ? { objectPosition: "center center" }
                                  : {
                                      objectPosition: "center center",
                                      transform: "scale(1.5)",
                                      transformOrigin: "center center",
                                    }
                              }
                              priority
                            />
                          </div>
                        ) : (
                          <span className="text-2xl font-bold text-white">
                            {member.initials}
                          </span>
                        )}
                      </div>
                    </div>
                    <motion.div
                      className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="text-center flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className={`text-transparent bg-clip-text bg-gradient-to-r ${member.gradient} text-sm font-medium mb-4`}>
                    {member.role}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {member.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}


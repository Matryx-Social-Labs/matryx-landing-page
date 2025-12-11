"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Section from "../Section";
import { EmailIcon } from "../ui/SocialIcons";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const founders = [
  {
    name: "Sagar Kishore",
    role: "Founder & CEO",
    description:
      "Product builder and early investor who envisioned Blend'n's vibe-first approach to real-world connection.",
    initials: "SK",
    gradient: "from-violet-500 to-purple-600",
    shadowColor: "shadow-violet-500/25",
    image: "/sagar.jpeg",
    email: "sagar.kishore@matrixsociallabs.com",
  },
  {
    name: "Hemanth Ramesh",
    role: "Co-founder & CTO",
    description:
      "Builds the technology and architecture that powers safe, scalable real-time connections.",
    initials: "HR",
    gradient: "from-cyan-500 to-blue-600",
    shadowColor: "shadow-cyan-500/25",
    image: "/hemanth.jpeg",
    email: "hemanth.ramesh@matrixsociallabs.com",
  },
  {
    name: "Likhith Gowda",
    role: "Co-founder & COO",
    description:
      "Drives our brand voice, growth strategy, and keeps our storytelling fresh and relevant.",
    initials: "LG",
    gradient: "from-fuchsia-500 to-pink-600",
    shadowColor: "shadow-fuchsia-500/25",
    image: "/likhith.jpeg",
    email: "likhith.gowda@matrixsociallabs.com",
  },
];

export default function TeamSection() {
  return (
    <Section id="team" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-violet-500/5 via-transparent to-transparent rounded-full" />
      
      {/* Heartbeat pulse rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full border border-violet-500/20"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full border border-cyan-500/20"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1 }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full border border-fuchsia-500/20"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 2 }}
        />
      </div>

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
            className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Founders
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            The team behind Matrix Social Labs.
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto"
          >
            Matrix Social Labs is founded by a team that cares equally about{" "}
            <span className="text-white font-semibold">technical excellence</span>{" "}
            and{" "}
            <span className="text-white font-semibold">emotional depth</span>.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {founders.map((founder) => (
            <motion.div
              key={founder.name}
              variants={fadeInUp}
              whileHover={{ scale: 1.03, y: -8 }}
              transition={{ duration: 0.3 }}
              className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 relative group flex flex-col"
            >
              {/* Glowing border on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${founder.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />

              <div className="relative z-10 flex flex-col h-full">
                {/* Avatar - Fixed height container */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-24 h-24">
                    <div className={`w-full h-full rounded-full bg-gradient-to-r ${founder.gradient} p-[3px] shadow-lg ${founder.shadowColor}`}>
                      <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 flex items-center justify-center relative">
                        {founder.image ? (
                          <div className="absolute inset-0">
                            <Image
                              src={founder.image}
                              alt={founder.name}
                              width={96}
                              height={96}
                              className="w-full h-full object-cover"
                              style={founder.name === 'Hemanth Ramesh' 
                                ? { 
                                    objectPosition: 'center center'
                                  }
                                : { 
                                    objectPosition: 'center center',
                                    transform: 'scale(1.5)',
                                    transformOrigin: 'center center'
                                  }
                              }
                              priority
                            />
                          </div>
                        ) : (
                          <span className="text-2xl font-bold text-white">
                            {founder.initials}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Online indicator with heartbeat */}
                    <motion.div
                      className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>

                {/* Info - Fixed structure for alignment */}
                <div className="text-center flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {founder.name}
                  </h3>
                  <p className={`text-transparent bg-clip-text bg-gradient-to-r ${founder.gradient} text-sm font-medium mb-4`}>
                    {founder.role}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {founder.description}
                  </p>
                </div>

                {/* Contact Button - Always at bottom */}
                <div className="mt-6 flex justify-center">
                  <motion.a
                    href={`mailto:${founder.email}`}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${founder.gradient} text-white text-sm font-medium shadow-lg ${founder.shadowColor} hover:shadow-xl transition-shadow`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <EmailIcon className="w-4 h-4" />
                    Contact
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

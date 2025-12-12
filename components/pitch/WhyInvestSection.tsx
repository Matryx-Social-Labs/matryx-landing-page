"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import Button from "@/components/ui/Button";

const reasons = [
  {
    title: "Huge Market",
    description: "₹15,000 crore TAM. Even a small share generates massive returns.",
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "White Space Control",
    description: "Blend'n controls a white space competitors can't touch. Real-time connection + analytics + sponsorship = never been done in India.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "High-Margin B2B",
    description: "B2B revenue is high-margin and compounding. Organizer dashboards + sponsor insights scale fast.",
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    title: "Defensible Data Moat",
    description: "Sentiment data + issue detection → unique, irreplaceable asset.",
    color: "from-orange-500 to-amber-600",
  },
  {
    title: "City Dominance Strategy",
    description: "Once Blend'n wins Bangalore, expanding to Mumbai/Delhi becomes exponentially easier.",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Network Effects",
    description: "More users → more organizers → more sponsors → more data → more users.",
    color: "from-pink-500 to-rose-600",
  },
];

export default function WhyInvestSection() {
  return (
    <Section id="why-invest" className="bg-slate-950 relative overflow-hidden">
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
            13. Why We Will Make You Rich
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            The Investment{" "}
            <span className="gradient-text">Opportunity</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.03, y: -8 }}
              className="glass-card rounded-2xl p-6 relative group"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${reason.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
              
              <div className="relative z-10">
                <h3 className="text-white text-xl font-semibold mb-3">{reason.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeInUp}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="glass-premium rounded-3xl p-8 md:p-12 border-2 border-violet-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-fuchsia-500/10" />
            <div className="relative z-10">
              <p className="text-2xl md:text-3xl font-bold text-white mb-6 leading-relaxed">
                This is not a dating app. Not an event app.
              </p>
              <p className="text-xl md:text-2xl font-bold gradient-text-animated mb-6">
                It's the operating system for India's live experiences.
              </p>
              <p className="text-xl md:text-2xl font-bold text-white">
                And it will be worth billions.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="text-center mt-12"
        >
          <Button href="#contact" size="lg" variant="primary">
            Let's Talk Investment
          </Button>
        </motion.div>
      </motion.div>
    </Section>
  );
}


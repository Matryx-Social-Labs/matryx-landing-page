"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Section from "@/components/Section";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const steps = [
  {
    step: "1",
    title: "Auto Check-in",
    description: "User arrives → Blend'n auto-verifies the location and checks them in.",
    color: "from-violet-500 to-purple-600",
    placeholder: "checkin-screen",
  },
  {
    step: "2",
    title: "Anonymous Chatroom",
    description: "They enter the Anonymous Chatroom → instantly see event buzz.",
    color: "from-cyan-500 to-blue-600",
    placeholder: "chatroom-screen",
  },
  {
    step: "3",
    title: "Wave to Connect",
    description: "They wave at people they vibe with → mutual wave unlocks profiles + chat.",
    color: "from-fuchsia-500 to-pink-600",
    placeholder: "wave-screen",
  },
  {
    step: "4",
    title: "Live Analytics",
    description: "Organizers see live mood shifts, engagement spikes, and emerging issues.",
    color: "from-orange-500 to-amber-600",
    placeholder: "analytics-screen",
  },
  {
    step: "5",
    title: "Sponsor Integration",
    description: "Sponsors appear naturally in the conversation → gaining measurable exposure.",
    color: "from-green-500 to-emerald-600",
    placeholder: "sponsor-screen",
  },
];

export default function ProductDemoSection() {
  const [selectedStep, setSelectedStep] = useState(0);
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <Section id="product-demo" className="bg-slate-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-cyan-500/5 via-transparent to-transparent rounded-full" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            4. Product Demo
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            See Blend'n in Action
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Experience the seamless flow that transforms events into connected experiences
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Step Navigation */}
            <div className="space-y-4">
              {steps.map((item, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedStep(index)}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, x: 8 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left glass-card rounded-2xl p-6 relative group transition-all ${
                    selectedStep === index ? "border-2 border-violet-500/50" : "border-2 border-transparent"
                  }`}
                >
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl`} />
                  
                  <div className="relative z-10 flex items-center gap-4">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white text-lg font-semibold mb-1">{item.title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Right: Mobile Mockup Display */}
            <div className="relative flex items-center justify-center">
              <motion.div
                key={selectedStep}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative w-[320px] h-[640px]"
              >
                {/* Phone Frame */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-2 shadow-2xl">
                  <div className="w-full h-full rounded-[2.5rem] bg-black overflow-hidden relative">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />
                    
                    {/* Screen Content */}
                    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center relative overflow-hidden">
                      {/* Placeholder for Screen Mockup/Video */}
                      <div className="w-full h-full flex flex-col items-center justify-center p-8">
                        {/* Try to load image first, fallback to placeholder */}
                        <div className="w-full h-full relative">
                          {/* Image placeholder - will be replaced when images are added */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${steps[selectedStep].color} mb-6 flex items-center justify-center shadow-lg`}>
                              <span className="text-white text-3xl font-bold">{steps[selectedStep].step}</span>
                            </div>
                            <h3 className="text-white text-xl font-bold mb-3 text-center">
                              {steps[selectedStep].title}
                            </h3>
                            <div className="w-full h-48 bg-white/5 rounded-2xl mb-4 flex items-center justify-center border-2 border-dashed border-white/10">
                              <div className="text-center px-4">
                                <p className="text-gray-400 text-sm mb-2">
                                  {steps[selectedStep].placeholder.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Mockup
                                </p>
                                <p className="text-gray-500 text-xs">
                                  Add: <code className="text-violet-400 text-xs">/public/demo/{steps[selectedStep].placeholder}.png</code>
                                </p>
                              </div>
                            </div>
                            <p className="text-gray-400 text-xs text-center px-4">
                              {steps[selectedStep].description}
                            </p>
                          </div>
                          
                          {/* Hidden image that will show when file exists */}
                          <img
                            src={`/demo/${steps[selectedStep].placeholder}.png`}
                            alt={steps[selectedStep].title}
                            className="w-full h-full object-cover rounded-2xl hidden"
                            onLoad={(e) => {
                              e.currentTarget.classList.remove("hidden");
                              e.currentTarget.parentElement?.querySelector(".absolute")?.classList.add("hidden");
                            }}
                            onError={() => {
                              // Image doesn't exist, show placeholder
                            }}
                          />
                        </div>
                      </div>

                      {/* Subtle glow effect */}
                      <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-${steps[selectedStep].color.split("-")[1]}-500/10 to-transparent pointer-events-none`} />
                    </div>
                  </div>
                </div>

                {/* Floating glow rings */}
                <motion.div
                  className={`absolute inset-0 rounded-[3rem] border-2 bg-gradient-to-r ${steps[selectedStep].color} opacity-20`}
                  animate={{ 
                    boxShadow: [
                      `0 0 40px rgba(139, 92, 246, 0.3)`,
                      `0 0 80px rgba(139, 92, 246, 0.5)`,
                      `0 0 40px rgba(139, 92, 246, 0.3)`,
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Instructions Box */}
        <motion.div
          variants={fadeInUp}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="glass-premium rounded-3xl p-8 border-2 border-violet-500/30">
            <h3 className="text-white text-2xl font-bold mb-4 text-center">
              Adding Your Product Mockups
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="text-violet-400 font-semibold mb-2">Option 1: Individual Screen Mockups</h4>
                <p className="text-gray-300 mb-3">
                  Create PNG/JPG mockups for each step and place them in:
                </p>
                <code className="block p-3 bg-black/50 rounded-lg text-violet-300 text-xs mb-2">
                  /public/demo/checkin-screen.png
                  <br />
                  /public/demo/chatroom-screen.png
                  <br />
                  /public/demo/wave-screen.png
                  <br />
                  /public/demo/analytics-screen.png
                  <br />
                  /public/demo/sponsor-screen.png
                </code>
              </div>
              <div>
                <h4 className="text-violet-400 font-semibold mb-2">Option 2: Pre-recorded Video</h4>
                <p className="text-gray-300 mb-3">
                  Record a video showing the complete user flow and place it in:
                </p>
                <code className="block p-3 bg-black/50 rounded-lg text-violet-300 text-xs mb-2">
                  /public/demo/product-demo-video.mp4
                </code>
                <p className="text-gray-400 text-xs mt-2">
                  Recommended: 30-60 seconds, silent or with background music, showing the complete flow from check-in to sponsor interaction.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const handleDotClick = (index: number) => {
    setSelectedStep(index);
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'left' && selectedStep < steps.length - 1) {
      setSelectedStep(selectedStep + 1);
    } else if (direction === 'right' && selectedStep > 0) {
      setSelectedStep(selectedStep - 1);
    }
  };

  // Get container width on mount and resize
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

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
        <motion.div variants={fadeInUp} className="text-center mb-12 md:mb-16">
          <span className="inline-block text-violet-400 text-sm font-semibold tracking-widest uppercase mb-4">
            4. Product Demo
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 md:mb-6">
            See Blend'n in Action
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto px-4">
            Experience the seamless flow that transforms events into connected experiences
          </p>
        </motion.div>

        {/* Mobile-First Design */}
        <div className="max-w-7xl mx-auto">
          {/* Mobile: Swipeable Carousel */}
          <div className="block md:hidden">
            <div className="relative">
              {/* Step Indicator Dots */}
              <div className="flex justify-center gap-2 mb-6 px-4">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDotClick(index);
                    }}
                    onTouchEnd={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDotClick(index);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 touch-manipulation ${
                      selectedStep === index
                        ? "bg-violet-500 w-8"
                        : "bg-white/20 w-2"
                    }`}
                    aria-label={`Go to step ${index + 1}`}
                  />
                ))}
              </div>

              {/* Swipeable Mobile Mockup */}
              <div 
                className="relative overflow-hidden w-full"
                ref={containerRef}
                style={{ touchAction: 'pan-x', WebkitOverflowScrolling: 'touch' }}
              >
                <motion.div
                  drag="x"
                  dragConstraints={containerWidth ? { 
                    left: -(containerWidth * (steps.length - 1)), 
                    right: 0 
                  } : false}
                  dragElastic={0.2}
                  dragMomentum={false}
                  onDragEnd={(event, info) => {
                    const threshold = 100;
                    const velocity = info.velocity.x;
                    
                    // Use velocity for better swipe detection
                    if (velocity < -500 || (info.offset.x < -threshold && selectedStep < steps.length - 1)) {
                      handleSwipe('left');
                    } else if (velocity > 500 || (info.offset.x > threshold && selectedStep > 0)) {
                      handleSwipe('right');
                    }
                  }}
                  animate={{
                    x: containerWidth ? -(selectedStep * containerWidth) : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                  className="flex"
                  style={{ 
                    width: containerWidth ? `${containerWidth * steps.length}px` : `${steps.length * 100}%`,
                  }}
                >
                  {steps.map((item, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0"
                      style={{ 
                        width: containerWidth ? `${containerWidth}px` : '100%',
                        minWidth: containerWidth ? `${containerWidth}px` : '100%'
                      }}
                    >
                      <div className="relative w-[280px] h-[560px] mx-auto px-4">
                        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-1.5 shadow-2xl">
                          <div className="w-full h-full rounded-[2rem] bg-black overflow-hidden relative">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-20" />
                            <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
                              <div className="w-full h-full flex flex-col items-center justify-center p-6 relative">
                                <img
                                  src={`/demo/${item.placeholder}.png`}
                                  alt={item.title}
                                  className="w-full h-full object-cover rounded-2xl absolute inset-0 z-10"
                                  onError={(e) => {
                                    // Hide image if it doesn't exist, show placeholder
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                                {/* Placeholder - shown when image doesn't exist */}
                                <div className="flex flex-col items-center justify-center z-0">
                                  <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${item.color} mb-4 flex items-center justify-center shadow-lg`}>
                                    <span className="text-white text-2xl font-bold">{item.step}</span>
                                  </div>
                                  <h3 className="text-white text-lg font-bold mb-2 text-center">
                                    {item.title}
                                  </h3>
                                  <div className="w-full h-40 bg-white/5 rounded-2xl mb-3 flex items-center justify-center border-2 border-dashed border-white/10">
                                    <div className="text-center px-4">
                                      <p className="text-gray-400 text-xs mb-1">
                                        {item.placeholder.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Mockup
                                      </p>
                                      <p className="text-gray-500 text-[10px]">
                                        Add: <code className="text-violet-400 text-[10px]">/public/demo/{item.placeholder}.png</code>
                                      </p>
                                    </div>
                                  </div>
                                  <p className="text-gray-400 text-xs text-center px-2 leading-relaxed">
                                    {item.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Current Step Info */}
              <div className="mt-6 text-center">
                <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${steps[selectedStep].color} bg-opacity-20 border border-white/10`}>
                  <span className="text-white text-sm font-semibold">
                    Step {steps[selectedStep].step} of {steps.length}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-3 px-4">
                  Swipe left/right or tap dots to navigate
                </p>
              </div>
            </div>
          </div>

          {/* Desktop: Side-by-Side Layout */}
          <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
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
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-2 shadow-2xl">
                  <div className="w-full h-full rounded-[2.5rem] bg-black overflow-hidden relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />
                    <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 relative">
                        <img
                          src={`/demo/${steps[selectedStep].placeholder}.png`}
                          alt={steps[selectedStep].title}
                          className="w-full h-full object-cover rounded-2xl absolute inset-0 z-10"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        {/* Placeholder */}
                        <div className="flex flex-col items-center justify-center z-0">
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
                      </div>
                    </div>
                  </div>
                </div>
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

        {/* Instructions Box - Hidden on mobile, shown on desktop */}
        <motion.div
          variants={fadeInUp}
          className="mt-12 md:mt-16 max-w-4xl mx-auto hidden md:block"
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

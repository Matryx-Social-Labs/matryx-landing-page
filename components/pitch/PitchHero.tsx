"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import TypewriterText from "@/components/effects/TypewriterText";

export default function PitchHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set iOS-specific attributes as early as possible
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('x5-playsinline', 'true');
    video.setAttribute('muted', 'true');
    
    // Handle video loaded
    const handleCanPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoReady(true);
          })
          .catch(() => {
            // Autoplay prevented - will show play button
          });
      }
    };

    const handleLoadedData = () => {
      // Try to play when data is loaded
      video.play().catch(() => {});
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('loadeddata', handleLoadedData);
    
    // Force play on any user interaction (iOS requirement)
    const handleInteraction = () => {
      if (video && video.paused) {
        video.play()
          .then(() => setVideoReady(true))
          .catch(() => {});
      }
    };

    // Multiple interaction listeners for iOS
    const events = ['touchstart', 'touchend', 'click', 'scroll'];
    events.forEach(event => {
      document.addEventListener(event, handleInteraction, { once: true, passive: true });
    });

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('loadeddata', handleLoadedData);
      events.forEach(event => {
        document.removeEventListener(event, handleInteraction);
      });
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute inset-0 bg-radial-gradient" />

      {/* Heartbeat Pulse Rings - Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-violet-500/10"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-cyan-500/10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.1, 0.2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-fuchsia-500/15"
          animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
            >
              <span className="holographic-text">BLEND'N</span>
            </motion.h1>

            <motion.div variants={fadeInUp} className="space-y-4 mb-8">
              <TypewriterText
                text="Real Connections. In Real Time."
                className="text-3xl sm:text-4xl md:text-5xl font-light gradient-text-animated"
                speed={80}
              />
              <p className="text-xl sm:text-2xl text-gray-300">
                India's first real-time social connection + event analytics platform
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-4"
            >
              <div className="text-center lg:text-left">
                <p className="text-gray-400 text-sm mb-2">Built by</p>
                <p className="text-white text-lg font-semibold">Matrix Social Labs Private Limited</p>
              </div>
              <div className="hidden sm:block w-px h-12 bg-white/20" />
              <div className="text-center lg:text-left">
                <p className="text-gray-400 text-sm mb-2">Where</p>
                <p className="text-white text-lg font-semibold">People Meet. Data Speaks.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Mobile Mockup with Logo Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative flex items-center justify-center"
          >
            {/* Mobile Frame */}
            <div className="relative w-[320px] h-[640px] mx-auto">
              {/* Phone Frame */}
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-2 shadow-2xl">
                <div className="w-full h-full rounded-[2.5rem] bg-black overflow-hidden relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />
                  
                  {/* Screen Content */}
                  <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
                    {/* Video Wrapper for better scaling control */}
                    <div className="w-full h-full flex items-center justify-center">
                      <motion.video
                        ref={videoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="max-w-full max-h-full"
                        style={{
                          objectFit: 'contain',
                          width: '100%',
                          height: '100%',
                          transform: 'scale(1.5)',
                          transformOrigin: 'center center',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: videoReady ? 1 : 0.7 }}
                        transition={{ delay: 1, duration: 1 }}
                      >
                        <source src="/blendn-logo-animation.mp4" type="video/mp4" />
                      </motion.video>
                      {!videoReady && (
                        <div 
                          className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer z-10"
                          onClick={() => {
                            videoRef.current?.play();
                            setVideoReady(true);
                          }}
                        >
                          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z"/>
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating glow rings around phone */}
              <motion.div
                className="absolute inset-0 rounded-[3rem] border-2 border-violet-500/20"
                animate={{ 
                  boxShadow: [
                    "0 0 40px rgba(139, 92, 246, 0.3)",
                    "0 0 80px rgba(139, 92, 246, 0.5)",
                    "0 0 40px rgba(139, 92, 246, 0.3)",
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -top-20 -right-20 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 20, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.3, 1], rotate: [360, 180, 0] }}
              transition={{ duration: 25, repeat: Infinity }}
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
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
      </motion.div>
    </section>
  );
}

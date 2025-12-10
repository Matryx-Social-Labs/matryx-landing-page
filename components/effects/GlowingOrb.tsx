"use client";

import { motion } from "framer-motion";

interface GlowingOrbProps {
  size?: number;
  color?: string;
  delay?: number;
  className?: string;
}

export default function GlowingOrb({
  size = 300,
  color = "violet",
  delay = 0,
  className = "",
}: GlowingOrbProps) {
  const colorMap: Record<string, string> = {
    violet: "from-violet-600/40 via-purple-500/20 to-transparent",
    cyan: "from-cyan-500/40 via-blue-500/20 to-transparent",
    pink: "from-pink-500/40 via-fuchsia-500/20 to-transparent",
    blue: "from-blue-500/40 via-indigo-500/20 to-transparent",
  };

  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, var(--tw-gradient-stops))`,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0.4, 0.7, 0.4],
        scale: [1, 1.2, 1],
        x: [0, 30, -20, 0],
        y: [0, -20, 30, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <div className={`w-full h-full rounded-full bg-gradient-radial ${colorMap[color]}`} />
    </motion.div>
  );
}


"use client";

import { motion } from "framer-motion";

interface HeartbeatPulseProps {
  className?: string;
  color?: string;
  size?: number;
}

export default function HeartbeatPulse({
  className = "",
  color = "violet",
  size = 200,
}: HeartbeatPulseProps) {
  const colorMap: Record<string, string> = {
    violet: "border-violet-500/30",
    cyan: "border-cyan-500/30",
    pink: "border-pink-500/30",
    white: "border-white/20",
  };

  return (
    <div className={`absolute ${className}`} style={{ width: size, height: size }}>
      {/* Core pulse */}
      <motion.div
        className={`absolute inset-0 rounded-full border-2 ${colorMap[color]}`}
        animate={{
          scale: [1, 1.5, 1.8],
          opacity: [0.6, 0.3, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
      {/* Secondary pulse */}
      <motion.div
        className={`absolute inset-0 rounded-full border ${colorMap[color]}`}
        animate={{
          scale: [1, 1.3, 1.6],
          opacity: [0.4, 0.2, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
          delay: 0.3,
        }}
      />
      {/* Center dot */}
      <motion.div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-${color}-400 to-${color}-600`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}


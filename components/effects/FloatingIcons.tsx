"use client";

import { motion } from "framer-motion";

const icons = [
  { emoji: "💜", size: 30, x: "10%", y: "20%", delay: 0 },
  { emoji: "🌐", size: 24, x: "85%", y: "15%", delay: 0.5 },
  { emoji: "✨", size: 20, x: "15%", y: "70%", delay: 1 },
  { emoji: "🔗", size: 22, x: "80%", y: "75%", delay: 1.5 },
  { emoji: "💫", size: 26, x: "50%", y: "10%", delay: 2 },
  { emoji: "🎯", size: 24, x: "90%", y: "45%", delay: 2.5 },
  { emoji: "⚡", size: 22, x: "5%", y: "45%", delay: 3 },
];

export default function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: icon.x,
            top: icon.y,
            fontSize: icon.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
            delay: icon.delay,
          }}
          style={{ willChange: "transform, opacity" }}
        >
          {icon.emoji}
        </motion.div>
      ))}
    </div>
  );
}


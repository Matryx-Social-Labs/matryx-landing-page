"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Node {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

interface Connection {
  from: number;
  to: number;
}

export default function NetworkGraph() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);

  useEffect(() => {
    // Generate random nodes
    const colors = ["#8b5cf6", "#06b6d4", "#ec4899", "#3b82f6", "#10b981"];
    const newNodes: Node[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      size: 2 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setNodes(newNodes);

    // Generate connections between nearby nodes
    const newConnections: Connection[] = [];
    for (let i = 0; i < newNodes.length; i++) {
      for (let j = i + 1; j < newNodes.length; j++) {
        const dx = newNodes[i].x - newNodes[j].x;
        const dy = newNodes[i].y - newNodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 30 && Math.random() > 0.3) {
          newConnections.push({ from: i, to: j });
        }
      }
    }
    setConnections(newConnections);
  }, []);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="network-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* Connection lines */}
      {connections.map((conn, i) => {
        const from = nodes[conn.from];
        const to = nodes[conn.to];
        if (!from || !to) return null;

        return (
          <motion.line
            key={`conn-${i}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="url(#network-gradient)"
            strokeWidth="0.15"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => (
        <motion.g key={node.id}>
          {/* Glow effect */}
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.size * 2}
            fill={node.color}
            opacity={0.1}
            animate={{
              r: [node.size * 2, node.size * 3, node.size * 2],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Core */}
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.size / 2}
            fill={node.color}
            animate={{
              r: [node.size / 2, node.size / 1.5, node.size / 2],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 1.5 + Math.random(),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.g>
      ))}
    </svg>
  );
}


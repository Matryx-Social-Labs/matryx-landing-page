"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface MatrixLoaderProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  distanceFromCenter: number;
  id: number;
}

interface MSTEdge {
  from: number;
  to: number;
  distance: number;
  animationDelay: number;
}

export default function MatrixLoader({ onComplete }: MatrixLoaderProps) {
  const [phase, setPhase] = useState<"pulse" | "connecting" | "text" | "complete">("pulse");
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const phaseRef = useRef<"pulse" | "connecting" | "text" | "complete">("pulse");
  const connectionProgressRef = useRef(0);
  const mstEdgesRef = useRef<MSTEdge[]>([]);
  const [heartGlow, setHeartGlow] = useState(false);
  const [heartStopped, setHeartStopped] = useState(false);

  const colors = ["#8b5cf6", "#06b6d4", "#ec4899", "#a78bfa", "#67e8f9"];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Update phase ref
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Determine which quadrant a particle belongs to (top, bottom, left, right)
  const getQuadrant = (particle: Particle, centerX: number, centerY: number): 'top' | 'bottom' | 'left' | 'right' => {
    const dx = particle.x - centerX;
    const dy = particle.y - centerY;
    
    // Divide into 4 triangles using diagonal lines
    if (Math.abs(dx) > Math.abs(dy)) {
      // Left or Right
      return dx < 0 ? 'left' : 'right';
    } else {
      // Top or Bottom
      return dy < 0 ? 'top' : 'bottom';
    }
  };

  // Build Minimum Spanning Tree for a specific quadrant - ensuring center is always root
  const buildMSTForQuadrant = (
    particles: Particle[], 
    particleIndices: number[],
    centerX: number, 
    centerY: number,
    quadrant: 'top' | 'bottom' | 'left' | 'right'
  ) => {
    const edges: MSTEdge[] = [];
    const inMST = new Set<number>();
    
    // Calculate distance from each particle to center
    const distancesToCenter = particleIndices.map((idx) => ({
      index: idx,
      distance: Math.sqrt(Math.pow(particles[idx].x - centerX, 2) + Math.pow(particles[idx].y - centerY, 2)),
    }));
    
    const maxDist = Math.max(...distancesToCenter.map(d => d.distance), 1);
    
    // Calculate all possible edges within this quadrant
    const allEdges: Array<{ from: number; to: number; distance: number }> = [];
    
    // CRITICAL: Always add edges from center to all particles first (guarantees connectivity)
    particleIndices.forEach((idx) => {
      const dist = Math.sqrt(Math.pow(particles[idx].x - centerX, 2) + Math.pow(particles[idx].y - centerY, 2));
      allEdges.push({ from: -1, to: idx, distance: dist });
    });
    
    // Add edges between particles in the same quadrant (only if they're close)
    for (let i = 0; i < particleIndices.length; i++) {
      for (let j = i + 1; j < particleIndices.length; j++) {
        const idx1 = particleIndices[i];
        const idx2 = particleIndices[j];
        const dx = particles[idx1].x - particles[idx2].x;
        const dy = particles[idx1].y - particles[idx2].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Only connect nearby particles to avoid disjointed sections
        if (dist < 400) {
          allEdges.push({ from: idx1, to: idx2, distance: dist });
        }
      }
    }
    
    // Sort edges by distance (prefer shorter connections, but center connections are always available)
    allEdges.sort((a, b) => {
      // Prioritize center connections slightly to ensure connectivity
      if (a.from === -1 && b.from !== -1) return -1;
      if (a.from !== -1 && b.from === -1) return 1;
      return a.distance - b.distance;
    });
    
    // Prim's algorithm - ALWAYS start from center (heart) as root
    inMST.add(-1); // Center is always the root
    
    // Keep connecting until all particles in this quadrant are in MST
    while (inMST.size < particleIndices.length + 1) {
      let minEdge: { from: number; to: number; distance: number } | null = null;
      
      // Find minimum edge connecting MST to non-MST
      // Prioritize edges that connect to center or to particles already in MST
      for (const edge of allEdges) {
        const fromInMST = edge.from === -1 || inMST.has(edge.from);
        const toInMST = edge.to === -1 || inMST.has(edge.to);
        
        // Only consider edges that connect MST to non-MST
        if (fromInMST && !toInMST) {
          if (!minEdge || edge.distance < minEdge.distance) {
            minEdge = edge;
          }
        } else if (!fromInMST && toInMST) {
          if (!minEdge || edge.distance < minEdge.distance) {
            minEdge = { from: edge.to, to: edge.from, distance: edge.distance };
          }
        }
      }
      
      // GUARANTEE: If no edge found, force connect remaining particles directly to center
      if (!minEdge) {
        for (const idx of particleIndices) {
          if (!inMST.has(idx)) {
            const dist = distancesToCenter.find(d => d.index === idx)?.distance || 0;
            minEdge = { from: -1, to: idx, distance: dist };
            break;
          }
        }
      }
      
      if (!minEdge) break; // All particles connected
      
      // Add edge to MST
      const targetParticle = minEdge.to === -1 ? minEdge.from : minEdge.to;
      const targetDist = distancesToCenter.find(d => d.index === targetParticle)?.distance || 0;
      
      // Animation delay based on distance from center (furthest first)
      const animationDelay = maxDist > 0 ? 1 - (targetDist / maxDist) : 0;
      
      edges.push({
        from: minEdge.from,
        to: minEdge.to,
        distance: minEdge.distance,
        animationDelay: Math.max(0, animationDelay),
      });
      
      // Mark both nodes as in MST
      inMST.add(minEdge.from === -1 ? minEdge.to : minEdge.from);
      inMST.add(minEdge.to === -1 ? minEdge.from : minEdge.to);
    }
    
    // Verify all particles are connected (safety check)
    const allConnected = particleIndices.every(idx => inMST.has(idx));
    if (!allConnected) {
      // Force connect any remaining particles to center
      for (const idx of particleIndices) {
        if (!inMST.has(idx)) {
          const dist = distancesToCenter.find(d => d.index === idx)?.distance || 0;
          edges.push({
            from: -1,
            to: idx,
            distance: dist,
            animationDelay: 0,
          });
        }
      }
    }
    
    // Sort edges by animation delay (furthest from center first)
    edges.sort((a, b) => b.animationDelay - a.animationDelay);
    
    return edges;
  };

  // Canvas particle system
  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particlesRef.current = [];
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      // Use full screen dimensions for binomial tree - reach edges and corners
      const maxRadiusX = centerX * 1.0; // Use 100% of width to reach edges
      const maxRadiusY = centerY * 1.0; // Use 100% of height to reach edges
      const maxRadius = Math.sqrt(maxRadiusX * maxRadiusX + maxRadiusY * maxRadiusY);
      
      // Binomial tree structure: create levels with exponential growth
      // Level 0: 1 node (center/heart)
      // Level 1: 2 nodes
      // Level 2: 4 nodes
      // Level 3: 8 nodes
      // etc.
      
      let particleId = 0;
      const levels = 6; // Number of levels in the binomial tree
      
      for (let level = 0; level < levels; level++) {
        const nodesInLevel = Math.pow(2, level);
        // Use elliptical distribution to fill entire screen including edges
        // Scale to ensure outer levels reach screen edges
        const levelProgress = (level + 1) / levels;
        const radiusX = levelProgress * maxRadiusX;
        const radiusY = levelProgress * maxRadiusY;
        
        for (let nodeIndex = 0; nodeIndex < nodesInLevel; nodeIndex++) {
          // Distribute nodes evenly around the ellipse for this level
          const angle = (nodeIndex / nodesInLevel) * Math.PI * 2;
          
          // Add some randomness for natural look, but keep symmetric structure
          const angleOffset = (Math.random() - 0.5) * 0.2; // Small random offset
          const radiusXOffset = (Math.random() - 0.5) * (radiusX * 0.1);
          const radiusYOffset = (Math.random() - 0.5) * (radiusY * 0.1);
          
          // Use elliptical coordinates to fill entire screen
          const x = centerX + Math.cos(angle + angleOffset) * (radiusX + radiusXOffset);
          const y = centerY + Math.sin(angle + angleOffset) * (radiusY + radiusYOffset);
          
          // Clamp to canvas bounds
          const clampedX = Math.max(0, Math.min(canvas.width, x));
          const clampedY = Math.max(0, Math.min(canvas.height, y));
          
          const dx = clampedX - centerX;
          const dy = clampedY - centerY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          particlesRef.current.push({
            x: clampedX,
            y: clampedY,
            vx: (Math.random() - 0.5) * 0.1, // Slower movement for stability
            vy: (Math.random() - 0.5) * 0.1,
            size: Math.random() * 1.2 + 0.8,
            opacity: Math.random() * 0.4 + 0.3,
            color: colors[Math.floor(Math.random() * colors.length)],
            distanceFromCenter: distance / maxRadius,
            id: particleId++,
          });
        }
      }
      
      // Add additional particles to fill gaps, using elliptical distribution
      const additionalParticles = Math.floor((canvas.width * canvas.height) / 8000);
      for (let i = 0; i < additionalParticles; i++) {
        const randomValue = Math.random();
        const normalizedRadius = Math.pow(randomValue, 2); // Quadratic for moderate density
        
        // Use elliptical distribution
        const radiusX = normalizedRadius * maxRadiusX;
        const radiusY = normalizedRadius * maxRadiusY;
        const angle = Math.random() * Math.PI * 2;
        
        const x = centerX + Math.cos(angle) * radiusX;
        const y = centerY + Math.sin(angle) * radiusY;
        
        const clampedX = Math.max(0, Math.min(canvas.width, x));
        const clampedY = Math.max(0, Math.min(canvas.height, y));
        
        const dx = clampedX - centerX;
        const dy = clampedY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        particlesRef.current.push({
          x: clampedX,
          y: clampedY,
          vx: (Math.random() - 0.5) * 0.1,
          vy: (Math.random() - 0.5) * 0.1,
          size: Math.random() * 1.2 + 0.8,
          opacity: Math.random() * 0.4 + 0.3,
          color: colors[Math.floor(Math.random() * colors.length)],
          distanceFromCenter: distance / maxRadius,
          id: particleId++,
        });
      }
      
      // Divide particles into 4 quadrants
      const topParticles: number[] = [];
      const bottomParticles: number[] = [];
      const leftParticles: number[] = [];
      const rightParticles: number[] = [];
      
      particlesRef.current.forEach((particle, idx) => {
        const quadrant = getQuadrant(particle, centerX, centerY);
        if (quadrant === 'top') topParticles.push(idx);
        else if (quadrant === 'bottom') bottomParticles.push(idx);
        else if (quadrant === 'left') leftParticles.push(idx);
        else rightParticles.push(idx);
      });
      
      // Build separate MST for each quadrant
      const topMST = buildMSTForQuadrant(particlesRef.current, topParticles, centerX, centerY, 'top');
      const bottomMST = buildMSTForQuadrant(particlesRef.current, bottomParticles, centerX, centerY, 'bottom');
      const leftMST = buildMSTForQuadrant(particlesRef.current, leftParticles, centerX, centerY, 'left');
      const rightMST = buildMSTForQuadrant(particlesRef.current, rightParticles, centerX, centerY, 'right');
      
      // Combine all MSTs
      mstEdgesRef.current = [...topMST, ...bottomMST, ...leftMST, ...rightMST];
    };

      const drawParticles = () => {
      const currentPhase = phaseRef.current;
      if (currentPhase === "complete") {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        return;
      }
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const progress = connectionProgressRef.current;
      
      // Draw MST edges (growing from edges to center)
      // Keep drawing connections during connecting phase and after (during glow)
      if (currentPhase === "connecting" || (currentPhase === "text" && progress < 1)) {
        mstEdgesRef.current.forEach((edge) => {
          // Check if this edge should be visible based on animation delay
          const edgeProgress = Math.max(0, (progress - edge.animationDelay) / 0.3);
          
          if (edgeProgress > 0) {
            let fromX: number, fromY: number, toX: number, toY: number;
            
            if (edge.from === -1) {
              // From center
              fromX = centerX;
              fromY = centerY;
              toX = particlesRef.current[edge.to].x;
              toY = particlesRef.current[edge.to].y;
            } else if (edge.to === -1) {
              // To center
              fromX = particlesRef.current[edge.from].x;
              fromY = particlesRef.current[edge.from].y;
              toX = centerX;
              toY = centerY;
            } else {
              // Between particles
              fromX = particlesRef.current[edge.from].x;
              fromY = particlesRef.current[edge.from].y;
              toX = particlesRef.current[edge.to].x;
              toY = particlesRef.current[edge.to].y;
            }
            
            // Animate line drawing - clamp progress to 1
            const clampedProgress = Math.min(edgeProgress, 1);
            const endX = fromX + (toX - fromX) * clampedProgress;
            const endY = fromY + (toY - fromY) * clampedProgress;
            
            ctx.beginPath();
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(endX, endY);
            
            // Get color from the particle (or use gradient)
            const particle = edge.from === -1 
              ? particlesRef.current[edge.to] 
              : particlesRef.current[edge.from];
            
            ctx.strokeStyle = particle.color;
            ctx.globalAlpha = clampedProgress * 0.6;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        });
      }

      // Draw particles
      particlesRef.current.forEach((particle) => {
        // Update position (slow movement)
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Boundary check
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Draw particle (always visible)
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();
      });
      
      ctx.globalAlpha = 1;
      animationFrameRef.current = requestAnimationFrame(drawParticles);
    };

    resize();
    createParticles();
    drawParticles();

    window.addEventListener("resize", () => {
      resize();
      createParticles();
    });

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener("resize", resize);
    };
  }, [mounted]);

  // Animate connection progress
  useEffect(() => {
    if (phase !== "connecting") {
      connectionProgressRef.current = 0;
      setHeartGlow(false);
      setHeartStopped(false);
      return;
    }

    connectionProgressRef.current = 0;
    setHeartGlow(false);
    setHeartStopped(false);
    const startTime = Date.now();
    const duration = 2000; // 2 seconds for full connection

    const animate = () => {
      // Continue animating during connecting phase and keep progress at 1 during text phase
      if (phaseRef.current === "connecting") {
        const elapsed = Date.now() - startTime;
        connectionProgressRef.current = Math.min(elapsed / duration, 1);
        
        // Trigger dramatic heart stop and glow when connections are complete
        if (connectionProgressRef.current >= 1 && !heartGlow) {
          setHeartStopped(true);
          // Small delay before glow for dramatic effect
          setTimeout(() => {
            setHeartGlow(true);
          }, 300);
        }
        
        requestAnimationFrame(animate);
      } else if (phaseRef.current === "text") {
        // Keep progress at 1 to maintain connections visible
        connectionProgressRef.current = 1;
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [phase]);

  useEffect(() => {
    if (!mounted) return;

    // Phase 1: Heartbeat pulse (1.5s)
    const pulseTimer = setTimeout(() => {
      setPhase("connecting");
    }, 1500);

    // Phase 2: Power surge connections (2s) + glow effect (1.5s)
    // Wait for connections to complete (2s) + glow effect duration (1.5s) = 3.5s after connecting starts
    const connectingTimer = setTimeout(() => {
      setPhase("text");
    }, 5000); // 1.5s (pulse) + 2s (connections) + 1.5s (glow) = 5s total

    // Phase 3: Text reveal (1.5s)
    const textTimer = setTimeout(() => {
      setPhase("complete");
      setTimeout(() => {
        onComplete();
      }, 800);
    }, 6500);

    return () => {
      clearTimeout(pulseTimer);
      clearTimeout(connectingTimer);
      clearTimeout(textTimer);
    };
  }, [mounted, onComplete]);

  if (!mounted) {
    return null;
  }

  return (
    <AnimatePresence>
      {phase !== "complete" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-50 bg-slate-950 overflow-hidden"
        >
          {/* Canvas for particles - always visible */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.7 }}
          />

          {/* Animated gradient background - fades out when text appears */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: phase === "text" 
                ? "radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.95) 0%, rgba(2, 6, 23, 0.98) 100%)"
                : [
                    "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
                    "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 70%)",
                    "radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.15) 0%, transparent 70%)",
                    "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
                  ],
            }}
            transition={{
              duration: phase === "text" ? 1 : 8,
              repeat: phase === "text" ? 0 : Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Subtle grid - fades out when text appears */}
          <motion.div
            className="absolute inset-0 bg-grid-pattern"
            animate={{
              opacity: phase === "text" ? 0 : 0.05,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          />

          {/* Central heartbeat pulse - Core of the brand */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative z-10"
              animate={{
                scale: heartStopped 
                  ? [1.2, 1.5, 1] // Dramatic final pulse then stop
                  : phase === "pulse" || phase === "connecting" 
                  ? [1, 1.2, 1] 
                  : 1,
              }}
              transition={{
                duration: heartStopped ? 0.4 : 1.5,
                repeat: heartStopped ? 0 : (phase === "pulse" || phase === "connecting" ? Infinity : 0),
                ease: heartStopped ? "easeOut" : "easeInOut",
              }}
            >
              {/* Pulsing rings - fade out when text appears */}
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                  style={{
                    width: `${150 * i}px`,
                    height: `${150 * i}px`,
                    borderColor: `rgba(236, 72, 153, ${0.4 / i})`,
                  }}
                  animate={{
                    scale: heartStopped
                      ? [1.3, 2, 0] // Dramatic expansion then fade
                      : phase === "pulse" || phase === "connecting" 
                      ? [1, 1.3, 1] 
                      : phase === "text" 
                      ? 0 
                      : 1,
                    opacity: heartStopped
                      ? [0.4 / i, 0.8 / i, 0]
                      : phase === "pulse" || phase === "connecting"
                      ? [0.4 / i, 0.1 / i, 0.4 / i] 
                      : phase === "text" 
                      ? 0 
                      : 0.2 / i,
                  }}
                  transition={{
                    duration: heartStopped ? 0.5 : (phase === "text" ? 0.8 : 1.5),
                    delay: heartStopped ? i * 0.1 : (phase === "text" ? 0 : i * 0.2),
                    repeat: heartStopped ? 0 : (phase === "pulse" || phase === "connecting" ? Infinity : 0),
                    ease: heartStopped ? "easeOut" : "easeInOut",
                  }}
                />
              ))}

              {/* Shock wave effect when heart stops */}
              {heartStopped && (
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: "200px",
                    height: "200px",
                    background: "radial-gradient(circle, rgba(236, 72, 153, 0.6) 0%, transparent 70%)",
                    filter: "blur(30px)",
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 2, 3],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                />
              )}

              {/* Central heart icon - dramatic stop */}
              <motion.div
                className="relative w-20 h-20 flex items-center justify-center"
                animate={{
                  scale: heartStopped
                    ? [1.1, 1.3, 1] // Final dramatic pulse then freeze
                    : phase === "pulse" || phase === "connecting"
                    ? [1, 1.1, 1] 
                    : phase === "text" 
                    ? 0 
                    : 1,
                  opacity: phase === "text" ? 0 : 1,
                }}
                transition={{
                  duration: heartStopped ? 0.3 : (phase === "text" ? 0.8 : 1.5),
                  repeat: heartStopped ? 0 : (phase === "pulse" || phase === "connecting" ? Infinity : 0),
                  ease: heartStopped ? "easeOut" : "easeInOut",
                }}
              >
                {/* Glowing effect when connections complete */}
                {heartGlow && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    initial={{ scale: 1, opacity: 0 }}
                    animate={{
                      scale: [1, 2, 1.5],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: 1,
                      ease: "easeOut",
                    }}
                    style={{
                      background: "radial-gradient(circle, rgba(236, 72, 153, 0.6) 0%, transparent 70%)",
                      filter: "blur(20px)",
                    }}
                  />
                )}
                <motion.svg
                  className="w-full h-full text-pink-500 drop-shadow-2xl relative z-10"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  animate={heartStopped ? {
                    filter: [
                      "drop-shadow(0 0 20px rgba(236, 72, 153, 1))",
                      "drop-shadow(0 0 40px rgba(236, 72, 153, 1))",
                      "drop-shadow(0 0 30px rgba(236, 72, 153, 0.9))",
                    ],
                  } : heartGlow ? {
                    filter: [
                      "drop-shadow(0 0 10px rgba(236, 72, 153, 0.8))",
                      "drop-shadow(0 0 30px rgba(236, 72, 153, 1))",
                      "drop-shadow(0 0 20px rgba(236, 72, 153, 0.8))",
                    ],
                  } : {}}
                  transition={{
                    duration: heartStopped ? 0.4 : (heartGlow ? 1.5 : 0),
                    repeat: heartStopped ? 0 : (heartGlow ? Infinity : 0),
                    ease: "easeInOut",
                  }}
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </motion.svg>
              </motion.div>
            </motion.div>
          </div>

          {/* Company name reveal with clean background */}
          {phase === "text" && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              {/* Subtle backdrop for text readability */}
              <motion.div
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
              
              <div className="relative z-10 text-center px-4">
                <motion.h1
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                  <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl">
                    Matrix Social Labs
                  </span>
                </motion.h1>
                <motion.p
                  className="text-lg sm:text-xl md:text-2xl text-gray-300 font-light"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                >
                  Digital products with a heartbeat
                </motion.p>
              </div>
            </motion.div>
          )}

          {/* Loading indicator (only during pulse phase) */}
          {phase === "pulse" && (
            <motion.div
              className="absolute bottom-16 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="flex gap-2"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-violet-400"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

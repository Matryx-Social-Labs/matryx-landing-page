"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface DataPoint {
  label: string;
  value: number;
  color: string;
}

interface InteractiveChartProps {
  data: DataPoint[];
  type?: "bar" | "pie" | "line";
  height?: number;
  showLabels?: boolean;
}

export default function InteractiveChart({
  data,
  type = "bar",
  height = 300,
  showLabels = true,
}: InteractiveChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data.map((d) => d.value));

  if (type === "bar") {
    return (
      <div className="w-full" style={{ height }}>
        <div className="flex items-end justify-between gap-2 h-full">
          {data.map((point, index) => (
            <motion.div
              key={index}
              className="flex-1 flex flex-col items-center gap-2"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <motion.div
                className="w-full rounded-t-lg relative overflow-hidden"
                style={{
                  height: `${(point.value / maxValue) * 100}%`,
                  backgroundColor: point.color,
                }}
                initial={{ height: 0 }}
                whileInView={{ height: `${(point.value / maxValue) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
              >
                {hoveredIndex === index && (
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
              </motion.div>
              {showLabels && (
                <motion.span
                  className="text-xs text-gray-400 text-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {point.label}
                </motion.span>
              )}
              {hoveredIndex === index && (
                <motion.div
                  className="absolute -top-8 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-lg text-sm text-white whitespace-nowrap"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {point.value.toLocaleString("en-IN")}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Pie chart implementation
  if (type === "pie") {
    const total = data.reduce((sum, d) => sum + d.value, 0);
    let currentAngle = 0;

    return (
      <div className="w-full flex items-center justify-center" style={{ height }}>
        <svg viewBox="0 0 200 200" className="w-full h-full max-w-md">
          {data.map((point, index) => {
            const percentage = (point.value / total) * 100;
            const angle = (point.value / total) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            currentAngle += angle;

            const startAngleRad = (startAngle * Math.PI) / 180;
            const endAngleRad = (endAngle * Math.PI) / 180;

            const x1 = 100 + 80 * Math.cos(startAngleRad);
            const y1 = 100 + 80 * Math.sin(startAngleRad);
            const x2 = 100 + 80 * Math.cos(endAngleRad);
            const y2 = 100 + 80 * Math.sin(endAngleRad);

            const largeArc = angle > 180 ? 1 : 0;

            const pathData = [
              `M 100 100`,
              `L ${x1} ${y1}`,
              `A 80 80 0 ${largeArc} 1 ${x2} ${y2}`,
              `Z`,
            ].join(" ");

            return (
              <motion.path
                key={index}
                d={pathData}
                fill={point.color}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                style={{
                  filter: hoveredIndex === index ? "brightness(1.2)" : "brightness(1)",
                  cursor: "pointer",
                }}
              />
            );
          })}
        </svg>
      </div>
    );
  }

  return null;
}


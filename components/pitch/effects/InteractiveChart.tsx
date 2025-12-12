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
      <div className="w-full">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          {/* Pie Chart */}
          <div className="flex items-center justify-center w-full md:w-auto" style={{ minHeight: height }}>
            <svg 
              viewBox="0 0 200 200" 
              className="w-full h-auto max-w-[250px] max-h-[250px] md:max-w-[300px] md:max-h-[300px]"
              style={{ minWidth: '200px', minHeight: '200px' }}
            >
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
                      filter: hoveredIndex === index ? "brightness(1.2) drop-shadow(0 0 8px rgba(255,255,255,0.3))" : "brightness(1)",
                      cursor: "pointer",
                      transition: "filter 0.2s ease",
                    }}
                  />
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="w-full md:w-auto space-y-3 md:space-y-4">
            {data.map((point, index) => {
              const percentage = (point.value / total) * 100;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  className={`
                    relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer
                    ${hoveredIndex === index 
                      ? 'border-white/50 bg-white/5 scale-105' 
                      : 'border-white/10 bg-white/5 hover:border-white/30'
                    }
                  `}
                  style={{
                    boxShadow: hoveredIndex === index 
                      ? `0 0 20px ${point.color.replace('0.8', '0.3')}` 
                      : 'none',
                  }}
                >
                  <div className="flex items-center gap-4">
                    {/* Color Indicator */}
                    <div 
                      className="w-5 h-5 rounded-full flex-shrink-0 shadow-lg"
                      style={{ 
                        backgroundColor: point.color,
                        boxShadow: `0 0 12px ${point.color}`,
                      }}
                    />
                    
                    {/* Label and Value */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="text-white font-bold text-base md:text-lg">
                          {point.label}
                        </span>
                        <span 
                          className="text-lg md:text-xl font-bold flex-shrink-0"
                          style={{ color: point.color }}
                        >
                          {percentage.toFixed(1)}%
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.7, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: point.color }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Tooltip */}
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg text-sm text-white whitespace-nowrap z-10"
                      style={{
                        boxShadow: `0 4px 12px ${point.color.replace('0.8', '0.4')}`,
                      }}
                    >
                      {point.value}% • {point.label}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
}


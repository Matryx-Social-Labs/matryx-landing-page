"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeInUp, staggerContainer } from "@/lib/motion";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  animate?: boolean;
}

export default function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  animate = true,
}: SectionProps) {
  const Wrapper = animate ? motion.section : "section";
  const wrapperProps = animate
    ? {
        initial: "hidden",
        whileInView: "visible",
        viewport: { 
          once: true, 
          margin: "-100px 0px", // Trigger earlier, before element enters viewport
          amount: 0.1 // Trigger when just 10% visible for immediate response
        },
        variants: staggerContainer,
      }
    : {};

  return (
    <Wrapper
      id={id}
      className={`py-20 md:py-28 lg:py-32 relative ${className} ${animate ? 'gpu-accelerated' : ''}`}
      {...wrapperProps}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {animate ? (
          <motion.div variants={fadeInUp}>{children}</motion.div>
        ) : (
          children
        )}
      </div>
    </Wrapper>
  );
}


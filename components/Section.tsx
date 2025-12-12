"use client";

import { motion } from "framer-motion";
import { ReactNode, forwardRef } from "react";
import { fadeInUp, staggerContainer } from "@/lib/motion";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  animate?: boolean;
}

const Section = forwardRef<HTMLElement, SectionProps>(({
  children,
  id,
  className = "",
  containerClassName = "",
  animate = true,
}, ref) => {
  const Wrapper = animate ? motion.section : "section";
  const wrapperProps = animate
    ? {
        initial: "hidden",
        whileInView: "visible",
        viewport: { 
          once: true, 
          margin: "-150px 0px",
          amount: 0
        },
        variants: staggerContainer,
        ref: ref as any,
      }
    : { ref: ref as any };

  return (
    <Wrapper
      id={id}
      className={`py-20 md:py-28 lg:py-32 relative ${className} ${animate ? 'gpu-accelerated' : ''}`}
      {...wrapperProps}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {animate ? (
          <motion.div variants={fadeInUp}>
            {children}
          </motion.div>
        ) : (
          children
        )}
      </div>
    </Wrapper>
  );
});

Section.displayName = "Section";

export default Section;


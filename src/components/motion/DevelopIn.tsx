"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type DevelopInProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * The site's one signature entrance: the image is uncovered top to bottom,
 * like a print coming up in the tray. Reserved for hero photographs only.
 * Renders instantly for visitors who prefer reduced motion.
 */
export function DevelopIn({ children, delay = 0, className = "" }: DevelopInProps) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 1.4, delay, ease: [0.65, 0, 0.15, 1] }}
    >
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, delay, ease: [0.2, 0.7, 0.1, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

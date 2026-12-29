"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function InkReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      transition={{ type: "tween", duration: 0.65, ease: [0.2, 1, 0.3, 1] }}
      viewport={{ once: true, amount: 0.12 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

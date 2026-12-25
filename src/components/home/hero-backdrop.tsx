"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Lets the hero picture fall behind the page as it scrolls away. */
export function HeroBackdrop({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <div ref={frame} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: reducedMotion ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}

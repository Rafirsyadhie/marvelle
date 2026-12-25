"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Moves a photograph a few per cent inside its frame while the page scrolls.
 * The frame keeps its size, so nothing around it shifts.
 */
export function Parallax({
  children,
  className,
  strength = 6,
}: {
  children: ReactNode;
  className?: string;
  /** Extra picture above and below the frame, in per cent of the frame height. */
  strength?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  // Percentages in a transform refer to the enlarged picture, so the travel is scaled back to the frame.
  const travel = strength / (1 + strength / 50);
  const y = useTransform(scrollYProgress, [0, 1], [`${-travel}%`, `${travel}%`]);

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-x-0"
        style={{ top: `${-strength}%`, bottom: `${-strength}%`, y: reducedMotion ? 0 : y }}
      >
        {children}
      </motion.div>
    </div>
  );
}

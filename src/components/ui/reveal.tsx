"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Not quite 100%: browsers do not lazy-load a picture that is clipped away completely. */
const COVERED = "inset(99.7% 0% 0% 0%)";

type RevealProps = {
  children: ReactNode;
  /** Places the block in its parent. */
  className?: string;
  /** Lays out the children, for example as a grid. */
  contentClassName?: string;
  /** "rise" for text, "wipe" uncovers a photograph from the bottom edge. */
  effect?: "rise" | "wipe";
  /** Seconds. */
  delay?: number;
};

/**
 * Reveals its content once, when it scrolls into view.
 *
 * The content is visible in the HTML and is only hidden after hydration, and
 * only if it is still below the fold. Nothing depends on JavaScript to appear.
 */
export function Reveal({ children, className, contentClassName, effect = "rise", delay = 0 }: RevealProps) {
  const frame = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const outer = frame.current;
    const inner = content.current;
    if (!outer || !inner || reducedMotion) return;
    if (outer.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    if (effect === "wipe") inner.style.clipPath = COVERED;
    else {
      inner.style.opacity = "0";
      inner.style.transform = "translateY(26px)";
    }

    let controls: ReturnType<typeof animate> | undefined;
    const stop = inView(
      outer,
      () => {
        controls =
          effect === "wipe"
            ? animate(
                inner,
                { clipPath: [COVERED, "inset(0% 0% 0% 0%)"] },
                { duration: 1.25, ease: [0.76, 0, 0.24, 1], delay },
              )
            : animate(
                inner,
                { opacity: [0, 1], transform: ["translateY(26px)", "translateY(0px)"] },
                { duration: 0.95, ease: EASE, delay },
              );
      },
      { margin: "0px 0px -12% 0px" },
    );

    return () => {
      stop();
      controls?.stop();
      inner.style.clipPath = "";
      inner.style.opacity = "";
      inner.style.transform = "";
    };
  }, [delay, effect, reducedMotion]);

  return (
    <div ref={frame} className={className}>
      <div ref={content} data-reveal className={cn(effect === "wipe" && "relative h-full", contentClassName)}>
        {children}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Not quite 100%: browsers do not lazy-load a picture that is clipped away completely. */
const COVERED = "inset(99.7% 0% 0% 0%)";

const effects = {
  rise: {
    from: { opacity: "0", transform: "translateY(26px)" },
    to: { opacity: "1", transform: "translateY(0)" },
    timing: { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  },
  wipe: {
    from: { clipPath: COVERED },
    to: { clipPath: "inset(0% 0% 0% 0%)" },
    timing: { duration: 800, easing: "cubic-bezier(0.76, 0, 0.24, 1)" },
  },
};

type RevealProps = {
  children: ReactNode;
  /** Places the block in its parent. */
  className?: string;
  /** Lays out the children, for example as a grid. */
  contentClassName?: string;
  /** "rise" for text, "wipe" uncovers a photograph from the bottom edge. */
  effect?: keyof typeof effects;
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

  useEffect(() => {
    const outer = frame.current;
    const inner = content.current;
    if (!outer || !inner || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { from, to, timing } = effects[effect];
    let hidden = false;
    let animation: Animation | undefined;

    const show = () => {
      for (const property of Object.keys(from))
        inner.style.removeProperty(property === "clipPath" ? "clip-path" : property);
      hidden = false;
    };

    // The observer reports the position, so nothing has to be measured while the page hydrates.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!hidden) {
          if (entry.boundingClientRect.top < window.innerHeight) observer.disconnect();
          else {
            Object.assign(inner.style, from);
            hidden = true;
          }
        } else if (entry.isIntersecting) {
          observer.disconnect();
          animation = inner.animate([from, to], { ...timing, delay: delay * 1000, fill: "backwards" });
          show();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(outer);

    return () => {
      observer.disconnect();
      animation?.cancel();
      show();
    };
  }, [delay, effect]);

  return (
    <div ref={frame} className={className}>
      <div ref={content} data-reveal className={cn(effect === "wipe" && "relative h-full", contentClassName)}>
        {children}
      </div>
    </div>
  );
}

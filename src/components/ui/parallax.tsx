import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Moves a photograph a few per cent inside its frame while the page scrolls.
 * The frame keeps its size, so nothing around it shifts.
 *
 * The movement is a CSS scroll animation, so it costs no JavaScript. It follows
 * the nearest scroll container: parents that crop need `overflow-clip`, because
 * `overflow-hidden` counts as one. Browsers without support show a still picture.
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
  // Percentages in a transform refer to the enlarged picture, so the travel is scaled back to the frame.
  const travel = strength / (1 + strength / 50);

  return (
    <div className={cn("relative overflow-clip", className)}>
      <div
        className="photo-drift absolute inset-x-0"
        style={{ top: `${-strength}%`, bottom: `${-strength}%`, "--travel": `${travel}%` } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

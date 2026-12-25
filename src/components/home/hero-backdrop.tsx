import type { ReactNode } from "react";

/** Lets the hero picture fall behind the page as it scrolls away. */
export function HeroBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="hero-recede absolute inset-0">{children}</div>
    </div>
  );
}

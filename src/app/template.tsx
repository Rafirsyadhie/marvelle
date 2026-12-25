import type { ReactNode } from "react";

/** Remounts on every navigation, so each page fades in. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}

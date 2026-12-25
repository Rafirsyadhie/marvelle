"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** True once the page has scrolled further than `distance` pixels, or that many screens. Renders only when it changes. */
export function useScrolledPast(distance: number, unit: "px" | "screens" = "px"): boolean {
  const isPast = useCallback(
    () => window.scrollY > (unit === "px" ? distance : distance * window.innerHeight),
    [distance, unit],
  );
  return useSyncExternalStore(subscribe, isPast, () => false);
}

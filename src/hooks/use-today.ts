"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { todayIso } from "@/lib/dates";

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
};

/**
 * Today's date at the resort, or null while the page is still static HTML.
 * The build date must never leak into the calendar.
 */
export function useToday(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => todayIso(site.location.timezone),
    () => null,
  );
}

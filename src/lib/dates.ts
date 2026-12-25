import { addDays, differenceInCalendarDays, format, isValid, parse } from "date-fns";

/**
 * Stays are calendar dates, not moments in time, so they travel through the
 * app as "yyyy-MM-dd" strings. Those compare correctly as plain text and never
 * shift with the visitor's time zone.
 */
const ISO = "yyyy-MM-dd";

export function toIso(date: Date): string {
  return format(date, ISO);
}

export function fromIso(iso: string): Date {
  return parse(iso, ISO, new Date(2000, 0, 1));
}

export function isIsoDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && isValid(fromIso(value));
}

/** Today's date where the resort is, so nobody can book a day that is already over there. */
export function todayIso(timeZone: string, now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function addDaysIso(iso: string, days: number): string {
  return toIso(addDays(fromIso(iso), days));
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  return differenceInCalendarDays(fromIso(checkOut), fromIso(checkIn));
}

/** Every night of a stay. The check-out day is not a night. */
export function eachNight(checkIn: string, checkOut: string): string[] {
  const nights = Math.max(0, nightsBetween(checkIn, checkOut));
  return Array.from({ length: nights }, (_, index) => addDaysIso(checkIn, index));
}

/** Whether a date falls in a span that repeats every year, including spans that run over New Year. */
export function isInYearlySpan(iso: string, span: { from: string; to: string }): boolean {
  const day = iso.slice(5);
  return span.from <= span.to ? day >= span.from && day <= span.to : day >= span.from || day <= span.to;
}

/** "Fri, 14 Aug 2026" */
export function formatDay(iso: string): string {
  return format(fromIso(iso), "EEE, d MMM yyyy");
}

/** "14 Aug" */
export function formatShortDay(iso: string): string {
  return format(fromIso(iso), "d MMM");
}

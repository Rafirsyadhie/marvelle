import { site } from "@/config/site";

/** Joins class names and drops empty values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

const wholeAmount = new Intl.NumberFormat(site.commerce.locale, {
  style: "currency",
  currency: site.commerce.currency,
  maximumFractionDigits: 0,
});

const exactAmount = new Intl.NumberFormat(site.commerce.locale, {
  style: "currency",
  currency: site.commerce.currency,
});

/** "$420", for rates and starting prices. */
export function formatPrice(amount: number): string {
  return wholeAmount.format(amount);
}

/** "$1,234.50", for totals. */
export function formatAmount(amount: number): string {
  return exactAmount.format(amount);
}

export function plural(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`;
}

/** Builds a mailto link that opens a prepared message in the visitor's own mail app. */
export function mailto(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

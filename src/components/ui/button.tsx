import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "outline-light";
type Size = "md" | "sm";

const base =
  "relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-control text-center font-medium " +
  "transition-[transform,color,border-color] duration-300 ease-out-soft active:scale-[0.98] " +
  // The hover fill rises from the bottom edge.
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-out-soft " +
  "[@media(hover:hover)]:hover:before:scale-y-100 " +
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory before:bg-charcoal",
  light: "bg-ivory text-forest before:bg-sand",
  outline:
    "border border-forest/45 text-forest before:bg-forest [@media(hover:hover)]:hover:text-ivory [@media(hover:hover)]:hover:border-forest",
  "outline-light":
    "border border-ivory/60 text-ivory before:bg-ivory [@media(hover:hover)]:hover:text-forest [@media(hover:hover)]:hover:border-ivory",
};

const sizes: Record<Size, string> = {
  md: "min-h-13 px-7 py-3 text-[0.9375rem]",
  sm: "min-h-11 px-5 py-2 text-sm",
};

type StyleProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function buttonClass({ variant = "primary", size = "md", className }: Omit<StyleProps, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: StyleProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: StyleProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return <Link className={buttonClass({ variant, size, className })} {...props} />;
}

/** A link inside or below text, underlined at rest. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={cn("link-line inline-block py-1.5 font-medium", className)} {...props} />;
}

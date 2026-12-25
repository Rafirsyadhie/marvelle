"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type FilterChipsProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  value: Option;
  onChange: (option: Option) => void;
  /** Text for an option, when it differs from its value. */
  format?: (option: Option) => string;
  className?: string;
};

/** A row of filter buttons with one line that slides to the active option. Scrolls sideways on phones. */
export function FilterChips<Option extends string>({
  label,
  options,
  value,
  onChange,
  format = (option) => option,
  className,
}: FilterChipsProps<Option>) {
  const id = useId();
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("-mx-[clamp(1.25rem,4.4vw,4.5rem)] border-b border-line", className)}
    >
      <div className="no-scrollbar flex gap-x-7 overflow-x-auto px-[clamp(1.25rem,4.4vw,4.5rem)] md:gap-x-9">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
            className={cn(
              "relative min-h-12 shrink-0 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:-outline-offset-2",
              option === value ? "text-forest" : "text-taupe-text hover:text-charcoal",
            )}
          >
            {format(option)}
            {option === value && (
              <motion.span
                layoutId={id}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 h-0.5 bg-forest"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

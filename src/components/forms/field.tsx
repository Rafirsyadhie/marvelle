import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const controlStyle =
  "w-full rounded-control border border-charcoal/30 bg-white px-4 py-3 text-base text-charcoal transition-colors duration-200 " +
  "placeholder:text-taupe-text hover:border-charcoal/55 focus-visible:border-forest focus-visible:outline-offset-0 " +
  "aria-invalid:border-alert";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label, control and message. The control needs id, aria-invalid and aria-describedby from `fieldProps`. */
export function Field({ id, label, error, hint, optional, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-taupe-text">Optional</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-taupe-text">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function fieldProps(id: string, error?: string, hint?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  } as const;
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlStyle, "min-h-13", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={5} className={cn(controlStyle, "min-h-32 resize-y", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        controlStyle,
        "min-h-13 appearance-none bg-[length:0.75rem] bg-[position:right_1rem_center] bg-no-repeat pr-10",
        "bg-[image:url('data:image/svg+xml,%3Csvg_xmlns=%22http://www.w3.org/2000/svg%22_viewBox=%220_0_12_8%22_fill=%22none%22_stroke=%22%23242521%22_stroke-width=%221.4%22%3E%3Cpath_d=%22m1_1.5_5_5_5-5%22/%3E%3C/svg%3E')]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

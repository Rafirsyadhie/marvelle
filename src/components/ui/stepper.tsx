import { Minus, Plus } from "lucide-react";

type StepperProps = {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

const buttonStyle =
  "grid size-11 place-items-center rounded-full border border-line text-forest transition-[transform,background-color,border-color] duration-200 " +
  "enabled:hover:border-forest enabled:hover:bg-cream enabled:active:scale-95 disabled:opacity-35";

/** Plus and minus buttons around a number. */
export function Stepper({ label, hint, value, min, max, onChange }: StepperProps) {
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-6">
      <div>
        <p className="font-medium">{label}</p>
        {hint && <p className="text-sm text-taupe-text">{hint}</p>}
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className={buttonStyle}
          aria-label={`Fewer: ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          <Minus aria-hidden className="size-4" strokeWidth={1.5} />
        </button>
        <output aria-live="polite" className="w-8 text-center font-medium tabular-nums">
          {value}
        </output>
        <button
          type="button"
          className={buttonStyle}
          aria-label={`More: ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          <Plus aria-hidden className="size-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

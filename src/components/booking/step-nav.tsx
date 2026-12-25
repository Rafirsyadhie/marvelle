import { Check } from "lucide-react";
import { bookingSteps, stepIndex, type BookingStep } from "@/lib/booking-steps";
import { cn } from "@/lib/utils";

type StepNavProps = { current: BookingStep; furthest: BookingStep; onSelect: (step: BookingStep) => void };

/** Progress of the reservation. Finished steps can be opened again. */
export function StepNav({ current, furthest, onSelect }: StepNavProps) {
  const position = stepIndex(current);
  const reachable = stepIndex(furthest);

  return (
    <nav aria-label="Reservation steps">
      <ol className="grid grid-cols-4 gap-1.5 md:gap-3">
        {bookingSteps.map((step, index) => {
          const isDone = index < position;
          return (
            <li key={step.id}>
              <button
                type="button"
                disabled={index > reachable}
                aria-current={index === position ? "step" : undefined}
                onClick={() => index !== position && onSelect(step.id)}
                className={cn(
                  "flex min-h-13 w-full items-start gap-2 border-t-2 pt-3 text-left text-sm font-medium transition-colors md:text-base",
                  index <= position ? "border-forest" : "border-line",
                  index > reachable ? "text-taupe-text" : "text-charcoal enabled:hover:text-forest",
                )}
              >
                <span className={cn(index !== position && "max-md:sr-only")}>{step.label}</span>
                {isDone && <Check aria-hidden className="mt-1 size-4 shrink-0 text-forest" strokeWidth={1.75} />}
                {isDone && <span className="sr-only">(done)</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

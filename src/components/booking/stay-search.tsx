"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { addMonths } from "date-fns";
import type { StaySearch as StaySearchValue } from "@/types";
import { site } from "@/config/site";
import { Calendar } from "@/components/booking/calendar";
import { FieldPopover } from "@/components/booking/field-popover";
import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/ui/stepper";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useToday } from "@/hooks/use-today";
import { isValidSearch, searchToQuery, validateSearch, type SearchErrors } from "@/lib/booking";
import { formatDay, fromIso, nightsBetween, toIso } from "@/lib/dates";
import { cn, plural } from "@/lib/utils";

type Draft = Omit<StaySearchValue, "checkIn" | "checkOut"> & { checkIn: string | null; checkOut: string | null };
type Panel = "checkIn" | "checkOut" | "guests";

type StaySearchProps = {
  /** "bar" lays the fields out in a row from tablet up, "stack" keeps them in a column. */
  layout?: "bar" | "stack";
  initial?: Partial<StaySearchValue> | null;
  submitLabel?: string;
  /** Added to the booking link, for example a chosen room or offer. */
  extraParams?: Record<string, string>;
  /** Handles the search in place. Without it, the form opens the booking page. */
  onSearch?: (search: StaySearchValue) => void;
  onChange?: (search: Partial<StaySearchValue>) => void;
  className?: string;
};

const { maxAdults, maxChildren, maxRooms, maxAdvanceMonths } = site.booking;

export function StaySearch({
  layout = "bar",
  initial,
  submitLabel = "Search availability",
  extraParams,
  onSearch,
  onChange,
  className,
}: StaySearchProps) {
  const router = useRouter();
  const today = useToday();
  const isWide = useMediaQuery("(min-width: 1024px)");
  const errorId = useId();
  const form = useRef<HTMLFormElement>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [errors, setErrors] = useState<SearchErrors>({});
  const [draft, setDraft] = useState<Draft>({
    checkIn: initial?.checkIn ?? null,
    checkOut: initial?.checkOut ?? null,
    adults: initial?.adults ?? 2,
    children: initial?.children ?? 0,
    rooms: initial?.rooms ?? 1,
  });

  const update = (change: Partial<Draft>) => {
    const next = { ...draft, ...change };
    setDraft(next);
    setErrors({});
    onChange?.({ ...next, checkIn: next.checkIn ?? undefined, checkOut: next.checkOut ?? undefined });
  };

  const focusTrigger = (name: Panel) =>
    form.current?.querySelector<HTMLButtonElement>(`[data-popover-trigger="${name}"]`)?.focus({ preventScroll: true });

  const closePanel = () => {
    if (panel && form.current?.contains(document.activeElement)) focusTrigger(panel);
    setPanel(null);
  };

  const selectDate = (iso: string) => {
    if (panel === "checkOut" && draft.checkIn && iso > draft.checkIn) {
      update({ checkOut: iso });
      focusTrigger("checkOut");
      setPanel(null);
      return;
    }
    update({
      checkIn: iso,
      checkOut: draft.checkOut && draft.checkOut > iso && panel === "checkIn" ? draft.checkOut : null,
    });
    setPanel("checkOut");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!today) return;
    const search = { ...draft, checkIn: draft.checkIn ?? undefined, checkOut: draft.checkOut ?? undefined };
    if (!isValidSearch(search, today)) {
      const found = validateSearch(search, today);
      setErrors(found);
      focusTrigger(found.dates ? (draft.checkIn && !draft.checkOut ? "checkOut" : "checkIn") : "guests");
      return;
    }
    if (onSearch) {
      onSearch(search);
      return;
    }
    const extra = extraParams ? `&${new URLSearchParams(extraParams).toString()}` : "";
    router.push(`/booking?${searchToQuery(search)}${extra}`);
  };

  const isBar = layout === "bar";
  const messages = Object.values(errors);
  const nights = draft.checkIn && draft.checkOut ? nightsBetween(draft.checkIn, draft.checkOut) : 0;
  const guestSummary = `${plural(draft.adults, "adult")}${draft.children ? `, ${plural(draft.children, "child", "children")}` : ""}, ${plural(draft.rooms, "room")}`;

  const trigger = (name: Panel, label: string, value: string, isEmpty = false, invalid = false) => (
    <button
      type="button"
      data-popover-trigger={name}
      aria-haspopup="dialog"
      aria-expanded={panel === name}
      data-invalid={invalid || undefined}
      aria-describedby={invalid ? errorId : undefined}
      onClick={() => setPanel(panel === name ? null : name)}
      className={cn(
        "flex h-full min-h-18 w-full flex-col justify-center px-5 py-3 text-left transition-colors duration-200 hover:bg-cream aria-expanded:bg-cream",
        "focus-visible:-outline-offset-2",
      )}
    >
      <span className={cn("text-sm", invalid ? "font-medium text-alert" : "text-taupe-text")}>{label}</span>
      <span className={cn("font-medium", isEmpty && "font-normal text-charcoal/75")}>{value}</span>
    </button>
  );

  return (
    <form
      ref={form}
      noValidate
      onSubmit={submit}
      aria-label="Search for a stay"
      className={cn("on-light text-charcoal", className)}
    >
      <div
        className={cn(
          "grid divide-y divide-line border border-line bg-white",
          isBar && "md:grid-cols-[1fr_1fr_1.25fr_auto] md:divide-x md:divide-y-0",
        )}
      >
        <div className={cn("relative grid grid-cols-2 divide-x divide-line", isBar && "md:col-span-2")}>
          {trigger(
            "checkIn",
            "Check-in",
            draft.checkIn ? formatDay(draft.checkIn) : "Add date",
            !draft.checkIn,
            Boolean(errors.dates),
          )}
          {trigger(
            "checkOut",
            "Check-out",
            draft.checkOut ? formatDay(draft.checkOut) : "Add date",
            !draft.checkOut,
            Boolean(errors.dates),
          )}
          {today && (
            <FieldPopover
              open={panel === "checkIn" || panel === "checkOut"}
              onClose={closePanel}
              title={panel === "checkOut" ? "Choose your check-out" : "Choose your check-in"}
            >
              <Calendar
                checkIn={draft.checkIn}
                checkOut={draft.checkOut}
                selecting={panel === "checkOut" ? "checkOut" : "checkIn"}
                minDate={today}
                maxDate={toIso(addMonths(fromIso(today), maxAdvanceMonths))}
                months={isWide && isBar ? 2 : 1}
                onSelect={selectDate}
              />
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4 text-sm">
                <p className="text-taupe-text" aria-live="polite">
                  {nights > 0
                    ? plural(nights, "night")
                    : panel === "checkOut" && draft.checkIn
                      ? "Now choose your check-out"
                      : "Choose your check-in"}
                </p>
                {(draft.checkIn || draft.checkOut) && (
                  <button
                    type="button"
                    onClick={() => {
                      update({ checkIn: null, checkOut: null });
                      setPanel("checkIn");
                    }}
                    className="link-line py-1.5 font-medium"
                  >
                    Clear dates
                  </button>
                )}
              </div>
            </FieldPopover>
          )}
        </div>

        <div className="relative">
          {trigger("guests", "Guests and rooms", guestSummary, false, Boolean(errors.guests ?? errors.rooms))}
          <FieldPopover
            open={panel === "guests"}
            onClose={closePanel}
            title="Guests and rooms"
            align={isBar ? "right" : "left"}
          >
            <div className="grid gap-5 md:w-72">
              <Stepper
                label="Adults"
                min={1}
                max={maxAdults}
                value={draft.adults}
                onChange={(adults) => update({ adults, rooms: Math.min(draft.rooms, adults) })}
              />
              <Stepper
                label="Children"
                hint="Aged 0 to 12"
                min={0}
                max={maxChildren}
                value={draft.children}
                onChange={(children) => update({ children })}
              />
              <Stepper
                label="Rooms"
                hint="One adult per room"
                min={1}
                max={Math.min(maxRooms, draft.adults)}
                value={draft.rooms}
                onChange={(rooms) => update({ rooms })}
              />
              <Button variant="outline" size="sm" onClick={closePanel}>
                Done
              </Button>
            </div>
          </FieldPopover>
        </div>

        <div className={cn("grid p-3", isBar && "md:border-l-0")}>
          <Button type="submit" className="h-full">
            {submitLabel}
          </Button>
        </div>
      </div>
      <p id={errorId} role="alert" className={cn("text-sm font-medium text-alert", messages.length > 0 && "mt-3")}>
        {messages.join(" ")}
      </p>
    </form>
  );
}

"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  addDays,
  addMonths,
  differenceInCalendarMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fromIso, toIso } from "@/lib/dates";
import { cn } from "@/lib/utils";

type CalendarProps = {
  checkIn: string | null;
  checkOut: string | null;
  /** Which end of the stay the next click sets. Drives the hover preview. */
  selecting: "checkIn" | "checkOut";
  minDate: string;
  maxDate: string;
  months: 1 | 2;
  onSelect: (iso: string) => void;
};

const WEEK = { weekStartsOn: 1 } as const;
const KEY_STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

const clamp = (iso: string, min: string, max: string) => (iso < min ? min : iso > max ? max : iso);

/**
 * Range calendar. Arrow keys move by day and week, Page Up and Page Down by
 * month, Home and End to the edges of the week. One day is in the tab order.
 */
export function Calendar({ checkIn, checkOut, selecting, minDate, maxDate, months, onSelect }: CalendarProps) {
  const baseId = useId();
  const root = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(true);
  const [cursor, setCursor] = useState(() =>
    clamp((selecting === "checkOut" ? (checkOut ?? checkIn) : checkIn) ?? minDate, minDate, maxDate),
  );
  const [firstMonth, setFirstMonth] = useState(() => startOfMonth(fromIso(cursor)));
  const [hovered, setHovered] = useState<string | null>(null);

  // Focus follows the cursor when it was moved with the keyboard, and on opening.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    root.current?.querySelector<HTMLButtonElement>(`[data-date="${cursor}"]`)?.focus({ preventScroll: true });
  }, [cursor, firstMonth]);

  const moveCursor = (next: string) => {
    const target = clamp(next, minDate, maxDate);
    moveFocus.current = true;
    setCursor(target);
    const offset = differenceInCalendarMonths(fromIso(target), firstMonth);
    if (offset < 0) setFirstMonth(startOfMonth(fromIso(target)));
    if (offset >= months) setFirstMonth(addMonths(startOfMonth(fromIso(target)), 1 - months));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const date = fromIso(cursor);
    const step = KEY_STEPS[event.key];
    let next: Date | null = null;
    if (step) next = addDays(date, step);
    else if (event.key === "PageUp") next = addMonths(date, -1);
    else if (event.key === "PageDown") next = addMonths(date, 1);
    else if (event.key === "Home") next = startOfWeek(date, WEEK);
    else if (event.key === "End") next = endOfWeek(date, WEEK);
    if (!next) return;
    event.preventDefault();
    moveCursor(toIso(next));
  };

  const turnPage = (direction: 1 | -1) => {
    const month = addMonths(firstMonth, direction);
    setFirstMonth(month);
    // Keep a tabbable day on screen.
    setCursor(clamp(toIso(month), minDate, maxDate));
  };

  const rangeEnd = checkOut ?? (selecting === "checkOut" && checkIn && hovered && hovered > checkIn ? hovered : null);
  const canGoBack = toIso(firstMonth) > minDate;
  const canGoForward = toIso(addMonths(firstMonth, months)) <= maxDate;

  return (
    <div ref={root} className="relative">
      <div className="absolute inset-x-0 top-0 flex justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => turnPage(-1)}
          className="grid size-11 place-items-center rounded-full transition-colors enabled:hover:bg-cream disabled:opacity-30"
        >
          <ChevronLeft aria-hidden className="size-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          aria-label="Next month"
          disabled={!canGoForward}
          onClick={() => turnPage(1)}
          className="grid size-11 place-items-center rounded-full transition-colors enabled:hover:bg-cream disabled:opacity-30"
        >
          <ChevronRight aria-hidden className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex justify-center gap-10" onKeyDown={onKeyDown} onPointerLeave={() => setHovered(null)}>
        {Array.from({ length: months }, (_, index) => {
          const month = addMonths(firstMonth, index);
          const days = eachDayOfInterval({
            start: startOfWeek(month, WEEK),
            end: endOfWeek(endOfMonth(month), WEEK),
          });
          const weeks = Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
          const titleId = `${baseId}-${index}`;
          return (
            <div key={toIso(month)}>
              <p id={titleId} aria-live="polite" className="display-small flex h-11 items-center justify-center">
                {format(month, "MMMM yyyy")}
              </p>
              <table role="grid" aria-labelledby={titleId} className="mt-2 border-collapse">
                <thead>
                  <tr>
                    {days.slice(0, 7).map((day) => (
                      <th
                        key={day.getDay()}
                        scope="col"
                        abbr={format(day, "EEEE")}
                        className="h-9 w-11 text-xs font-medium text-taupe-text"
                      >
                        {format(day, "EEEEEE")}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((week) => (
                    <tr key={toIso(week[0]!)}>
                      {week.map((day) => {
                        const iso = toIso(day);
                        if (!isSameMonth(day, month)) return <td key={iso} className="size-11 p-0" />;
                        const isStart = iso === checkIn;
                        const isEnd = iso === rangeEnd;
                        const isBetween = Boolean(checkIn && rangeEnd && iso > checkIn && iso < rangeEnd);
                        const disabled = iso < minDate || iso > maxDate;
                        return (
                          <td
                            key={iso}
                            className={cn(
                              "size-11 p-0",
                              isBetween && "bg-cream",
                              isStart && rangeEnd && "bg-linear-to-r from-transparent from-50% to-cream to-50%",
                              isEnd && "bg-linear-to-r from-cream from-50% to-transparent to-50%",
                            )}
                          >
                            <button
                              type="button"
                              data-date={iso}
                              tabIndex={iso === cursor ? 0 : -1}
                              disabled={disabled}
                              aria-pressed={isStart || iso === checkOut}
                              aria-label={`${format(day, "EEEE, d MMMM yyyy")}${isStart ? ", check-in" : iso === checkOut ? ", check-out" : ""}`}
                              onClick={() => {
                                setCursor(iso);
                                onSelect(iso);
                              }}
                              onPointerEnter={() => setHovered(iso)}
                              onFocus={() => setHovered(iso)}
                              className={cn(
                                "grid size-11 place-items-center rounded-full text-[0.9375rem] tabular-nums transition-colors duration-150",
                                isStart || isEnd ? "bg-forest text-ivory" : "enabled:hover:bg-sand",
                                disabled && "text-taupe line-through decoration-1",
                              )}
                            >
                              {format(day, "d")}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import type { RoomType } from "@/types";
import { priceBands, rooms, roomTypes } from "@/data/accommodations";
import { RoomListItem } from "@/components/accommodation/room-list-item";
import { Select } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { FilterChips } from "@/components/ui/filter-chips";
import {
  countFilters,
  defaultFilters,
  filtersFromQuery,
  filtersToQuery,
  findRooms,
  sortOptions,
  type RoomFilters,
  type RoomSort,
} from "@/lib/rooms";
import { cn, formatPrice, plural } from "@/lib/utils";

const typeOptions = ["All", ...roomTypes] as const;
const typeLabels: Record<RoomType | "All", string> = {
  All: "All",
  Room: "Rooms",
  Suite: "Suites",
  Villa: "Villas",
  Residence: "Residences",
};

const largestRoom = Math.max(...rooms.map((room) => room.maxGuests));
const guestOptions = Array.from({ length: largestRoom - 1 }, (_, index) => index + 2);

function bandLabel({ min, max }: { min: number; max: number }): string {
  if (min === 0) return `Under ${formatPrice(max)}`;
  if (max === Infinity) return `${formatPrice(min)} and over`;
  return `${formatPrice(min)} to ${formatPrice(max)}`;
}

/** The filters live in the address, so a filtered list can be shared and survives the back button. */
export function RoomBrowser() {
  const params = useSearchParams();
  const pathname = usePathname();
  const [filters, setFilters] = useState(() => filtersFromQuery(params, roomTypes, priceBands));

  // Follow the address when it changes from outside, for example through a menu link.
  const [lastParams, setLastParams] = useState(params.toString());
  if (lastParams !== params.toString()) {
    setLastParams(params.toString());
    setFilters(filtersFromQuery(params, roomTypes, priceBands));
  }

  const change = (next: RoomFilters) => {
    setFilters(next);
    const query = filtersToQuery(next);
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };
  return <RoomList filters={filters} onChange={change} />;
}

/** Also rendered on its own as the static HTML, before the address is known. */
export function RoomList({ filters, onChange }: { filters: RoomFilters; onChange?: (filters: RoomFilters) => void }) {
  const [panelOpen, setPanelOpen] = useState(false);
  const results = findRooms(rooms, filters, priceBands);
  const active = countFilters(filters);
  const set = (part: Partial<RoomFilters>) => onChange?.({ ...filters, ...part });
  const reset = () => onChange?.({ ...defaultFilters, sort: filters.sort });

  return (
    <div>
      <FilterChips
        label="Room type"
        options={typeOptions}
        value={filters.type}
        onChange={(type) => set({ type })}
        format={(type) => typeLabels[type]}
      />

      <button
        type="button"
        aria-expanded={panelOpen}
        aria-controls="room-filters"
        onClick={() => setPanelOpen(!panelOpen)}
        className="mt-3 flex min-h-12 w-full items-center gap-3 font-medium md:hidden"
      >
        <SlidersHorizontal aria-hidden className="size-4.5" strokeWidth={1.5} />
        {panelOpen ? "Hide filters" : "Filter and sort"}
      </button>

      <div
        id="room-filters"
        className={cn(
          "gap-x-6 gap-y-4 pt-3 md:flex md:flex-wrap md:items-end md:pt-6",
          panelOpen ? "grid grid-cols-2" : "max-md:hidden",
        )}
      >
        <label className="block md:w-40">
          <span className="mb-1.5 block text-sm text-taupe-text">Guests</span>
          <Select value={filters.guests} onChange={(event) => set({ guests: Number(event.target.value) })}>
            <option value={0}>Any number</option>
            {guestOptions.map((count) => (
              <option key={count} value={count}>
                {count === largestRoom ? `${count} guests` : `${count} or more`}
              </option>
            ))}
          </Select>
        </label>
        <label className="block md:w-48">
          <span className="mb-1.5 block text-sm text-taupe-text">Price per night</span>
          <Select value={filters.price} onChange={(event) => set({ price: event.target.value })}>
            <option value="any">Any price</option>
            {priceBands.map((band) => (
              <option key={band.id} value={band.id}>
                {bandLabel(band)}
              </option>
            ))}
          </Select>
        </label>
        <FilterToggle label="Private pool" checked={filters.pool} onChange={(pool) => set({ pool })} />
        <FilterToggle label="Ocean view" checked={filters.ocean} onChange={(ocean) => set({ ocean })} />
        <label className="col-span-2 block md:ml-auto md:w-48">
          <span className="mb-1.5 block text-sm text-taupe-text">Sort by</span>
          <Select value={filters.sort} onChange={(event) => set({ sort: event.target.value as RoomSort })}>
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </label>
      </div>

      <div className="mt-6 flex min-h-11 items-center justify-between gap-6">
        <p role="status" className="text-taupe-text">
          {active === 0
            ? `${plural(results.length, "room category", "room categories")}, priced per night`
            : `${results.length} of ${rooms.length} match your filters`}
        </p>
        {active > 0 && (
          <button type="button" onClick={reset} className="link-line py-1.5 font-medium">
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-6">
          <AnimatePresence initial={false} mode="popLayout">
            {results.map((room, index) => (
              <motion.li
                key={room.slug}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mb-14 border-b border-line pb-14 last:mb-0 last:border-b-0 last:pb-0 md:mb-16 md:pb-16"
              >
                <RoomListItem room={room} priority={index === 0} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="mt-6 border-t border-line py-20 text-center">
          <h2 className="display-card">No room fits all of that</h2>
          <p className="mx-auto mt-3 max-w-[46ch]">
            Try a wider price range or fewer filters. Larger parties can also take two rooms side by side.
          </p>
          <Button onClick={reset} className="mt-7">
            Show every room
          </Button>
        </div>
      )}
    </div>
  );
}

function FilterToggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <label className="flex min-h-13 cursor-pointer md:max-lg:order-last items-center gap-3 font-medium">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-5 shrink-0 accent-forest"
      />
      {label}
    </label>
  );
}

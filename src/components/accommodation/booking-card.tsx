"use client";

import { useState } from "react";
import type { Room, StaySearch as StaySearchValue } from "@/types";
import { PriceLines } from "@/components/booking/price-lines";
import { StaySearch } from "@/components/booking/stay-search";
import { useToday } from "@/hooks/use-today";
import { checkRoom, isValidSearch } from "@/lib/booking";
import { useBooking } from "@/lib/booking-store";
import { calculatePrice } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";

/** Dates, guests and the running total for one room. Starts from the dates already searched, if there are any. */
export function BookingCard({ room }: { room: Room }) {
  const booking = useBooking();
  return <BookingForm key={booking ? "ready" : "static"} room={room} saved={booking?.search ?? null} />;
}

function BookingForm({ room, saved }: { room: Room; saved: StaySearchValue | null }) {
  const today = useToday();
  const [draft, setDraft] = useState<Partial<StaySearchValue>>(() =>
    saved && today && isValidSearch(saved, today) ? saved : { adults: 2, children: 0, rooms: 1 },
  );
  const search = today && isValidSearch(draft, today) ? draft : null;
  const availability = search && checkRoom(room, search);
  const isOpen = availability?.status === "available";

  return (
    <section id="book" aria-labelledby="book-title" className="scroll-mt-28 border border-line bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="book-title" className="display-small">
          Your dates
        </h2>
        <p className="text-sm text-taupe-text">
          <span className="text-lg font-medium text-charcoal">{formatPrice(room.price)}</span> per night
        </p>
      </div>

      <StaySearch
        layout="stack"
        className="mt-5"
        initial={draft}
        onChange={setDraft}
        submitLabel={!search || isOpen ? "Book this room" : "See other rooms"}
        extraParams={!search || isOpen ? { room: room.slug } : undefined}
      />

      <div aria-live="polite">
        {search && !isOpen && availability && (
          <p className="mt-5 border-t border-line pt-5 font-medium text-alert">{availability.reason}</p>
        )}
        {search && isOpen && (
          <PriceLines
            price={calculatePrice({ room, checkIn: search.checkIn, checkOut: search.checkOut, rooms: search.rooms })}
            className="mt-5 border-t border-line pt-5"
          />
        )}
      </div>

      <p className="mt-5 text-sm text-taupe-text">
        Dates and availability are illustrative. This site does not take real bookings or payments.
      </p>
    </section>
  );
}

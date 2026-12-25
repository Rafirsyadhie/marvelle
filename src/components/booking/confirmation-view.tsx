"use client";

import { useEffect } from "react";
import { Emblem, Logo } from "@/components/brand/logo";
import { BookingSkeleton } from "@/components/booking/booking-skeleton";
import { PriceLines } from "@/components/booking/price-lines";
import { Button, ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { getRoom } from "@/data/accommodations";
import { getOffer } from "@/data/offers";
import { formatDay, nightsBetween } from "@/lib/dates";
import { updateBooking, useBooking } from "@/lib/booking-store";
import { calculatePrice } from "@/lib/pricing";
import { formatAmount, plural } from "@/lib/utils";

export function ConfirmationView() {
  const booking = useBooking();
  const isComplete = Boolean(booking?.confirmation);

  // The finished answers live in the confirmation, so the next reservation starts with an empty form.
  useEffect(() => {
    if (isComplete) updateBooking({ search: null, roomSlug: null, offerSlug: null, guest: null });
  }, [isComplete]);

  if (!booking) {
    return (
      <div className="shell pt-40 pb-24">
        <BookingSkeleton />
      </div>
    );
  }

  const confirmation = booking.confirmation;
  const room = confirmation ? getRoom(confirmation.roomSlug) : undefined;

  if (!confirmation || !room) {
    return (
      <div className="shell grid min-h-[70svh] place-content-center justify-items-center pt-32 pb-24 text-center">
        <Emblem className="w-24 text-taupe" />
        <h1 className="display-page mt-8">There is no reservation to show</h1>
        <p className="lede mt-5 max-w-[44ch]">
          Reservations in this demonstration live in one browser tab. This one has been cleared, or was never finished.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/booking">Start a reservation</ButtonLink>
          <ButtonLink href="/" variant="outline">
            Return home
          </ButtonLink>
        </div>
      </div>
    );
  }

  const { search, guest, reference } = confirmation;
  const offer = getOffer(confirmation.offerSlug) ?? null;
  const price = calculatePrice({ room, ...search, offer });
  const facts = [
    { label: "Guest", value: `${guest.firstName} ${guest.lastName}` },
    { label: "Accommodation", value: `${room.name}, ${plural(search.rooms, "room")}` },
    { label: "Check-in", value: formatDay(search.checkIn) },
    { label: "Check-out", value: formatDay(search.checkOut) },
    { label: "Length of stay", value: plural(nightsBetween(search.checkIn, search.checkOut), "night") },
    {
      label: "Guests",
      value: `${plural(search.adults, "adult")}${search.children ? `, ${plural(search.children, "child", "children")}` : ""}`,
    },
    { label: "Total", value: formatAmount(price.total) },
  ];

  return (
    <div className="shell pt-32 pb-24 md:pt-44 md:pb-32 print:p-0">
      <div className="mb-8 hidden print:block">
        <Logo className="h-7 w-auto" />
      </div>
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12 print:block">
        <div className="lg:col-span-7">
          <Emblem unfold className="w-28 text-forest print:hidden" />
          <h1 className="display-page mt-8 break-words">
            <span className="block">Thank you, {guest.firstName}.</span> Your demo stay is set.
          </h1>
          <p className="lede mt-6 max-w-[52ch] border-y border-forest py-5 font-medium">
            This is a demonstration reservation. No actual booking or payment has been processed.
          </p>
          <div className="mt-8">
            <p className="text-taupe-text">Demo reference</p>
            <p className="mt-1 text-2xl font-medium tracking-wide tabular-nums">{reference}</p>
          </div>

          <dl className="mt-8 border-t border-line">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[8.5rem_1fr] gap-x-4 border-b border-line py-3.5 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="text-taupe-text">{fact.label}</dt>
                <dd className="min-w-0 font-medium break-words">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3 print:hidden">
            <ButtonLink href="/">Return home</ButtonLink>
            <Button variant="outline" onClick={() => window.print()}>
              Print this page
            </Button>
            <ButtonLink href="/booking" variant="outline">
              Start another reservation
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 print:mt-10">
          <div className="border border-line bg-white print:border-0">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand print:hidden">
              <Photo photo={room.images[0]!} sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
            <div className="p-6 print:p-0">
              <h2 className="display-small">Price of the stay</h2>
              <PriceLines price={price} offer={offer} className="mt-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

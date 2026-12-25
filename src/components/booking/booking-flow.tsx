"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getRoom } from "@/data/accommodations";
import { getOffer } from "@/data/offers";
import { BookingAside } from "@/components/booking/booking-aside";
import { BookingSkeleton } from "@/components/booking/booking-skeleton";
import { DatesStep } from "@/components/booking/dates-step";
import { DetailsStep } from "@/components/booking/details-step";
import { ReviewStep } from "@/components/booking/review-step";
import { RoomStep } from "@/components/booking/room-step";
import { StepNav } from "@/components/booking/step-nav";
import { useToday } from "@/hooks/use-today";
import { createReference, isValidSearch, searchFromQuery } from "@/lib/booking";
import { bookingSteps, furthestStep, resolveStep, stepIndex, type BookingStep } from "@/lib/booking-steps";
import { updateBooking, useBooking } from "@/lib/booking-store";

/**
 * The reservation demo. The answers live in the booking store, the current
 * step lives in the address (?step=room), so the back button works.
 */
export function BookingFlow() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const today = useToday();
  const booking = useBooking();
  const top = useRef<HTMLDivElement>(null);
  const imported = useRef("");
  const [finishing, setFinishing] = useState(false);

  // Links from the rest of the site carry dates, a room or an offer. Take them over once, then tidy the address.
  useEffect(() => {
    if (!today || !booking) return;
    const search = searchFromQuery(params);
    const roomSlug = params.get("room");
    const offerSlug = params.get("offer");
    if (!search && !roomSlug && !offerSlug) return;
    if (imported.current === params.toString()) return;
    imported.current = params.toString();

    const isValid = isValidSearch(search, today);
    const change = {
      search: isValid ? search : booking.search,
      roomSlug: getRoom(roomSlug ?? "")?.slug ?? null,
      offerSlug: getOffer(offerSlug)?.slug ?? null,
    };
    updateBooking(change);
    const furthest = furthestStep({ ...booking, ...change }, today);
    const next: BookingStep = !isValid ? "dates" : stepIndex(furthest) > stepIndex("details") ? "details" : furthest;
    const expired = search && !isValid ? "&expired=1" : "";
    window.history.replaceState(null, "", `${pathname}?step=${next}${expired}`);
  }, [booking, params, pathname, today]);

  if (!today || !booking) return <BookingSkeleton />;

  const step = resolveStep(params.get("step"), booking, today);
  const furthest = furthestStep(booking, today);

  const goTo = (next: BookingStep) => {
    window.history.pushState(null, "", `${pathname}?step=${next}`);
    top.current?.scrollIntoView({ block: "start" });
    top.current?.focus({ preventScroll: true });
  };

  const { search, roomSlug, offerSlug, guest } = booking;
  const room = roomSlug ? getRoom(roomSlug) : undefined;
  const offer = getOffer(offerSlug) ?? null;

  const finish = async () => {
    if (!search || !room || !guest || finishing) return;
    setFinishing(true);
    // Long enough to read as an action. No request is made.
    await new Promise((resolve) => setTimeout(resolve, 700));
    updateBooking({
      confirmation: {
        reference: createReference(),
        search,
        roomSlug: room.slug,
        offerSlug: offer?.slug ?? null,
        guest,
      },
    });
    router.push("/booking/confirmation");
  };

  return (
    <div ref={top} tabIndex={-1} className="scroll-mt-24 outline-none">
      <StepNav current={step} furthest={furthest} onSelect={goTo} />
      <p className="sr-only" role="status">
        Step {stepIndex(step) + 1} of {bookingSteps.length}: {bookingSteps[stepIndex(step)]!.label}
      </p>

      <div className="mt-10 grid gap-x-8 gap-y-14 lg:mt-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:pr-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === "dates" && (
                <DatesStep
                  search={search}
                  room={room}
                  offer={offer}
                  expired={params.get("expired") === "1"}
                  onSubmit={(next) => {
                    updateBooking({ search: next });
                    goTo("room");
                  }}
                />
              )}
              {step === "room" && search && (
                <RoomStep
                  search={search}
                  selected={room?.slug ?? null}
                  offer={offer}
                  onChangeSearch={(next) => updateBooking({ search: next })}
                  onChangeOffer={(slug) => updateBooking({ offerSlug: slug })}
                  onEditDates={() => goTo("dates")}
                  onSelect={(slug) => {
                    updateBooking({ roomSlug: slug });
                    goTo("details");
                  }}
                />
              )}
              {step === "details" && (
                <DetailsStep
                  guest={guest}
                  onDraft={(values) => updateBooking({ guest: values })}
                  onSubmit={(values) => {
                    updateBooking({ guest: values });
                    goTo("review");
                  }}
                  onBack={() => goTo("room")}
                />
              )}
              {step === "review" && search && room && guest && (
                <ReviewStep
                  search={search}
                  room={room}
                  offer={offer}
                  guest={guest}
                  busy={finishing}
                  onEdit={goTo}
                  onConfirm={finish}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <BookingAside
          search={search && isValidSearch(search, today) ? search : null}
          room={room}
          offer={offer}
          onRemoveOffer={() => updateBooking({ offerSlug: null })}
          compact={step === "review"}
          className="lg:col-span-4"
        />
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import type { GuestDetails, Offer, Room, StaySearch } from "@/types";
import { PriceLines } from "@/components/booking/price-lines";
import { StepHeading } from "@/components/booking/step-heading";
import { Button } from "@/components/ui/button";
import type { BookingStep } from "@/lib/booking-steps";
import { formatDay, nightsBetween } from "@/lib/dates";
import { calculatePrice, checkOffer } from "@/lib/pricing";
import { formatAmount, plural } from "@/lib/utils";

type ReviewStepProps = {
  search: StaySearch;
  room: Room;
  offer: Offer | null;
  guest: GuestDetails;
  busy: boolean;
  onEdit: (step: BookingStep) => void;
  onConfirm: () => void;
};

export function ReviewStep({ search, room, offer, guest, busy, onEdit, onConfirm }: ReviewStepProps) {
  const price = calculatePrice({ room, ...search, offer });
  const offerApplies = offer !== null && checkOffer(offer, room, search).applies;

  return (
    <section aria-label="Review">
      <StepHeading title="Does everything look right?">
        <p>Last look before the demonstration ends. No payment details are asked for, and no room is held.</p>
      </StepHeading>

      <dl className="border-t border-line">
        <Row label="Room" onEdit={() => onEdit("room")}>
          {room.name}, {plural(search.rooms, "room")}
          {offerApplies && <span className="block text-taupe-text">With {offer.name}</span>}
        </Row>
        <Row label="Dates" onEdit={() => onEdit("dates")}>
          {formatDay(search.checkIn)} to {formatDay(search.checkOut)}
          <span className="block text-taupe-text">
            {plural(nightsBetween(search.checkIn, search.checkOut), "night")}
          </span>
        </Row>
        <Row label="Guests" onEdit={() => onEdit("dates")}>
          {plural(search.adults, "adult")}
          {search.children > 0 && `, ${plural(search.children, "child", "children")}`}
        </Row>
        <Row label="Lead guest" onEdit={() => onEdit("details")}>
          {guest.firstName} {guest.lastName}
          <span className="block break-words text-taupe-text">
            {guest.email}
            <br />
            {guest.phone}
            <br />
            {guest.country}
          </span>
        </Row>
        {guest.requests && (
          <Row label="Requests" onEdit={() => onEdit("details")}>
            <span className="break-words whitespace-pre-line">{guest.requests}</span>
          </Row>
        )}
      </dl>

      <h3 className="display-small mt-10">Price of the stay</h3>
      <PriceLines price={price} offer={offer} className="mt-4" />

      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button variant="outline" onClick={() => onEdit("details")} disabled={busy}>
          Back to details
        </Button>
        <Button onClick={onConfirm} disabled={busy} aria-busy={busy}>
          {busy ? "Completing the demo" : `Complete demo reservation, ${formatAmount(price.total)}`}
        </Button>
      </div>
    </section>
  );
}

function Row({ label, onEdit, children }: { label: string; onEdit: () => void; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr_auto]">
      <dt className="text-taupe-text max-sm:col-span-1">{label}</dt>
      <dd className="min-w-0 font-medium max-sm:order-last max-sm:col-span-2">{children}</dd>
      <dd>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Change ${label.toLowerCase()}`}
          className="link-line font-medium"
        >
          Change
        </button>
      </dd>
    </div>
  );
}

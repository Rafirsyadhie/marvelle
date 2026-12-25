import type { Offer, Room, StaySearch as StaySearchValue } from "@/types";
import { StaySearch } from "@/components/booking/stay-search";
import { StepHeading } from "@/components/booking/step-heading";
import { plural } from "@/lib/utils";

type DatesStepProps = {
  search: StaySearchValue | null;
  room?: Room;
  offer: Offer | null;
  /** The visitor came through a link whose dates have passed. */
  expired: boolean;
  onSubmit: (search: StaySearchValue) => void;
};

export function DatesStep({ search, room, offer, expired, onSubmit }: DatesStepProps) {
  return (
    <section aria-label="Dates and guests">
      <StepHeading title={room ? `When would you like the ${room.name}?` : "When are you coming?"}>
        <p>
          {offer
            ? `${offer.name} starts at ${plural(offer.minNights, "night")}. Valid: ${offer.validity}.`
            : "Choose your dates and who is travelling. You will see every room that fits, with the full price of the stay."}
        </p>
      </StepHeading>
      {expired && (
        <p role="alert" className="mb-6 border-l-0 bg-cream px-5 py-4 font-medium">
          The dates in that link are no longer valid. Please choose new ones.
        </p>
      )}
      <StaySearch initial={search} onSearch={onSubmit} submitLabel="Show rooms" />
    </section>
  );
}

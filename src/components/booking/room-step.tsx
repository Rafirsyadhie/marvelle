import type { Offer, Room, StaySearch } from "@/types";
import { amenityLabels, rooms } from "@/data/accommodations";
import { offers } from "@/data/offers";
import { StepHeading } from "@/components/booking/step-heading";
import { RoomSpecs } from "@/components/accommodation/room-specs";
import { Select } from "@/components/forms/field";
import { Button, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { checkRoom, type RoomAvailability } from "@/lib/booking";
import { formatShortDay, nightsBetween } from "@/lib/dates";
import { calculatePrice, checkOffer } from "@/lib/pricing";
import { cn, formatAmount, formatPrice, plural } from "@/lib/utils";

type RoomStepProps = {
  search: StaySearch;
  selected: string | null;
  offer: Offer | null;
  onChangeSearch: (search: StaySearch) => void;
  onChangeOffer: (slug: string | null) => void;
  onEditDates: () => void;
  onSelect: (slug: string) => void;
};

export function RoomStep({
  search,
  selected,
  offer,
  onChangeSearch,
  onChangeOffer,
  onEditDates,
  onSelect,
}: RoomStepProps) {
  const checked = rooms.map((room) => ({ room, availability: checkRoom(room, search) }));
  // A room the visitor already picked comes first, then what is free, then the rest with a reason.
  const rank = (entry: (typeof checked)[number]) =>
    entry.availability.status !== "available" ? 2 : entry.room.slug === selected ? 0 : 1;
  const sorted = [...checked].sort((a, b) => rank(a) - rank(b));
  const open = checked.filter((entry) => entry.availability.status === "available").length;
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const party = `${plural(search.adults, "adult")}${search.children ? ` and ${plural(search.children, "child", "children")}` : ""}`;

  return (
    <section aria-label="Choose a room">
      <StepHeading title={open > 0 ? "Choose your room" : "Nothing free on these dates"}>
        <p>
          {formatShortDay(search.checkIn)} to {formatShortDay(search.checkOut)}, {plural(nights, "night")}, {party},{" "}
          {plural(search.rooms, "room")}.{" "}
          <button type="button" onClick={onEditDates} className="link-line font-medium">
            Change dates or guests
          </button>
        </p>
        <p className="mt-2 text-sm text-taupe-text">
          Availability is illustrative. It comes from a sample calendar, not from a real hotel.
        </p>
      </StepHeading>

      {open === 0 ? (
        <div className="border-y border-line py-10">
          <p className="measure">
            In the sample calendar, no room can take your party for the whole stay. Moving by a few days, or taking more
            rooms, usually helps.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button onClick={onEditDates}>Choose other dates</Button>
            <TextLink href="/contact">Ask the reservations team</TextLink>
          </div>
        </div>
      ) : (
        <label className="mb-10 block max-w-md">
          <span className="mb-2 block text-sm font-medium">Offer or package</span>
          <Select value={offer?.slug ?? ""} onChange={(event) => onChangeOffer(event.target.value || null)}>
            <option value="">Room and breakfast</option>
            {offers.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}, from {plural(entry.minNights, "night")}
              </option>
            ))}
          </Select>
        </label>
      )}

      <ul className={cn(open === 0 && "mt-10")}>
        {sorted.map(({ room, availability }) => (
          <li key={room.slug} className="border-t border-line py-8 last:border-b">
            <RoomResult
              room={room}
              availability={availability}
              search={search}
              offer={offer}
              isSelected={room.slug === selected}
              onSelect={() => onSelect(room.slug)}
              onTakeRooms={(count) => onChangeSearch({ ...search, rooms: count })}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

type RoomResultProps = {
  room: Room;
  availability: RoomAvailability;
  search: StaySearch;
  offer: Offer | null;
  isSelected: boolean;
  onSelect: () => void;
  onTakeRooms: (count: number) => void;
};

function RoomResult({ room, availability, search, offer, isSelected, onSelect, onTakeRooms }: RoomResultProps) {
  const isOpen = availability.status === "available";
  const price = calculatePrice({ room, ...search, offer });
  const offerCheck = offer ? checkOffer(offer, room, search) : null;
  const roomsNeeded = availability.status === "too-small" ? availability.roomsNeeded : undefined;

  return (
    <article className="grid gap-x-7 gap-y-5 sm:grid-cols-[15rem_1fr]">
      <div
        className={cn(
          "relative aspect-[4/3] self-start overflow-hidden bg-sand sm:aspect-[5/4]",
          !isOpen && "opacity-60",
        )}
      >
        <Photo photo={room.images[0]!} sizes="(min-width: 640px) 240px, 100vw" />
      </div>
      <div className="min-w-0">
        <h3 className="display-card">{room.name}</h3>
        {isSelected && isOpen && <p className="mt-1 text-sm font-medium text-forest">Your choice so far</p>}
        <p className="mt-2 max-w-[56ch]">{room.summary}</p>
        <RoomSpecs room={room} className="mt-3.5" />

        {isOpen ? (
          <>
            <p className="mt-2.5 text-sm text-taupe-text">
              {room.amenities
                .slice(0, 4)
                .map((amenity) => amenityLabels[amenity])
                .join(", ")}
            </p>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <div>
                <p className="text-sm text-taupe-text">{formatPrice(room.price)} per night</p>
                <p className="text-xl font-medium tabular-nums">{formatAmount(price.total)}</p>
                <p className="text-sm text-taupe-text">
                  total for {plural(price.nights, "night")}
                  {search.rooms > 1 && `, ${plural(search.rooms, "room")}`}, tax and service included
                </p>
              </div>
              <Button onClick={onSelect} className="max-sm:w-full" aria-label={`Select room: ${room.name}`}>
                Select room
              </Button>
            </div>
            {offerCheck && (
              <p className="mt-4 text-sm font-medium text-forest">
                {offerCheck.applies
                  ? `${offer!.name} is included in this price.`
                  : `${offerCheck.reason} Standard rate shown.`}
              </p>
            )}
          </>
        ) : (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="font-medium">{availability.reason}</p>
            {roomsNeeded && (
              <Button size="sm" variant="outline" onClick={() => onTakeRooms(roomsNeeded)}>
                Change to {plural(roomsNeeded, "room")}
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

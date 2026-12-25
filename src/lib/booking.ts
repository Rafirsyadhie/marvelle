import type { Room, StaySearch } from "@/types";
import { site } from "@/config/site";
import { availabilityBlocks, type AvailabilityBlock } from "@/data/availability";
import { addDaysIso, eachNight, isIsoDate, nightsBetween } from "@/lib/dates";

/** True when a night falls inside a yearly block, including blocks that run over New Year. */
function isInBlock(night: string, block: AvailabilityBlock): boolean {
  const day = night.slice(5);
  return block.from <= block.to ? day >= block.from && day <= block.to : day >= block.from || day <= block.to;
}

/** Units of a room category free on every night of the stay. */
export function unitsAvailable(room: Pick<Room, "slug" | "units">, checkIn: string, checkOut: string): number {
  const blocks = availabilityBlocks.filter((block) => block.roomSlug === room.slug);
  return eachNight(checkIn, checkOut).reduce((lowest, night) => {
    const taken = blocks.reduce((sum, block) => (isInBlock(night, block) ? sum + block.unitsTaken : sum), 0);
    return Math.min(lowest, Math.max(0, room.units - taken));
  }, room.units);
}

export type RoomAvailability =
  | { status: "available"; unitsLeft: number }
  | { status: "too-small"; reason: string }
  | { status: "sold-out"; reason: string };

/** Decides whether a room category can take a search, and explains it when it cannot. */
export function checkRoom(room: Room, search: StaySearch): RoomAvailability {
  const guests = search.adults + search.children;
  if (guests > room.maxGuests * search.rooms || search.adults > room.maxAdults * search.rooms) {
    const needed = Math.max(Math.ceil(guests / room.maxGuests), Math.ceil(search.adults / room.maxAdults));
    return {
      status: "too-small",
      reason:
        needed <= Math.min(room.units, site.booking.maxRooms)
          ? `Your party needs ${needed} of these. Change the number of rooms to choose it.`
          : `Sleeps ${room.maxGuests} per room, which is too small for your party.`,
    };
  }
  const unitsLeft = unitsAvailable(room, search.checkIn, search.checkOut);
  if (unitsLeft < search.rooms) {
    return {
      status: "sold-out",
      reason: unitsLeft === 0 ? "Full on these dates in the demo calendar." : `Only ${unitsLeft} left on these dates.`,
    };
  }
  return { status: "available", unitsLeft };
}

export type SearchErrors = Partial<Record<"dates" | "guests" | "rooms", string>>;

/** Validates a stay search. An empty object means the search is good. */
export function validateSearch(search: Partial<StaySearch>, today: string): SearchErrors {
  const errors: SearchErrors = {};
  const { checkIn, checkOut, adults = 0, children = 0, rooms = 0 } = search;
  const { maxNights, maxRooms, maxAdults, maxChildren } = site.booking;

  if (!isIsoDate(checkIn)) errors.dates = "Choose a check-in date.";
  else if (checkIn < today) errors.dates = "Check-in cannot be in the past.";
  else if (!isIsoDate(checkOut)) errors.dates = "Choose a check-out date.";
  else if (checkOut <= checkIn) errors.dates = "Check-out must be after check-in.";
  else if (nightsBetween(checkIn, checkOut) > maxNights) errors.dates = `Stays are limited to ${maxNights} nights.`;

  if (!Number.isInteger(adults) || adults < 1) errors.guests = "At least one adult is required.";
  else if (adults > maxAdults) errors.guests = `Up to ${maxAdults} adults per booking.`;
  else if (!Number.isInteger(children) || children < 0 || children > maxChildren)
    errors.guests = `Up to ${maxChildren} children per booking.`;

  if (!Number.isInteger(rooms) || rooms < 1 || rooms > maxRooms) errors.rooms = `Choose between 1 and ${maxRooms} rooms.`;
  else if (!errors.guests && rooms > adults) errors.rooms = "Each room needs at least one adult.";

  return errors;
}

export function isValidSearch(search: Partial<StaySearch> | null, today: string): search is StaySearch {
  return search !== null && Object.keys(validateSearch(search, today)).length === 0;
}

/** A sensible first suggestion: four weeks from now, three nights, two adults. */
export function defaultSearch(today: string): StaySearch {
  const checkIn = addDaysIso(today, 28);
  return { checkIn, checkOut: addDaysIso(checkIn, 3), adults: 2, children: 0, rooms: 1 };
}

export function searchToQuery(search: StaySearch): string {
  return new URLSearchParams({
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    adults: String(search.adults),
    children: String(search.children),
    rooms: String(search.rooms),
  }).toString();
}

export function searchFromQuery(params: Pick<URLSearchParams, "get">): Partial<StaySearch> | null {
  if (!params.get("checkIn") && !params.get("checkOut")) return null;
  const count = (key: string, fallback: number) => {
    const raw = params.get(key);
    return raw === null || raw === "" ? fallback : Number(raw);
  };
  return {
    checkIn: params.get("checkIn") ?? undefined,
    checkOut: params.get("checkOut") ?? undefined,
    adults: count("adults", 2),
    children: count("children", 0),
    rooms: count("rooms", 1),
  };
}

/** No 0/O or 1/I/L, so the reference can be read aloud. */
const REFERENCE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/** Simulated booking reference, for example MRV-7K3Q9D. */
export function createReference(random: () => number = Math.random): string {
  const code = Array.from(
    { length: 6 },
    () => REFERENCE_ALPHABET[Math.floor(random() * REFERENCE_ALPHABET.length)],
  ).join("");
  return `${site.booking.referencePrefix}-${code}`;
}

import type { Offer, Room, StaySearch } from "@/types";
import { site } from "@/config/site";
import { eachNight, isInYearlySpan } from "@/lib/dates";

export type PriceBreakdown = {
  nights: number;
  rooms: number;
  nightlyRate: number;
  /** Rate x nights x rooms. */
  roomTotal: number;
  /** Amount taken off by an offer, as a positive number. */
  discount: number;
  /** Fixed amount an offer adds for what it includes. */
  supplement: number;
  subtotal: number;
  service: number;
  tax: number;
  total: number;
};

const toCents = (amount: number) => Math.round(amount * 100);
const fromCents = (cents: number) => cents / 100;

export type OfferCheck = { applies: true } | { applies: false; reason: string };

type Stay = Pick<StaySearch, "checkIn" | "checkOut">;

/** Whether an offer can be used for a room and a stay, and if not, why. */
export function checkOffer(offer: Offer, room: Pick<Room, "slug">, stay: Stay): OfferCheck {
  const nights = eachNight(stay.checkIn, stay.checkOut);
  if (offer.roomSlugs.length > 0 && !offer.roomSlugs.includes(room.slug)) {
    return { applies: false, reason: `${offer.name} is not available for this room.` };
  }
  if (nights.length < offer.minNights) {
    return { applies: false, reason: `${offer.name} needs at least ${offer.minNights} nights.` };
  }
  const { season, closed } = offer;
  if (nights.some((night) => (season && !isInYearlySpan(night, season)) || (closed && isInYearlySpan(night, closed)))) {
    return { applies: false, reason: `${offer.name} does not cover these dates. It is valid: ${offer.validity}.` };
  }
  return { applies: true };
}

/**
 * Full price of a stay. The sums run in whole cents, so the lines shown to the
 * guest always add up exactly to the total.
 */
export function calculatePrice(input: {
  room: Pick<Room, "slug" | "price">;
  checkIn: string;
  checkOut: string;
  rooms: number;
  offer?: Offer | null;
}): PriceBreakdown {
  const { room, checkIn, checkOut, rooms, offer } = input;
  const nights = eachNight(checkIn, checkOut).length;
  const activeOffer = offer && checkOffer(offer, room, input).applies ? offer : null;

  const roomTotal = toCents(room.price) * nights * rooms;
  const discount = activeOffer ? Math.round(roomTotal * activeOffer.discountRate) : 0;
  const supplement = activeOffer ? toCents(activeOffer.supplement) : 0;
  const subtotal = roomTotal - discount + supplement;
  const service = Math.round(subtotal * site.commerce.serviceRate);
  const tax = Math.round(subtotal * site.commerce.taxRate);

  return {
    nights,
    rooms,
    nightlyRate: room.price,
    roomTotal: fromCents(roomTotal),
    discount: fromCents(discount),
    supplement: fromCents(supplement),
    subtotal: fromCents(subtotal),
    service: fromCents(service),
    tax: fromCents(tax),
    total: fromCents(subtotal + service + tax),
  };
}

/** Lowest possible price of an offer: cheapest eligible room for the minimum stay, before tax. */
export function offerStartingPrice(offer: Offer, rooms: Room[]): number {
  const eligible = rooms.filter((room) => offer.roomSlugs.length === 0 || offer.roomSlugs.includes(room.slug));
  const cheapest = Math.min(...eligible.map((room) => room.price));
  return Math.round(cheapest * offer.minNights * (1 - offer.discountRate) + offer.supplement);
}

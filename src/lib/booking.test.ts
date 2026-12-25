import { describe, expect, it } from "vitest";
import { rooms, getRoom } from "@/data/accommodations";
import { getOffer, offers } from "@/data/offers";
import { availabilityBlocks } from "@/data/availability";
import {
  checkRoom,
  createReference,
  searchFromQuery,
  searchToQuery,
  unitsAvailable,
  validateSearch,
} from "@/lib/booking";
import { eachNight, nightsBetween, todayIso } from "@/lib/dates";
import { calculatePrice, checkOffer, offerStartingPrice } from "@/lib/pricing";
import { guestSchema } from "@/lib/validation";
import type { StaySearch } from "@/types";

const today = "2027-03-10";
const search = (over: Partial<StaySearch> = {}): StaySearch => ({
  checkIn: "2027-05-01",
  checkOut: "2027-05-04",
  adults: 2,
  children: 0,
  rooms: 1,
  ...over,
});
const room = (slug: string) => getRoom(slug)!;

describe("dates", () => {
  it("counts nights across month ends, leap days and clock changes", () => {
    expect(nightsBetween("2027-01-30", "2027-02-02")).toBe(3);
    expect(nightsBetween("2028-02-28", "2028-03-01")).toBe(2);
    expect(nightsBetween("2027-03-27", "2027-03-29")).toBe(2);
  });

  it("leaves the check-out day out of the nights", () => {
    expect(eachNight("2027-05-01", "2027-05-03")).toEqual(["2027-05-01", "2027-05-02"]);
  });

  it("uses the resort's own date", () => {
    expect(todayIso("Asia/Makassar", new Date("2027-03-10T17:30:00Z"))).toBe("2027-03-11");
  });
});

describe("search validation", () => {
  it("accepts a normal stay", () => {
    expect(validateSearch(search(), today)).toEqual({});
  });

  it("rejects past, reversed, same-day and overlong stays", () => {
    expect(validateSearch(search({ checkIn: "2027-03-09" }), today).dates).toMatch(/past/);
    expect(validateSearch(search({ checkOut: "2027-04-30" }), today).dates).toMatch(/after check-in/);
    expect(validateSearch(search({ checkOut: "2027-05-01" }), today).dates).toMatch(/after check-in/);
    expect(validateSearch(search({ checkOut: "2027-07-01" }), today).dates).toMatch(/limited/);
  });

  it("rejects missing and malformed dates", () => {
    expect(validateSearch({ adults: 2, rooms: 1 }, today).dates).toMatch(/check-in/);
    expect(validateSearch(search({ checkIn: "2027-02-31" }), today).dates).toBeDefined();
  });

  it("needs at least one adult, and one adult per room", () => {
    expect(validateSearch(search({ adults: 0 }), today).guests).toMatch(/adult/);
    expect(validateSearch(search({ adults: 1, rooms: 2 }), today).rooms).toMatch(/adult/);
    expect(validateSearch(search({ adults: Number.NaN }), today).guests).toBeDefined();
  });

  it("survives a round trip through the address bar", () => {
    const value = search({ adults: 3, children: 1, rooms: 2 });
    expect(searchFromQuery(new URLSearchParams(searchToQuery(value)))).toEqual(value);
    expect(searchFromQuery(new URLSearchParams(""))).toBeNull();
  });
});

describe("availability", () => {
  it("refers only to rooms that exist", () => {
    for (const block of availabilityBlocks) expect(getRoom(block.roomSlug), block.roomSlug).toBeDefined();
  });

  it("closes a room for a block that touches any night of the stay", () => {
    const residence = room("presidential-residence");
    expect(unitsAvailable(residence, "2027-05-01", "2027-05-04")).toBe(1);
    expect(unitsAvailable(residence, "2027-06-18", "2027-06-21")).toBe(0);
  });

  it("allows check-out on the first day of a block", () => {
    expect(unitsAvailable(room("presidential-residence"), "2027-06-18", "2027-06-20")).toBe(1);
  });

  it("handles blocks that run over New Year", () => {
    const residence = room("presidential-residence");
    expect(unitsAvailable(residence, "2027-12-30", "2028-01-02")).toBe(0);
    expect(unitsAvailable(residence, "2028-01-05", "2028-01-08")).toBe(1);
  });

  it("explains parties that do not fit", () => {
    const result = checkRoom(room("canopy-room"), search({ adults: 4 }));
    expect(result.status).toBe("too-small");
    expect(checkRoom(room("canopy-room"), search({ adults: 4, rooms: 2 })).status).toBe("available");
  });

  it("never suggests more Residences than exist", () => {
    const result = checkRoom(room("presidential-residence"), search({ adults: 10, rooms: 1 }));
    expect(result).toMatchObject({ status: "too-small", reason: expect.stringContaining("too small") });
  });
});

describe("pricing", () => {
  it("multiplies rate, nights and rooms, then adds service and tax", () => {
    const price = calculatePrice({
      room: room("garden-suite"),
      checkIn: "2027-05-01",
      checkOut: "2027-05-04",
      rooms: 2,
    });
    expect(price).toMatchObject({
      nights: 3,
      roomTotal: 2520,
      subtotal: 2520,
      service: 252,
      tax: 277.2,
      total: 3049.2,
    });
  });

  it("applies a percentage offer once the minimum stay is met", () => {
    const offer = getOffer("extended-stay")!;
    const base = { room: room("canopy-room"), checkIn: "2027-05-01", rooms: 1, offer };
    expect(calculatePrice({ ...base, checkOut: "2027-05-07" }).discount).toBe(0);
    expect(calculatePrice({ ...base, checkOut: "2027-05-08" })).toMatchObject({
      roomTotal: 2030,
      discount: 406,
      subtotal: 1624,
    });
  });

  it("adds a package supplement once per stay", () => {
    const offer = getOffer("romantic-escape")!;
    const price = calculatePrice({
      room: room("garden-suite"),
      checkIn: "2027-05-01",
      checkOut: "2027-05-05",
      rooms: 1,
      offer,
    });
    expect(price).toMatchObject({ supplement: 380, subtotal: 2060 });
  });

  it("refuses an offer on a room it does not cover", () => {
    expect(
      checkOffer(getOffer("honeymoon-package")!, room("canopy-room"), { checkIn: "2027-05-01", checkOut: "2027-05-06" })
        .applies,
    ).toBe(false);
  });

  it("keeps offers to their season", () => {
    const applies = (slug: string, checkIn: string, checkOut: string) =>
      checkOffer(getOffer(slug)!, room("private-pool-villa"), { checkIn, checkOut }).applies;
    expect(applies("tropical-retreat", "2027-02-01", "2027-02-06")).toBe(true);
    expect(applies("tropical-retreat", "2027-06-01", "2027-06-06")).toBe(false);
    expect(applies("tropical-retreat", "2026-12-17", "2026-12-21")).toBe(false);
    expect(applies("tropical-retreat", "2026-12-16", "2026-12-20")).toBe(true);
    expect(applies("festive-season", "2026-12-28", "2027-01-02")).toBe(true);
    expect(applies("festive-season", "2027-01-03", "2027-01-08")).toBe(false);
  });

  it("always shows lines that add up to the total", () => {
    for (const each of rooms) {
      for (const offer of [null, ...offers]) {
        for (let nights = 1; nights <= 12; nights += 1) {
          const price = calculatePrice({
            room: each,
            checkIn: "2027-05-01",
            checkOut: `2027-05-${String(1 + nights).padStart(2, "0")}`,
            rooms: 3,
            offer,
          });
          const cents = (amount: number) => Math.round(amount * 100);
          expect(cents(price.roomTotal) - cents(price.discount) + cents(price.supplement)).toBe(cents(price.subtotal));
          expect(cents(price.subtotal) + cents(price.service) + cents(price.tax)).toBe(cents(price.total));
        }
      }
    }
  });

  it("derives offer starting prices from the cheapest eligible room", () => {
    expect(offerStartingPrice(getOffer("extended-stay")!, rooms)).toBe(1624);
    expect(offerStartingPrice(getOffer("honeymoon-package")!, rooms)).toBe(4580);
  });
});

describe("reference and guest form", () => {
  it("creates a readable reference", () => {
    for (let index = 0; index < 200; index += 1) expect(createReference()).toMatch(/^MRV-[2-9A-HJ-KM-NP-Z]{6}$/);
  });

  it("validates guest details", () => {
    const valid = {
      firstName: "Ana",
      lastName: "O'Neil",
      email: "ana@example.com",
      phone: "+62 812-3456-789",
      country: "Indonesia",
      requests: "",
    };
    expect(guestSchema.safeParse(valid).success).toBe(true);
    expect(guestSchema.safeParse({ ...valid, email: "ana@" }).success).toBe(false);
    expect(guestSchema.safeParse({ ...valid, phone: "call me" }).success).toBe(false);
    expect(guestSchema.safeParse({ ...valid, firstName: "   " }).success).toBe(false);
  });
});

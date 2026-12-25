import { describe, expect, it } from "vitest";
import { priceBands, rooms, roomTypes } from "@/data/accommodations";
import {
  countFilters,
  defaultFilters,
  filtersFromQuery,
  filtersToQuery,
  findRooms,
  type RoomFilters,
} from "@/lib/rooms";

const find = (filters: Partial<RoomFilters>) =>
  findRooms(rooms, { ...defaultFilters, ...filters }, priceBands).map((room) => room.slug);

describe("findRooms", () => {
  it("returns every room in recommended order by default", () => {
    expect(find({})).toEqual(rooms.map((room) => room.slug));
  });

  it("filters by type, guests, pool and ocean view", () => {
    expect(find({ type: "Villa" })).toEqual(["private-pool-villa", "courtyard-family-villa"]);
    expect(find({ guests: 5 })).toEqual(["presidential-residence", "courtyard-family-villa"]);
    expect(find({ pool: true, ocean: true })).toEqual(["presidential-residence"]);
  });

  it("puts every room in exactly one price band", () => {
    const banded = priceBands.flatMap((band) => find({ price: band.id }));
    expect(banded.sort()).toEqual(rooms.map((room) => room.slug).sort());
  });

  it("sorts by price without changing the source list", () => {
    const before = rooms.map((room) => room.slug);
    const lowest = findRooms(rooms, { ...defaultFilters, sort: "price-asc" }, priceBands).map((room) => room.price);
    expect(lowest).toEqual([...lowest].sort((a, b) => a - b));
    expect(find({ sort: "price-desc" })[0]).toBe("presidential-residence");
    expect(rooms.map((room) => room.slug)).toEqual(before);
  });

  it("can come up empty", () => {
    expect(find({ type: "Room", pool: true })).toEqual([]);
  });
});

describe("filters in the address", () => {
  const read = (query: string) => filtersFromQuery(new URLSearchParams(query), roomTypes, priceBands);

  it("survives a round trip", () => {
    const filters: RoomFilters = {
      type: "Villa",
      guests: 4,
      price: priceBands[1]!.id,
      pool: true,
      ocean: false,
      sort: "price-asc",
    };
    expect(read(filtersToQuery(filters))).toEqual(filters);
    expect(countFilters(filters)).toBe(4);
  });

  it("leaves the address clean for the default list", () => {
    expect(filtersToQuery(defaultFilters)).toBe("");
  });

  it("ignores values it does not know", () => {
    expect(read("type=castle&guests=-3&price=free&pool=yes&sort=random")).toEqual(defaultFilters);
  });
});

import type { Room, RoomType } from "@/types";

export const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
] as const;

export type RoomSort = (typeof sortOptions)[number]["value"];

export type RoomFilters = {
  type: RoomType | "All";
  /** Smallest number of guests the room must sleep. 0 means any. */
  guests: number;
  /** Id of a price band, or "any". */
  price: string;
  pool: boolean;
  ocean: boolean;
  sort: RoomSort;
};

export type PriceBand = { id: string; min: number; max: number };

export const defaultFilters: RoomFilters = {
  type: "All",
  guests: 0,
  price: "any",
  pool: false,
  ocean: false,
  sort: "recommended",
};

/** Filters, then sorts. "Recommended" keeps the order of src/data/accommodations.ts. */
export function findRooms(rooms: Room[], filters: RoomFilters, bands: PriceBand[]): Room[] {
  const band = bands.find((entry) => entry.id === filters.price);
  const matches = rooms.filter(
    (room) =>
      (filters.type === "All" || room.type === filters.type) &&
      room.maxGuests >= filters.guests &&
      (!band || (room.price >= band.min && room.price < band.max)) &&
      (!filters.pool || room.hasPrivatePool) &&
      (!filters.ocean || room.hasOceanView),
  );
  if (filters.sort === "price-asc") return matches.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") return matches.sort((a, b) => b.price - a.price);
  return matches;
}

/** Number of filters in use. Sorting is not a filter. */
export function countFilters(filters: RoomFilters): number {
  return [filters.type !== "All", filters.guests > 0, filters.price !== "any", filters.pool, filters.ocean].filter(
    Boolean,
  ).length;
}

/** Only what differs from the default goes into the address, so a plain list keeps a plain URL. */
export function filtersToQuery(filters: RoomFilters): string {
  const params = new URLSearchParams();
  if (filters.type !== "All") params.set("type", filters.type.toLowerCase());
  if (filters.guests > 0) params.set("guests", String(filters.guests));
  if (filters.price !== "any") params.set("price", filters.price);
  if (filters.pool) params.set("pool", "1");
  if (filters.ocean) params.set("ocean", "1");
  if (filters.sort !== "recommended") params.set("sort", filters.sort);
  return params.toString();
}

/** Reads filters from the address. Unknown values fall back to the default. */
export function filtersFromQuery(
  params: Pick<URLSearchParams, "get">,
  types: RoomType[],
  bands: PriceBand[],
): RoomFilters {
  const guests = Number(params.get("guests"));
  return {
    type: types.find((type) => type.toLowerCase() === params.get("type")) ?? defaultFilters.type,
    guests: Number.isInteger(guests) && guests > 0 && guests <= 20 ? guests : defaultFilters.guests,
    price: bands.find((band) => band.id === params.get("price"))?.id ?? defaultFilters.price,
    pool: params.get("pool") === "1",
    ocean: params.get("ocean") === "1",
    sort: sortOptions.find((option) => option.value === params.get("sort"))?.value ?? defaultFilters.sort,
  };
}

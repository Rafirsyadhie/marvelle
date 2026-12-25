import type { AmenityKey, Room } from "@/types";
import { images } from "@/data/images";

export const amenityLabels: Record<AmenityKey, string> = {
  wifi: "Fast Wi-Fi",
  breakfast: "Breakfast at Lumbung",
  pool: "Private pool",
  oceanView: "Ocean view",
  garden: "Private garden",
  bathtub: "Freestanding bathtub",
  outdoorShower: "Outdoor stone shower",
  terrace: "Furnished terrace",
  butler: "Dedicated butler",
  kitchen: "Full kitchen",
  airConditioning: "Air conditioning and ceiling fan",
  minibar: "Stocked minibar",
  coffee: "Bali coffee and tea set",
  workspace: "Writing desk",
  family: "Cots and children's beds",
  transfer: "Airport transfer both ways",
};

/** Room categories, in recommended order. Add, remove or edit freely. */
export const rooms: Room[] = [
  {
    slug: "garden-suite",
    name: "Garden Suite",
    type: "Suite",
    summary: "Teak walls, a hand-carved relief and a planted courtyard on the other side of the glass.",
    description: [
      "The Garden Suites sit along the old water channel, a two-minute walk from the main pool. Each one is built in reclaimed teak and opens on its own walled courtyard of ginger, banana and tree fern.",
      "A carved stone relief hangs above the bed. The bathroom has a freestanding tub on white pebbles, and the veranda is wide enough for breakfast for two.",
    ],
    maxGuests: 3,
    maxAdults: 2,
    beds: "One king bed, one daybed",
    bathrooms: "One bathroom with tub and rain shower",
    size: 56,
    view: "Courtyard garden",
    price: 420,
    hasPrivatePool: false,
    hasOceanView: false,
    amenities: [
      "breakfast",
      "garden",
      "bathtub",
      "terrace",
      "airConditioning",
      "wifi",
      "minibar",
      "coffee",
      "workspace",
    ],
    highlights: ["Walled courtyard garden", "Veranda with table for two", "Freestanding tub"],
    images: [images.gardenSuiteBedroom, images.gardenSuiteBath, images.gardenSuiteVeranda, images.jungle],
    views: { inside: images.gardenSuiteBedroom, outside: images.gardenSuiteVeranda },
    units: 12,
  },
  {
    slug: "ocean-view-suite",
    name: "Ocean View Suite",
    type: "Suite",
    summary: "Curtained doors that fold back to a timber deck, with nothing between you and the Indian Ocean.",
    description: [
      "Ten suites stand on the edge of the headland, high enough that the horizon fills the doorway from the bed. The lounge opens on a private deck with two woven chairs and a table for the afternoon tray.",
      "Inside, the palette stays quiet: ikat from Sumba, dark timber, pale stone. The tub is set beside a full-height window.",
    ],
    maxGuests: 3,
    maxAdults: 2,
    beds: "One king bed, one daybed",
    bathrooms: "One bathroom with window tub and rain shower",
    size: 68,
    view: "Indian Ocean",
    price: 560,
    hasPrivatePool: false,
    hasOceanView: true,
    amenities: [
      "breakfast",
      "oceanView",
      "terrace",
      "bathtub",
      "airConditioning",
      "wifi",
      "minibar",
      "coffee",
      "workspace",
    ],
    highlights: ["Sea view from the bed", "Private timber deck", "Tub beside the window"],
    images: [images.oceanSuiteDoors, images.oceanSuiteBed, images.oceanSuiteDeck, images.oceanSuiteBath],
    views: { inside: images.oceanSuiteBed, outside: images.oceanSuiteDeck },
    units: 10,
  },
  {
    slug: "private-pool-villa",
    name: "Private Pool Villa",
    type: "Villa",
    summary: "A walled garden, a stone pool and a four-poster bed that catches the evening breeze.",
    description: [
      "Behind a carved door in the garden wall: a stone pool, a shaded daybed and a villa in two pavilions. The lounge has no fourth wall, only a sliding screen and the sound of the water.",
      "The bedroom is upstairs under a shingle roof, with muslin around the bed and a balcony over the palms. Breakfast can be served by the pool at any hour before noon.",
    ],
    maxGuests: 4,
    maxAdults: 3,
    beds: "One king four-poster, two single daybeds",
    bathrooms: "One bathroom, one outdoor stone shower",
    size: 140,
    view: "Private pool and garden",
    price: 880,
    hasPrivatePool: true,
    hasOceanView: false,
    amenities: [
      "pool",
      "garden",
      "breakfast",
      "outdoorShower",
      "terrace",
      "airConditioning",
      "wifi",
      "minibar",
      "coffee",
      "family",
    ],
    highlights: ["Ten-metre stone pool", "Open-sided lounge", "Breakfast by the water"],
    images: [images.poolVillaGarden, images.poolVillaLounge, images.poolVillaBed, images.poolVillaAbove],
    views: { inside: images.poolVillaLounge, outside: images.poolVillaGarden },
    units: 8,
  },
  {
    slug: "presidential-residence",
    name: "Presidential Residence",
    type: "Residence",
    summary: "The house at the end of the headland: three bedrooms, a private pool above the sea and a butler.",
    description: [
      "There is one Residence, and it has the headland to itself. A double-height living room leads to a terrace where the pool runs parallel to the coast, with daybeds set along the drop.",
      "The primary suite takes the whole upper floor. A butler looks after the house from arrival to departure, and the kitchen team can cook in on any evening.",
    ],
    maxGuests: 6,
    maxAdults: 6,
    beds: "Two king beds, one twin room",
    bathrooms: "Three bathrooms, one with a stone tub",
    size: 420,
    view: "Indian Ocean on three sides",
    price: 2900,
    hasPrivatePool: true,
    hasOceanView: true,
    amenities: [
      "butler",
      "pool",
      "oceanView",
      "kitchen",
      "transfer",
      "breakfast",
      "bathtub",
      "terrace",
      "airConditioning",
      "wifi",
      "minibar",
      "workspace",
      "family",
    ],
    highlights: ["Twenty-metre pool above the sea", "Butler for the whole stay", "Private kitchen and dining room"],
    images: [images.residencePool, images.residenceSuite, images.residenceLiving, images.residenceBath],
    views: { inside: images.residenceSuite, outside: images.residencePool },
    units: 1,
  },
  {
    slug: "canopy-room",
    name: "Canopy Room",
    type: "Room",
    summary: "Dark timber, folding doors and morning light at treetop height.",
    description: [
      "The Canopy Rooms are on the upper floor of the brick guest wing, level with the crowns of the palms. Folding doors open the whole corner of the room to the trees.",
      "They are our smallest rooms and the closest to the restaurant and the main pool. Two adjoining rooms can be joined for families.",
    ],
    maxGuests: 2,
    maxAdults: 2,
    beds: "One king bed or two singles",
    bathrooms: "One bathroom with rain shower",
    size: 38,
    view: "Palm canopy",
    price: 290,
    hasPrivatePool: false,
    hasOceanView: false,
    amenities: ["breakfast", "airConditioning", "wifi", "minibar", "coffee", "workspace"],
    highlights: ["Corner of folding doors", "Closest to the main pool", "Adjoining pairs for families"],
    images: [images.canopyRoomLight, images.canopyRoomDark, images.linenDetail, images.umbrellaTerrace],
    views: { inside: images.canopyRoomDark, outside: images.canopyRoomLight },
    units: 10,
  },
  {
    slug: "courtyard-family-villa",
    name: "Courtyard Family Villa",
    type: "Villa",
    summary: "Two storeys around a tiled pool, with room for three generations at one table.",
    description: [
      "Four villas at the quiet end of the garden, each planned around a tiled pool that can be seen from every room on the ground floor. Broad concrete steps double as seating when the doors are open.",
      "Two bedrooms upstairs, a children's room below and an oak table for six. Cots, pool fencing and early dinners can be arranged before you arrive.",
    ],
    maxGuests: 6,
    maxAdults: 4,
    beds: "Two king beds, one twin children's room",
    bathrooms: "Three bathrooms, one outdoor stone shower",
    size: 210,
    view: "Private pool and courtyard",
    price: 1150,
    hasPrivatePool: true,
    hasOceanView: false,
    amenities: [
      "pool",
      "kitchen",
      "family",
      "breakfast",
      "outdoorShower",
      "terrace",
      "garden",
      "airConditioning",
      "wifi",
      "minibar",
      "coffee",
    ],
    highlights: ["Pool visible from every living space", "Dining table for six", "Children's room with twin beds"],
    images: [images.courtyardVilla, images.courtyardVillaBed, images.courtyardVillaLiving, images.courtyardVillaDining],
    views: { inside: images.courtyardVillaLiving, outside: images.courtyardVilla },
    units: 4,
  },
];

export const roomTypes = [...new Set(rooms.map((room) => room.type))];

/** Price ranges offered as a filter, per night. `max` is not included in the range. */
export const priceBands = [
  { id: "under-500", min: 0, max: 500 },
  { id: "500-1000", min: 500, max: 1000 },
  { id: "over-1000", min: 1000, max: Infinity },
];

/** Practical notes shown on every room page. The terms are examples. */
export const stayNotes = [
  {
    id: "arrival",
    title: "Arrival and departure",
    text: "Rooms are ready from 15:00 and yours until 12:00 on the last day. If you land early, leave your bags with us and start with the pool.",
  },
  {
    id: "children",
    title: "Children",
    text: "Children of every age are welcome and count towards the number of guests. Cots are free. Early dinners and pool fencing can be arranged before you arrive.",
  },
  {
    id: "changes",
    title: "Changes and cancellation",
    text: "In this demonstration, a stay can be changed or cancelled without charge up to seven days before arrival. Replace this text with your own terms.",
  },
  {
    id: "rates",
    title: "What the rate covers",
    text: "The nightly rate is for the room, not per person, and includes breakfast at Lumbung. Service and government tax are added at the end and shown before you confirm.",
  },
];

export function getRoom(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}

/** Rooms closest in price, nearest first. */
export function getSimilarRooms(slug: string, count = 3): Room[] {
  const current = getRoom(slug);
  if (!current) return rooms.slice(0, count);
  return rooms
    .filter((room) => room.slug !== slug)
    .sort((a, b) => Math.abs(a.price - current.price) - Math.abs(b.price - current.price))
    .slice(0, count);
}

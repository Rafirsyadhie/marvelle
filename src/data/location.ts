import { images } from "@/data/images";

/** Texts around the map on the homepage and the contact page. */
export const locationCopy = {
  title: "The far south, where the road ends at the sea",
  text: "The Bukit is the dry limestone foot of Bali: cliffs, small coves and the island's clearest evenings.",
  arrivalText: "The Bukit hangs from the south of the island like a drop.",
  /** Shown instead of the drawn map when `site.location.mapPin` is null. */
  image: images.palmCoast,
};

/** Nearby places. Map coordinates are in the 800 by 509 space of the drawn map. */
export const nearby = [
  { name: "Uluwatu cliff temple", detail: "15 minutes by car", x: 402, y: 494 },
  { name: "Jimbaran fish market", detail: "25 minutes by car", x: 450, y: 469 },
  { name: "Bali airport (DPS)", detail: "40 minutes by car", x: 454, y: 442 },
  { name: "Tanah Lot sea temple", detail: "75 minutes by car", x: 404, y: 361 },
  { name: "Ubud and the rice terraces", detail: "90 minutes by car", x: 515, y: 288 },
  { name: "Lake Bratan highlands", detail: "Two and a half hours by car", x: 454, y: 141 },
];

/** "Getting here" on the contact page. */
export const arrival = [
  {
    id: "transfer",
    title: "From the airport",
    text: "A driver waits past customs with your name on a board. The drive takes about forty minutes, longer between five and seven in the evening. Send us your flight number and we will arrange the car.",
  },
  {
    id: "early",
    title: "Early arrivals and late flights",
    text: "Rooms are ready from 15:00. Before then you can swim, eat and shower at the pool house, and we will look after your bags. The same goes for the hours after check-out.",
  },
  {
    id: "driving",
    title: "Driving yourself",
    text: "There is covered parking by the gate, free for guests. The last two kilometres are narrow and have no street lights, so we suggest arriving before dark the first time.",
  },
  {
    id: "access",
    title: "Step-free access",
    text: "The restaurant, the main pool and the Garden Suites can be reached without steps. The paths to the spring and the beach are steep. Tell us what you need and we will plan the route with you.",
  },
];

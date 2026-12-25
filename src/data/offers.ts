import type { Offer } from "@/types";
import { images } from "@/data/images";

/**
 * Packages and rates. `minNights`, `discountRate`, `supplement` and `roomSlugs`
 * feed the booking demo, so a change here changes the calculated total.
 */
export const offers: Offer[] = [
  {
    slug: "romantic-escape",
    name: "Romantic Escape",
    category: "Couples",
    summary: "Three nights, one table on the sand and an afternoon at the spa for two.",
    description: "For anniversaries, reunions and no reason at all. We plan the evenings and leave the days empty.",
    inclusions: [
      "Breakfast each morning, wherever you want it",
      "Sunset Table dinner for two on the beach",
      "60-minute Balinese massage for two",
      "Late check-out at 16:00, when the room is free",
    ],
    validity: "All year, except 20 December to 5 January",
    closed: { from: "12-20", to: "01-05" },
    terms: [
      "Minimum stay of three nights.",
      "For two adults sharing one room, suite or villa.",
      "The beach dinner moves indoors if the weather turns.",
    ],
    minNights: 3,
    discountRate: 0,
    supplement: 380,
    roomSlugs: [],
    image: images.beachSunset,
    featured: true,
  },
  {
    slug: "honeymoon-package",
    name: "Honeymoon Package",
    category: "Couples",
    summary: "Five nights in a pool villa, with a water cabana evening and nothing to organise.",
    description:
      "You have organised enough this year. Arrive, hand over your passports and let someone else hold the list.",
    inclusions: [
      "Private airport transfer both ways",
      "An Evening in the Water Cabana",
      "Garden Flower Bath for two",
      "Floating breakfast in your pool",
      "A framed print from your stay",
    ],
    validity: "All year, within twelve months of the wedding",
    terms: [
      "Minimum stay of five nights.",
      "Private Pool Villa and Presidential Residence only.",
      "A copy of the marriage certificate is requested at check-in.",
    ],
    minNights: 5,
    discountRate: 0.1,
    supplement: 620,
    roomSlugs: ["private-pool-villa", "presidential-residence"],
    image: images.hands,
    featured: false,
  },
  {
    slug: "extended-stay",
    name: "Extended Stay Experience",
    category: "Longer stays",
    summary: "Seven nights or more at twenty per cent less, with laundry and a standing desk if you need one.",
    description:
      "Long enough to have a regular table and know the gardeners by name. The rate drops from the first night, not the eighth.",
    inclusions: [
      "20% off the nightly rate",
      "Laundry twice a week",
      "One guided excursion per week",
      "Desk, monitor and quiet room on request",
    ],
    validity: "All year, except 20 December to 5 January",
    closed: { from: "12-20", to: "01-05" },
    terms: [
      "Minimum stay of seven nights.",
      "The discount applies to the room rate only.",
      "Cannot be combined with other offers.",
    ],
    minNights: 7,
    discountRate: 0.2,
    supplement: 0,
    roomSlugs: [],
    image: images.gardenSuiteVeranda,
    featured: true,
  },
  {
    slug: "wellness-retreat",
    name: "Wellness Retreat",
    category: "Wellness",
    summary: "Four nights with daily practice, three treatments and a menu written around you.",
    description:
      "A quiet programme rather than a strict one. You meet the spa team on the first afternoon and plan the days together.",
    inclusions: [
      "Sunrise Practice each morning",
      "Three 90-minute treatments",
      "House Blend session with the apothecary",
      "Plant-led menu at Lumbung",
    ],
    validity: "All year",
    terms: [
      "Minimum stay of four nights.",
      "Treatments are for one guest. A second guest can be added at the resort.",
      "Please tell us about injuries or allergies before you arrive.",
    ],
    minNights: 4,
    discountRate: 0,
    supplement: 460,
    roomSlugs: [],
    image: images.yogaDawn,
    featured: false,
  },
  {
    slug: "tropical-retreat",
    name: "Tropical Retreat",
    category: "Seasonal",
    summary: "The green season: warm rain in the afternoon, empty paths and fifteen per cent off.",
    description:
      "From November to March the garden doubles in size and the island slows down. Mornings are clear, storms pass by four and the spa smells of wet leaves.",
    inclusions: [
      "15% off the nightly rate",
      "Breakfast each morning",
      "The Palm River excursion for two",
      "Umbrellas, rain capes and hot ginger tea",
    ],
    validity: "1 November to 31 March, except 20 December to 5 January",
    season: { from: "11-01", to: "03-31" },
    closed: { from: "12-20", to: "01-05" },
    terms: [
      "Minimum stay of four nights.",
      "The river excursion depends on water levels.",
      "Cannot be combined with other offers.",
    ],
    minNights: 4,
    discountRate: 0.15,
    supplement: 0,
    roomSlugs: [],
    image: images.thatchPool,
    featured: true,
  },
  {
    slug: "festive-season",
    name: "Festive Season",
    category: "Seasonal",
    summary: "Five nights over New Year, with a long-table dinner under the palms.",
    description:
      "Two evenings are planned and the rest is yours: a market and grill on the 24th, and the long table on the 31st.",
    inclusions: [
      "Long-table dinner on 31 December",
      "Garden market and grill on 24 December",
      "Breakfast until noon on New Year's Day",
      "Children's programme every afternoon",
    ],
    validity: "20 December to 5 January",
    season: { from: "12-20", to: "01-05" },
    terms: [
      "Minimum stay of five nights.",
      "Dinner places are for registered guests of the room.",
      "Children under six dine free.",
    ],
    minNights: 5,
    discountRate: 0,
    supplement: 540,
    roomSlugs: [],
    image: images.longTable,
    featured: false,
  },
];

export function getOffer(slug: string | null | undefined): Offer | undefined {
  return offers.find((offer) => offer.slug === slug);
}

import type { MenuCategory, Photo } from "@/types";
import { images } from "@/data/images";

export const restaurant = {
  name: "Lumbung",
  meaning: "Lumbung is the Balinese word for a rice barn, the building where a village keeps what it has grown.",
  summary:
    "Our restaurant is a rice barn from the 1930s, moved beam by beam from Tabanan and rebuilt under a glass roof. The kitchen cooks over coconut husk and buys most of what it needs within forty kilometres.",
  concept: [
    "The menu changes with the boats and the harvest. Fish comes from Jimbaran before six in the morning. Vegetables come from three farms in the highlands, and the spice pastes are pounded by hand each afternoon.",
    "The cooking is Balinese at heart and light on ceremony. Dishes come to the middle of the table, and rice comes first.",
  ],
  atmosphere:
    "By day the barn is green and bright, with plants hanging from the beams. After dark the shell lamps come on, the kitchen fire shows through the screen and the room settles to a low murmur.",
  hours: [
    { label: "Breakfast", value: "7:00 to 11:00" },
    { label: "Lunch", value: "12:00 to 15:00" },
    { label: "Dinner", value: "18:00 to 22:30" },
    { label: "Bar", value: "11:00 to midnight" },
  ],
  dressCode: "Come as you are for breakfast and lunch. Shoes and covered shoulders after six.",
  /** Choices in the table request form. */
  request: {
    places: ["In the barn", "On the terrace", "At the kitchen counter"],
    times: ["7:30", "9:00", "12:30", "13:30", "18:30", "19:30", "20:30", "21:30"],
  },
  images: {
    hero: images.eveningRoom,
    room: images.conservatory,
    kitchen: images.plating,
    terrace: images.diningTerrace,
    night: images.glassesNight,
  },
  /** Demonstration profile. Replace with your own chef. */
  chef: {
    name: "Ketut Arsana",
    role: "Executive chef",
    bio: [
      "Ketut learned to cook at temple feasts in Tabanan, where a meal for four hundred starts at two in the morning. He spent eleven years in kitchens abroad before coming home to open Lumbung.",
      "He still makes the first spice paste of the day himself. The rule in his kitchen is short: if it needs explaining at the table, take it off the plate.",
    ],
    quote: "Smoke, sour, salt, heat. When those four are right, you can stop.",
    image: images.knifeWork,
  },
};

export const signatureDishes: { name: string; description: string; image: Photo }[] = [
  {
    name: "Reef snapper, crisp skin",
    description: "Cooked skin-side down over husk embers, with herbed rice and a carrot and turmeric sauce.",
    image: images.crispFish,
  },
  {
    name: "Tiger prawns in base genep",
    description: "The full Balinese spice paste, fifteen ingredients, loosened with coconut milk and served over rice.",
    image: images.prawnCurry,
  },
  {
    name: "Cured trevally, sweet potato",
    description: "Lime, shallot, torch ginger and sweet corn. The first plate most tables ask for twice.",
    image: images.ceviche,
  },
];

export const menu: MenuCategory[] = [
  {
    id: "to-begin",
    name: "To begin",
    note: "Small plates for the middle of the table.",
    items: [
      {
        name: "Cured trevally, sweet potato",
        description: "Lime, shallot, torch ginger, sweet corn",
        price: 16,
        detail: "Line-caught trevally cured for twenty minutes in lime and palm vinegar. Served cold.",
        tags: ["Gluten free"],
      },
      {
        name: "Seared scallop, melon and cucumber",
        description: "Sambal matah, lemon basil",
        price: 19,
        detail: "One large scallop per person, seared on one side only, with raw shallot and lemongrass sambal.",
        tags: ["Gluten free", "Spicy"],
      },
      {
        name: "Banana blossom salad",
        description: "Toasted coconut, long beans, lime leaf",
        price: 12,
        detail: "Young banana blossom from the resort garden, dressed at the table with warm coconut milk.",
        tags: ["Vegan", "Gluten free"],
      },
    ],
  },
  {
    id: "sea",
    name: "From the sea",
    note: "Landed that morning at Jimbaran.",
    items: [
      {
        name: "Reef snapper, crisp skin",
        description: "Herbed rice, carrot and turmeric",
        price: 32,
        detail: "Cooked skin-side down over coconut husk embers. Available as a whole fish for two.",
        tags: ["Gluten free"],
      },
      {
        name: "Tiger prawns in base genep",
        description: "Coconut milk, coriander, steamed rice",
        price: 34,
        detail:
          "Base genep is the complete Balinese spice paste: turmeric, galangal, candlenut, chilli and eleven more.",
        tags: ["Contains nuts", "Spicy"],
      },
      {
        name: "Barramundi in banana leaf",
        description: "Lemon basil, tomato, starfruit leaf",
        price: 30,
        detail: "Steamed in the leaf, then finished on the grill so the edges catch.",
        tags: ["Gluten free"],
      },
    ],
  },
  {
    id: "fire",
    name: "From the fire",
    note: "Coconut husk, coffee wood and patience.",
    items: [
      {
        name: "Short rib, sweet soy and star anise",
        description: "Pickled papaya, burnt shallot",
        price: 38,
        detail: "Braised overnight, then lacquered on the grill. Serves one generously or two as part of a spread.",
        tags: [],
      },
      {
        name: "Twelve-hour duck betutu",
        description: "Cassava leaf, peanuts, two sambals",
        price: 36,
        detail: "Rubbed with spice paste, wrapped in betel leaf and buried in rice-husk embers from the night before.",
        tags: ["Contains nuts", "Spicy"],
      },
      {
        name: "Corn-fed chicken satay lilit",
        description: "Lemongrass skewers, grated coconut",
        price: 24,
        detail: "Minced by hand and wrapped around lemongrass, so the stalk seasons the meat as it cooks.",
        tags: ["Gluten free"],
      },
    ],
  },
  {
    id: "garden",
    name: "From the garden",
    note: "Highland vegetables, treated as the main event.",
    items: [
      {
        name: "Charred aubergine, red curry",
        description: "Thai basil, coconut cream",
        price: 22,
        detail: "Aubergine blackened whole in the embers, peeled and finished in a curry of dried chillies.",
        tags: ["Vegan", "Spicy", "Gluten free"],
      },
      {
        name: "Mushrooms on smoke",
        description: "Forest mushrooms, tempeh crumb, herbs",
        price: 24,
        detail: "Five kinds of mushroom from Bedugul, cooked and served on a slice of tree trunk.",
        tags: ["Vegan"],
      },
    ],
  },
  {
    id: "sweet",
    name: "Sweet",
    note: "Palm sugar in most things.",
    items: [
      {
        name: "Warm chocolate cake, salted caramel",
        description: "Jembrana cocoa, vanilla ice cream",
        price: 14,
        detail: "Made with cocoa from west Bali. The caramel is poured at the table.",
        tags: ["Vegetarian"],
      },
      {
        name: "Coconut panna cotta",
        description: "Strawberries, rosemary",
        price: 12,
        detail: "Set with agar, so it is free of gelatine. Strawberries come from the highlands.",
        tags: ["Vegetarian", "Gluten free"],
      },
    ],
  },
  {
    id: "bar",
    name: "From the bar",
    note: "Arak from Karangasem, fruit from the garden.",
    items: [
      {
        name: "Barn Old Fashioned",
        description: "Aged arak, palm sugar, charred orange",
        price: 15,
        detail: "Arak rested for six months in a small oak barrel behind the bar.",
        tags: ["Vegan"],
      },
      {
        name: "Blackberry and torch ginger",
        description: "Gin, lemon, crushed ice",
        price: 15,
        detail: "Also made without alcohol, using a torch ginger cordial.",
        tags: ["Vegan"],
      },
    ],
  },
];

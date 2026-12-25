import type { Treatment, TreatmentCategory } from "@/types";
import { images } from "@/data/images";

export const spa = {
  name: "Tirta House",
  meaning: "Tirta means holy water. The spa is built around a spring that was here long before the resort.",
  summary:
    "Six treatment pavilions stand along the spring at the lowest point of the garden, where the air is coolest. Each has a stone bath, a day bed and one wall of nothing but leaves.",
  hours: "Daily, 9:00 to 21:00",
  lastBooking: "Last treatment begins at 19:30",
  /** Choices in the treatment request form. */
  requestTimes: ["9:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30"],
  images: { hero: images.waterCourt, house: images.spaRest, bath: images.amberBottle },
};

export const treatmentCategories: { name: TreatmentCategory; note: string }[] = [
  { name: "Massage", note: "Long strokes, firm thumbs and oil pressed from garden coconuts." },
  { name: "Facial", note: "Plant-based care, with no machines in the room." },
  { name: "Ritual", note: "Longer sequences that begin and end with the spring." },
];

export const treatments: Treatment[] = [
  {
    id: "balinese-massage",
    name: "Balinese Massage",
    category: "Massage",
    summary: "The classic: palm pressure, rolling and long strokes with warm coconut oil.",
    includes: ["Foot wash with lime and salt", "Choice of three house oils", "Ginger tea afterwards"],
    options: [
      { minutes: 60, price: 75 },
      { minutes: 90, price: 105 },
    ],
    image: images.backMassage,
  },
  {
    id: "warm-stone",
    name: "Warm Stone Massage",
    category: "Massage",
    summary: "River basalt, heated in spring water, placed along the back to loosen what hands alone cannot.",
    includes: ["Heated basalt stones", "Shoulder and neck focus", "Rest time in the pavilion"],
    options: [{ minutes: 90, price: 120 }],
    image: images.hotStone,
  },
  {
    id: "deep-release",
    name: "Deep Release",
    category: "Massage",
    summary: "Slow, firm work for surfers, runners and anyone who has just spent fourteen hours on a plane.",
    includes: ["Short movement assessment", "Warming clove balm", "Stretches to take home"],
    options: [
      { minutes: 60, price: 85 },
      { minutes: 90, price: 118 },
    ],
    image: images.massageClose,
  },
  {
    id: "garden-facial",
    name: "Garden Facial",
    category: "Facial",
    summary: "Aloe, cucumber and pressed hibiscus, with a lifting massage of the face and scalp.",
    includes: ["Double cleanse", "Fresh aloe mask", "Scalp massage"],
    options: [{ minutes: 60, price: 80 }],
    image: images.facialHands,
  },
  {
    id: "after-sun",
    name: "After-Sun Repair",
    category: "Facial",
    summary: "Cooling compresses and turmeric honey for skin that stayed at the beach too long.",
    includes: ["Cold green tea compress", "Turmeric honey mask", "Aloe gel to take away"],
    options: [{ minutes: 45, price: 60 }],
    image: images.headMassage,
  },
  {
    id: "flower-bath-ritual",
    name: "Spring and Flower Ritual",
    category: "Ritual",
    summary: "Massage, rice and spice scrub, then a stone bath covered in frangipani picked that morning.",
    includes: [
      "60-minute Balinese massage",
      "Boreh rice and spice scrub",
      "Outdoor flower bath",
      "Fruit and herbal tonic",
    ],
    options: [{ minutes: 150, price: 185 }],
    image: images.flowerRitual,
  },
  {
    id: "house-blend",
    name: "House Blend Ritual",
    category: "Ritual",
    summary: "Mix your own oil with our apothecary, then have it used in a ninety-minute massage.",
    includes: ["Blending session with the apothecary", "90-minute massage", "Your bottle to take home"],
    options: [{ minutes: 120, price: 160 }],
    image: images.blending,
  },
];

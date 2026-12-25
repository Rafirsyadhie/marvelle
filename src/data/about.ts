import { images } from "@/data/images";

export const story = {
  images: {
    hero: images.poolPalms,
    concept: images.pavilionPool,
    architecture: images.jogloPalms,
    detail: images.linenDetail,
    land: images.terracesAerial,
    coast: images.headland,
  },
  opening:
    "Marvélle began with a barn, a spring and a promise to the family who owned the land: build around what is here.",
  philosophy: [
    "We think luxury is mostly a matter of attention. A chair turned towards the view. Coffee that arrives before you ask. A path that bends so you never see another guest's door.",
    "So we kept the resort small, and spent the money where hands could feel it: teak that was already a hundred years old, stone from the next valley, linen woven in Gianyar.",
  ],
  concept: [
    "The resort is laid out like a Balinese compound. Buildings stand apart, linked by gardens and water, and every path leads eventually to the spring.",
    "There is no lobby music, no key card and no buffet. There is a person who meets you at the gate and will still know your name on the last morning.",
  ],
  architecture: [
    "No building is taller than a coconut palm. That is the island's own rule, and a good one. Roofs are shingle and thatch, pitched steeply to throw the rain. Walls stop short of the ceiling so that air can move.",
    "The central pavilion is a joglo, a Javanese house of carved teak, with its original columns. Around it, new work in brick, terrazzo and timber keeps to the same few materials.",
  ],
  hospitality: [
    "Most of our team come from the three villages behind the headland. They decide how things are done here, which is why breakfast has no closing time worth the name and why nobody will ever ask whether you enjoyed your experience.",
  ],
};

/** The land around the resort. */
export const setting = {
  title: "Limestone, then sea",
  text: [
    "The Bukit is the driest corner of the island. Frangipani and cactus grow on the plateau, monkeys keep the cliffs, and below them are coves that empty when the day boats leave.",
    "The resort sits in a fold of the headland, out of the wind, where the spring keeps everything green.",
  ],
};

export const sustainability = [
  {
    title: "Water",
    text: "Rain is collected from every roof and used in the garden. Grey water passes through planted beds before it returns to the ground.",
  },
  {
    title: "Food",
    text: "The kitchen plans its menu from what the farms and boats can spare. Peelings feed the compost, and the compost feeds the banana blossom.",
  },
  {
    title: "Materials",
    text: "Structural teak was salvaged from dismantled houses in Java. Bathroom amenities are refilled from ceramic bottles made in Pejaten.",
  },
  {
    title: "Village",
    text: "A share of every excursion goes to the village council, which decides how to spend it.",
  },
];

/** Demonstration profiles. Names are invented; the pictures show work, not portraits. */
export const team = [
  {
    name: "Ayu Pradnyani",
    role: "General manager",
    note: "Runs the resort from a table by the kitchen, because that is where everything passes.",
    image: images.lobbyLattice,
  },
  {
    name: "Ketut Arsana",
    role: "Executive chef",
    note: "Buys the fish himself on Mondays, Thursdays and Saturdays.",
    image: images.plating,
  },
  {
    name: "Made Lestari",
    role: "Head of Tirta House",
    note: "Third generation of healers, and the only person allowed to change the oil recipes.",
    image: images.oilHands,
  },
  {
    name: "Wayan Sudarma",
    role: "Head gardener",
    note: "Planted the oldest frangipani on the property in 1988, and says it is still settling in.",
    image: images.jungle,
  },
];

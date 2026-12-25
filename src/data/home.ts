import { images } from "@/data/images";

/** Homepage copy that does not belong to a room, dish, treatment or offer. */
export const home = {
  hero: {
    title: ["An Artful Escape,", "Beyond the Ordinary."],
    text: "A small resort of teak, stone and water on the south coast of Bali.",
    image: images.poolDusk,
    mobileImage: images.poolSwimmer,
  },
  introduction: {
    title: "A sanctuary built around an old barn, a spring and the garden between them",
    text: [
      "Marvélle stands on the Bukit Peninsula, where the limestone drops to the Indian Ocean. No building is taller than the palms. Water runs through the garden in stone channels, and most paths end at a place to sit.",
      "There are six kinds of room, one restaurant and a spa beside the spring. The rest is time.",
    ],
    images: { tall: images.jogloPalms, wide: images.lobbyLattice },
  },
  experiences: {
    title: "Days that follow the tide",
    items: [
      {
        name: "Private beach",
        text: "A cove below the cliffs, reached by boat and set up for you alone.",
        href: "/experiences/private-cove-day",
        cta: "Plan a cove day",
        image: images.bay,
      },
      {
        name: "Sunset dining",
        text: "One table by the water, five courses and the last hour of light.",
        href: "/experiences/sunset-table",
        cta: "See the sunset table",
        image: images.diningTerrace,
      },
      {
        name: "Spa and wellness",
        text: "Warm oil, river stones and a bath filled with flowers.",
        href: "/wellness",
        cta: "Visit the spa",
        image: images.flowerRitual,
      },
      {
        name: "Tropical excursions",
        text: "Rice terraces at dawn and a green river under leaning palms.",
        href: "/experiences/dawn-rice-walk",
        cta: "Walk the terraces",
        image: images.riceTerraces,
      },
    ],
  },
  wellness: {
    title: "The spring came first",
    text: "Six pavilions stand along the water at the lowest, coolest point of the garden. Treatments use oil pressed here and flowers picked the same morning.",
    treatmentIds: ["balinese-massage", "warm-stone", "flower-bath-ritual"],
    image: images.oilHands,
  },
};

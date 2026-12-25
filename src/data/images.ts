import type { Photo } from "@/types";

/**
 * Every photograph on the site, with its alternative text.
 * To replace one, save the new file under public/images and change `src`
 * here (or overwrite the file and keep the name), then rewrite `alt`.
 */
const photo = (path: string, alt: string, position?: string): Photo => ({
  src: `/images/${path}.jpg`,
  alt,
  position,
});

export const images = {
  // Architecture and grounds
  poolDusk: photo(
    "architecture/pool-dusk",
    "Long pool at dusk, lit pavilions and palms mirrored in still green water",
    "50% 100%",
  ),
  poolPalms: photo("architecture/pool-palms", "Wide pool at first light, framed by palms, with the sea at the far end"),
  poolSwimmer: photo(
    "architecture/pool-swimmer",
    "Guest in a sun hat wading in an infinity pool above the beach",
    "50% 60%",
  ),
  pavilionPool: photo(
    "architecture/pavilion-pool",
    "Shingled timber pavilions beside a turquoise lagoon pool and tropical planting",
  ),
  deckOcean: photo(
    "architecture/deck-ocean",
    "Teak loungers on a timber deck facing an infinity pool and the open sea",
  ),
  deckTree: photo("architecture/deck-tree", "Timber pool deck in the shade of a sea almond tree, ocean beyond"),
  waterCourt: photo(
    "architecture/water-court",
    "Shallow water court lined with clay urns and coconut palms, leading to the sea",
  ),
  umbrellaTerrace: photo(
    "architecture/umbrella-terrace",
    "Brick and timber guest wing above a terrace of white umbrellas",
  ),
  jogloPalms: photo("architecture/joglo-palms", "Red joglo roof between tall coconut palms, reflected in a pool"),
  lobbyLattice: photo(
    "architecture/lobby-lattice",
    "Reception desk in front of a carved timber lattice, behind a dark reflecting pool",
  ),
  loungersSea: photo(
    "architecture/loungers-sea",
    "Row of loungers with rolled amber towels at the edge of an infinity pool",
  ),
  thatchPool: photo(
    "architecture/thatch-pool",
    "Guest floating in a round pool between thatched pavilions, seen from above",
  ),

  // Accommodation
  gardenSuiteBedroom: photo(
    "accommodation/garden-suite-bedroom",
    "Teak bedroom with a carved relief above the bed and a planted courtyard outside",
  ),
  gardenSuiteVeranda: photo(
    "accommodation/garden-suite-veranda",
    "Timber veranda with two chairs, looking over treetops at sunset",
  ),
  gardenSuiteBath: photo(
    "accommodation/garden-suite-bath",
    "Freestanding tub on white pebbles against a rough plaster wall, with a potted palm",
  ),
  linenDetail: photo(
    "accommodation/linen-detail",
    "Striped linen and a rust-coloured cushion against an oak headboard",
  ),
  oceanSuiteDoors: photo(
    "accommodation/ocean-suite-doors",
    "Lounge with curtained double doors open to a deck and the sea",
  ),
  oceanSuiteDeck: photo(
    "accommodation/ocean-suite-deck",
    "Private timber deck with woven chairs above clear turquoise water",
  ),
  oceanSuiteBed: photo(
    "accommodation/ocean-suite-bed",
    "Bright bedroom with an ikat bed runner, dark timber headboard and lantern lights",
  ),
  oceanSuiteBath: photo(
    "accommodation/ocean-suite-bath",
    "Guest in a deep tub beside full-height windows facing pale boulders",
  ),
  poolVillaGarden: photo(
    "accommodation/pool-villa-garden",
    "White garden pavilion beside a private stone pool, surrounded by palms",
  ),
  poolVillaLounge: photo(
    "accommodation/pool-villa-lounge",
    "Rattan chair on a polished concrete floor, open to a walled plunge pool and garden",
  ),
  poolVillaBed: photo(
    "accommodation/pool-villa-bed",
    "Four-poster bed with muslin drapes, a guest looking out from the balcony",
  ),
  poolVillaAbove: photo(
    "accommodation/pool-villa-above",
    "Villa with a curved shingle roof and private pool, seen from above through palms",
  ),
  residenceSuite: photo(
    "accommodation/residence-suite",
    "Open-plan primary suite with a low timber bed, lounge area and glass-walled bathroom",
  ),
  residenceLiving: photo(
    "accommodation/residence-living",
    "Double-height living room with leather armchairs, a black stone table and an open stair",
  ),
  residencePool: photo(
    "accommodation/residence-pool",
    "Long private pool and timber daybeds on a terrace directly above the sea",
  ),
  residenceBath: photo(
    "accommodation/residence-bath",
    "White bathroom with a freestanding tub, timber tray and stone basin",
  ),
  canopyRoomLight: photo(
    "accommodation/canopy-room-light",
    "Dark timber bedroom with morning light through folding glass doors",
  ),
  canopyRoomDark: photo(
    "accommodation/canopy-room-dark",
    "King bed framed by slatted timber screens and brass reading lamps",
  ),
  courtyardVilla: photo(
    "accommodation/courtyard-villa",
    "Two-storey white villa wrapped around a tiled pool and timber deck",
  ),
  courtyardVillaBed: photo(
    "accommodation/courtyard-villa-bed",
    "Low bed on a reclaimed timber base with white linen in a plaster room",
  ),
  courtyardVillaLiving: photo(
    "accommodation/courtyard-villa-living",
    "Woven leather chair and rattan stool on a polished concrete floor by broad steps",
  ),
  courtyardVillaDining: photo(
    "accommodation/courtyard-villa-dining",
    "Oak dining table for six beneath a floating timber stair and tall windows",
  ),

  // Dining
  conservatory: photo(
    "dining/conservatory",
    "Restaurant tables laid with white cloths under a glass roof, among hanging plants",
  ),
  diningTerrace: photo("dining/terrace", "Open dining terrace by the water at sunset, shaded by a canopy"),
  eveningRoom: photo("dining/evening-room", "Dining room at night, lit by shell-shaped lamps over timber chairs"),
  glassesNight: photo("dining/glasses-night", "Tables set with wine glasses and candles in a dark dining room"),
  salmon: photo("dining/salmon", "Seared fish on greens with diced apple, a glass of red wine behind"),
  sharingPlates: photo(
    "dining/sharing-plates",
    "Sharing plates of grilled beef, fried tofu and salad with lime, chilli and cashews",
  ),
  scallop: photo("dining/scallop", "Seared scallop on diced melon and cucumber, served on a timber board"),
  ceviche: photo("dining/ceviche", "Cured reef fish with sweet potato, corn and shaved onion on a white plate"),
  crispFish: photo("dining/crisp-fish", "Crisp-skinned fish fillet over herbed rice with a carrot sauce"),
  prawnCurry: photo("dining/prawn-curry", "Prawn curry with rice and coriander in an enamel bowl"),
  plating: photo("dining/plating", "Chef finishing mushrooms on slices of tree trunk, cold smoke drifting behind"),
  knifeWork: photo("dining/knife-work", "Cook slicing herbs beside mushrooms and chilli on a white board"),
  oldFashioned: photo("dining/old-fashioned", "Amber cocktail with charred orange and rosemary on a timber bar"),
  berryCocktail: photo("dining/berry-cocktail", "Blackberry cocktail over crushed ice with dried orange and mint"),
  breakfast: photo("dining/breakfast", "Breakfast table with fruit toast, berries and coffee on weathered timber"),
  tableLinen: photo("dining/table-linen", "Timber table set with linen napkins, handmade plates and brass cutlery"),
  tableGold: photo("dining/table-gold", "Long table with brass cutlery, wild flowers and a printed menu"),
  caramelDessert: photo("dining/caramel-dessert", "Caramel poured over ice cream and a warm chocolate cake"),
  pannaCotta: photo("dining/panna-cotta", "Glass jars of panna cotta topped with strawberries and rosemary"),
  redCurry: photo("dining/red-curry", "Red coconut curry with Thai basil, dried chillies on a dark table"),
  finePlate: photo("dining/fine-plate", "Small plate set down at a candlelit table with wine glasses"),
  seafoodIce: photo("dining/seafood-ice", "Reef fish, crab, prawns and clams laid out on crushed ice"),
  figs: photo("dining/figs", "Platter of figs, cheese, olives and eggs on a slate table"),

  // Wellness
  flowerRitual: photo(
    "wellness/flower-ritual",
    "Head massage seen from above, beside a bowl of frangipani on patterned tiles",
  ),
  oilPour: photo("wellness/oil-pour", "Therapist warming massage oil in her palm before a treatment for two"),
  oilHands: photo("wellness/oil-hands", "Drops of oil falling from a small amber bottle into an open hand", "70% 50%"),
  hotStone: photo("wellness/hot-stone", "Warm basalt stones laid along the back during a massage"),
  blending: photo("wellness/blending", "Hands testing a blended oil beside a candle and orchids on dark timber"),
  amberBottle: photo(
    "wellness/amber-bottle",
    "Amber dropper bottle on a turned timber stand, palm shadows on the wall",
  ),
  candlesBrush: photo("wellness/candles-brush", "Body brush, candles and incense on a slice of pale timber"),
  facialHands: photo("wellness/facial-hands", "Therapist massaging the forehead of a guest wearing a towel wrap"),
  headMassage: photo("wellness/head-massage", "Guest lying back during a facial massage in a pale treatment room"),
  yogaDawn: photo("wellness/yoga-dawn", "Guest meditating on a timber platform as the sun rises behind palms"),
  yogaValley: photo("wellness/yoga-valley", "Guest in tree pose on a rock above a misty green valley"),
  meditationShore: photo("wellness/meditation-shore", "Seated meditation on the sand at the edge of the sea"),
  spaRest: photo("wellness/rest", "Guest resting after a treatment beside orchids and slatted light"),
  backMassage: photo("wellness/back-massage", "Back massage seen from above in warm slatted light"),
  massageClose: photo("wellness/massage-close", "Therapist's hands working along the back"),

  // Experiences
  reefSplit: photo("experiences/reef-split", "Coral reef below the waterline and a palm island above it"),
  diver: photo("experiences/diver", "Diver beside a school of yellow snapper at the mouth of a reef cave"),
  kayak: photo("experiences/kayak", "Two guests in a clear kayak over a coral reef, seen from above"),
  surf: photo("experiences/surf", "Surfer crouched inside a clear green wave"),
  riceTerraces: photo("experiences/rice-terraces", "Stepped rice terraces among coconut palms"),
  riceMorning: photo("experiences/rice-morning", "Morning haze over rice terraces with a volcano on the horizon"),
  swing: photo("experiences/swing", "Guest on a long swing above a valley of palms"),
  seaTemple: photo("experiences/sea-temple", "Sea temple on a rock at low tide, the sun setting behind it"),
  lakeTemple: photo("experiences/lake-temple", "Tiered temple tower mirrored in a mountain lake"),
  gatePink: photo(
    "experiences/gate-pink",
    "Visitor standing between the halves of a split temple gate, volcano behind",
  ),
  gateHandara: photo("experiences/gate-handara", "Carved split gate opening on a forested mountain valley"),
  cliffCove: photo("experiences/cliff-cove", "Hidden white-sand cove below limestone cliffs and palms"),
  volcanoDawn: photo("experiences/volcano-dawn", "Volcano above a misty valley before sunrise"),
  palmRiver: photo("experiences/palm-river", "Outrigger boat on a green river between leaning palms"),
  cabanasDusk: photo("experiences/cabanas-dusk", "Curtained daybeds over the water at dusk, facing the sea"),
  sunsetDeck: photo("experiences/sunset-deck", "Guest on a villa deck above the sea, watching the sunset"),
  beachSunset: photo("experiences/beach-sunset", "Woven lamps above a beach of white umbrellas at sunset"),
  hands: photo("experiences/hands", "Hands of a newly married couple resting on a bouquet of roses"),
  candleTable: photo("experiences/candle-table", "Garden table dressed with brass candlesticks and orange blossom"),
  longTable: photo("experiences/long-table", "Long dinner table with tropical flowers and glassware"),

  // Nature
  jungle: photo("nature/jungle", "Dense tropical garden of palms and philodendron leaves"),
  mistyTerraces: photo("nature/misty-terraces", "Rice terraces and palms under low mist"),
  terracesAerial: photo("nature/terraces-aerial", "Rice terraces cut into forest, seen from the air in early light"),
  waveAerial: photo("nature/wave-aerial", "White surf running up pale sand, seen from directly above"),
  bay: photo("nature/bay", "Turquoise bay with rock stacks below limestone cliffs"),
  palmCoast: photo("nature/palm-coast", "Palm canopy meeting a narrow beach and shallow reef, seen from above"),
  sunsetPalms: photo("nature/sunset-palms", "Palms in silhouette against an orange sunset over the sea"),
  headland: photo("nature/headland", "Limestone headland above a white cove and deep blue water"),
} as const satisfies Record<string, Photo>;

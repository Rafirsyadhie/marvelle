export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, for pictures whose subject is off-centre. */
  position?: string;
};

export type Logo =
  | { kind: "marvelle" }
  | { kind: "text" }
  | { kind: "image"; light: string; dark: string; width: number; height: number };

export type SiteConfig = {
  name: string;
  shortName: string;
  descriptor: string;
  tagline: string;
  summary: string;
  description: string;
  url: string;
  isDemo: boolean;
  logo: Logo;
  theme: { colors: Record<ThemeColor, string> };
  contact: {
    email: string;
    phone: string;
    phoneHref: string;
    whatsapp: string | null;
    address: string[];
    hours: { label: string; value: string }[];
  };
  social: { label: string; href: string }[];
  location: {
    region: string;
    timezone: string;
    timezoneLabel: string;
    directionsUrl: string;
    mapPin: { x: number; y: number } | null;
  };
  commerce: { currency: string; locale: string; taxRate: number; serviceRate: number };
  booking: {
    maxRooms: number;
    maxAdults: number;
    maxChildren: number;
    maxNights: number;
    maxAdvanceMonths: number;
    referencePrefix: string;
  };
};

export type ThemeColor = "ivory" | "cream" | "forest" | "charcoal" | "taupe" | "sand" | "white" | "taupeText" | "alert";

export type NavLink = { label: string; href: string; image?: Photo };
export type NavItem = { label: string; href: string; image?: Photo; links?: NavLink[] };

export type RoomType = "Room" | "Suite" | "Villa" | "Residence";

export type AmenityKey =
  | "wifi"
  | "breakfast"
  | "pool"
  | "oceanView"
  | "garden"
  | "bathtub"
  | "outdoorShower"
  | "terrace"
  | "butler"
  | "kitchen"
  | "airConditioning"
  | "minibar"
  | "coffee"
  | "workspace"
  | "family"
  | "transfer";

export type Room = {
  slug: string;
  name: string;
  type: RoomType;
  /** One line for cards and search results. */
  summary: string;
  description: string[];
  /** Guests per room, adults and children together. */
  maxGuests: number;
  maxAdults: number;
  beds: string;
  bathrooms: string;
  /** Square metres. */
  size: number;
  view: string;
  /** Nightly rate before tax and service, in site.commerce.currency. */
  price: number;
  hasPrivatePool: boolean;
  hasOceanView: boolean;
  amenities: AmenityKey[];
  highlights: string[];
  images: Photo[];
  /** Both sides of the open wall, for the list on the homepage. */
  views: { inside: Photo; outside: Photo };
  /** How many of this category the resort has. Used by the availability demo. */
  units: number;
};

export type ExperienceCategory = "Wellness and spa" | "Ocean" | "Culture" | "Nature" | "Private dining" | "Romance";

export type Experience = {
  slug: string;
  name: string;
  category: ExperienceCategory;
  summary: string;
  description: string[];
  highlights: string[];
  duration: string;
  bestFor: string;
  timing: string;
  groupSize: string;
  /** Per person unless `priceUnit` says otherwise. */
  price: number;
  priceUnit: string;
  images: Photo[];
  related: string[];
  featured: boolean;
};

export type DietaryTag = "Vegetarian" | "Vegan" | "Contains nuts" | "Spicy" | "Gluten free";

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  detail: string;
  tags: DietaryTag[];
};

export type MenuCategory = { id: string; name: string; note: string; items: MenuItem[] };

export type TreatmentCategory = "Massage" | "Facial" | "Ritual";

export type Treatment = {
  id: string;
  name: string;
  category: TreatmentCategory;
  summary: string;
  includes: string[];
  options: { minutes: number; price: number }[];
  image: Photo;
};

/** Month and day, repeating every year. May run over New Year, as in 12-20 to 01-05. */
export type YearlySpan = { from: string; to: string };

export type Offer = {
  slug: string;
  name: string;
  category: "Couples" | "Longer stays" | "Wellness" | "Seasonal";
  summary: string;
  description: string;
  inclusions: string[];
  /** Shown to guests. `season` and `closed` below apply the same dates to the booking demo. */
  validity: string;
  /** Every night must fall in this part of the year. */
  season?: YearlySpan;
  /** No night may fall in this part of the year. */
  closed?: YearlySpan;
  terms: string[];
  minNights: number;
  /** Taken off the room subtotal, 0 to 1. */
  discountRate: number;
  /** Fixed amount added once per stay for what the package includes. */
  supplement: number;
  /** Rooms the offer applies to. Empty means every room. */
  roomSlugs: string[];
  image: Photo;
  featured: boolean;
};

export type GalleryCategory = "Architecture" | "Accommodation" | "Dining" | "Wellness" | "Experiences" | "Nature";

export type GalleryItem = {
  photo: Photo;
  category: GalleryCategory;
  orientation: "landscape" | "portrait";
};

export type Testimonial = {
  quote: string;
  guest: string;
  stay: string;
};

export type StaySearch = {
  /** ISO calendar dates, yyyy-MM-dd. */
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
};

export type GuestDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  requests: string;
};

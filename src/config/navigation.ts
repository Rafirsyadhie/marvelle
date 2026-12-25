import type { NavItem } from "@/types";
import { rooms } from "@/data/accommodations";
import { experiences } from "@/data/experiences";
import { images } from "@/data/images";

/** Header navigation. Items with `groups` open a panel on desktop. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Stay",
    href: "/accommodation",
    image: images.poolVillaGarden,
    links: [
      { label: "All rooms and villas", href: "/accommodation", image: images.poolVillaGarden },
      ...rooms.map((room) => ({ label: room.name, href: `/accommodation/${room.slug}`, image: room.images[0]! })),
      { label: "Offers", href: "/offers", image: images.cabanasDusk },
    ],
  },
  {
    label: "Experiences",
    href: "/experiences",
    image: images.kayak,
    links: [
      { label: "All experiences", href: "/experiences", image: images.riceMorning },
      ...experiences
        .filter((experience) => experience.featured)
        .map((experience) => ({
          label: experience.name,
          href: `/experiences/${experience.slug}`,
          image: experience.images[0]!,
        })),
      { label: "Spa and wellness", href: "/wellness", image: images.flowerRitual },
      { label: "Gallery", href: "/gallery", image: images.bay },
    ],
  },
  { label: "Dining", href: "/dining" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  resort: [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/about" },
    { label: "Dining", href: "/dining" },
    { label: "Spa and wellness", href: "/wellness" },
    { label: "Offers", href: "/offers" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  stay: rooms.map((room) => ({ label: room.name, href: `/accommodation/${room.slug}` })),
  experiences: experiences
    .slice(0, 6)
    .map((experience) => ({ label: experience.name, href: `/experiences/${experience.slug}` })),
};

/** The short label is used in the header on phones. */
export const bookingCta = { label: "Book Your Stay", shortLabel: "Book", href: "/booking" };

/**
 * Pages that open on the ivory background instead of a full-bleed photograph.
 * The header starts solid on these and transparent everywhere else.
 */
const plainPages = ["/accommodation", "/offers", "/gallery", "/contact", "/booking", "/booking/confirmation"];

export function opensOnPhotograph(pathname: string): boolean {
  return !plainPages.includes(pathname);
}

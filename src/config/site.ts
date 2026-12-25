import type { SiteConfig } from "@/types";

/**
 * MARVÉLLE template: central configuration.
 *
 * Everything that identifies the business lives here: name, logo, colours,
 * contact details, location, currency and booking rules. Room, experience,
 * menu, spa, offer and gallery content lives in src/data.
 */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site: SiteConfig = {
  /** Used in headings, metadata and the copyright line. */
  name: "MARVÉLLE",
  /** Used inside sentences. */
  shortName: "Marvélle",
  descriptor: "Boutique Resort, Bali",
  tagline: "An Artful Escape, Beyond the Ordinary.",
  /** One sentence for the footer. */
  summary: "A small resort of teak, stone and water on the south coast of Bali.",
  /** Search results and link previews. */
  description:
    "A boutique resort on the Bukit Peninsula in south Bali. Suites and private pool villas in teak and stone, a restaurant in a restored rice barn, a garden spa and days planned around the island.",
  url: siteUrl,

  /**
   * While true, the site states that the resort is fictional and leaves out
   * the Hotel structured data. Set it to false once the content is your own.
   */
  isDemo: true,

  /**
   * "marvelle" draws the built-in wordmark.
   * "text" sets the name above in the display font.
   * "image" uses your own files, one for light and one for dark backgrounds.
   */
  logo: { kind: "marvelle" },

  theme: {
    colors: {
      ivory: "#F7F5EF",
      cream: "#EDE9DF",
      forest: "#263D32",
      charcoal: "#242521",
      taupe: "#A69D8D",
      sand: "#D7C9B2",
      white: "#FFFFFF",
      /** Taupe, darkened so small text passes WCAG AA on ivory and cream. */
      taupeText: "#6A6256",
      /** Validation messages. */
      alert: "#9A3B26",
    },
  },

  contact: {
    // Placeholder details: ".example" addresses and this number never connect.
    email: "stay@marvelle.example",
    phone: "+62 361 000 000",
    phoneHref: "tel:+62361000000",
    whatsapp: null,
    address: ["Bukit Peninsula", "South Kuta, Badung", "Bali, Indonesia"],
    hours: [
      { label: "Front desk", value: "Open day and night" },
      { label: "Reservations team", value: "Daily, 8:00 to 20:00" },
      { label: "Check-in", value: "From 15:00" },
      { label: "Check-out", value: "Until 12:00" },
    ],
  },

  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
  ],

  location: {
    region: "Bukit Peninsula, Bali",
    timezone: "Asia/Makassar",
    timezoneLabel: "Bali time (GMT+8)",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Bukit+Peninsula+Bali+Indonesia",
    /**
     * Pin position on the drawn map of Bali, in its 800 by 509 coordinate space.
     * Set it to null outside Bali: a photograph takes the place of the map.
     */
    mapPin: { x: 417, y: 486 },
  },

  commerce: {
    currency: "USD",
    locale: "en-US",
    /** Government tax, as a share of the room subtotal. */
    taxRate: 0.11,
    /** Service charge, as a share of the room subtotal. */
    serviceRate: 0.1,
  },

  booking: {
    maxRooms: 4,
    maxAdults: 12,
    maxChildren: 8,
    maxNights: 30,
    /** How far ahead the calendar opens, in months. */
    maxAdvanceMonths: 18,
    referencePrefix: "MRV",
  },
};

# MARVÉLLE

A website template for boutique hotels and luxury resorts. MARVÉLLE is a fictional resort on the south coast of Bali: rooms and villas, a restaurant in a rebuilt rice barn, a garden spa, experiences, offers and a complete booking flow you can click through.

> **Frontend only.** There is no backend, database, login, payment or API. The booking flow is a simulation that runs in the browser: it never reserves a room, takes money or sends a form. See [How the booking simulation works](#how-the-booking-simulation-works).

![Homepage with a pool at dusk and the availability search](docs/screenshots/home.jpg)

| Accommodation                                                              | Booking                                                                             |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| ![Room list with prices and amenities](docs/screenshots/accommodation.jpg) | ![Room step of the booking flow with a price summary](docs/screenshots/booking.jpg) |

![Homepage, room page, restaurant and gallery on a phone](docs/screenshots/mobile.jpg)

## Contents

- [Quick start](#quick-start)
- [Pages](#pages)
- [Stack](#stack)
- [Rebrand it](#rebrand-it)
- [Change the content](#change-the-content)
- [Replace the photographs](#replace-the-photographs)
- [How the booking simulation works](#how-the-booking-simulation-works)
- [Connect the forms](#connect-the-forms)
- [Deploy](#deploy)
- [Project structure](#project-structure)
- [Before you go live](#before-you-go-live)
- [Credits and licences](#credits-and-licences)

## Quick start

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Rafirsyadhie/marvelle.git
cd marvelle
npm install
npm run dev
```

Open <http://localhost:3000>. No environment variables are needed.

| Command                | What it does                                                          |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run dev`          | Development server                                                    |
| `npm run build`        | Production build                                                      |
| `npm run start`        | Serves the production build                                           |
| `npm run build:static` | Writes a plain HTML, CSS and JS site to `out/`                        |
| `npm run lint`         | ESLint                                                                |
| `npm run typecheck`    | TypeScript                                                            |
| `npm test`             | Unit tests for prices, dates, availability, filters and booking steps |

## Pages

| Route                                 | Content                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `/`                                   | Hero with availability search, rooms compared, experiences, dining, spa, offers, gallery, reviews, map |
| `/accommodation`                      | Six rooms with filters for guests, type, price, pool and view, and sorting                             |
| `/accommodation/[slug]`               | Photographs, facts, amenities, stay notes, live price calculator                                       |
| `/experiences`, `/experiences/[slug]` | Twelve experiences in six groups, each with a request form                                             |
| `/dining`                             | The restaurant, chef, menu by course and a table request                                               |
| `/wellness`                           | Treatments with lengths and prices, and a treatment request                                            |
| `/offers`                             | Six packages with inclusions, validity, terms and starting price                                       |
| `/gallery`                            | Masonry with filters and a full-screen viewer (mouse, keyboard, swipe)                                 |
| `/about`                              | Story, architecture, team, sustainability                                                              |
| `/contact`                            | Contact details, message form, arrival information, map                                                |
| `/booking`, `/booking/confirmation`   | Four-step booking simulation                                                                           |

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, React Hook Form with Zod, date-fns and Lucide icons. Every page is prerendered as static HTML. There is no UI kit: all components are in `src/components`.

## Rebrand it

Nearly everything that identifies the business is in **[`src/config/site.ts`](src/config/site.ts)**. Change it once and the header, footer, metadata, forms, prices and booking flow follow.

| To change                           | Edit                                                                   |
| ----------------------------------- | ---------------------------------------------------------------------- |
| Name, tagline, descriptions         | `name`, `shortName`, `descriptor`, `tagline`, `summary`, `description` |
| Logo                                | `logo` (see below)                                                     |
| Colours                             | `theme.colors`                                                         |
| Phone, email, address, hours        | `contact`                                                              |
| Social profiles                     | `social`                                                               |
| Place, time zone, directions        | `location`                                                             |
| Currency, tax and service charge    | `commerce`                                                             |
| Booking limits and reference prefix | `booking`                                                              |

### Logo

`logo` accepts three kinds:

```ts
logo: { kind: "marvelle" }            // the wordmark drawn for this template
logo: { kind: "text" }                // your name, set in the display font
logo: {                               // your own files in /public
  kind: "image",
  light: "/logo-light.svg",           // for dark backgrounds
  dark: "/logo-dark.svg",             // for light backgrounds
  width: 240,
  height: 48,
}
```

Also replace these files: `src/app/icon.svg` and `src/app/apple-icon.png` (browser and home screen icons) and `public/og.jpg` (link preview, 1200 by 630 pixels).

### Colours

The names describe a role, so keep them and change the values.

| Name            | Default              | Used for                      |
| --------------- | -------------------- | ----------------------------- |
| `ivory`         | `#F7F5EF`            | Page background, text on dark |
| `cream`         | `#EDE9DF`            | Second background             |
| `forest`        | `#263D32`            | Buttons, links, footer        |
| `charcoal`      | `#242521`            | Text, shade over photographs  |
| `taupe`, `sand` | `#A69D8D`, `#D7C9B2` | Lines, map, small accents     |
| `taupeText`     | `#6A6256`            | Secondary text                |
| `alert`         | `#9A3B26`            | Form errors                   |

Secondary text and buttons need a contrast of at least 4.5:1 against their background. Check `taupeText` on `cream` and `ivory` on `forest` after a change.

### Typography

Open [`src/config/fonts.ts`](src/config/fonts.ts) and swap `Cormorant_Garamond` or `Manrope` for another family from `next/font/google`. Keep the two variable names. The type scale is in `src/styles/globals.css` (`display-hero`, `display-page`, `display-section`, `display-card`).

### Location

`location.mapPin` places the pin on the drawn map of Bali. For a resort elsewhere, set it to `null`: a photograph takes the place of the map. The distances and the texts around it are in `src/data/location.ts`.

## Change the content

Content that repeats is kept in typed files in `src/data`. TypeScript reports a missing or misspelt field.

| File                                     | Content                                              |
| ---------------------------------------- | ---------------------------------------------------- |
| `accommodations.ts`                      | Rooms, amenities, price filters, stay notes          |
| `availability.ts`                        | Periods in which rooms are taken, for the simulation |
| `offers.ts`                              | Packages, discounts, seasons                         |
| `experiences.ts`                         | Experiences and their groups                         |
| `dining.ts`                              | Restaurant, chef, dishes, menu, table times          |
| `wellness.ts`                            | Spa, treatments, prices, times                       |
| `gallery.ts`                             | Gallery pictures and categories                      |
| `location.ts`                            | Nearby places, arrival information                   |
| `about.ts`, `home.ts`, `testimonials.ts` | Story, homepage texts, reviews                       |
| `images.ts`                              | Every photograph with its alternative text           |

Headings and short introductions that appear once are written in the page itself, for example `src/app/(site)/dining/page.tsx`. The navigation is in `src/config/navigation.ts`.

### Rooms

Each room is one entry in `src/data/accommodations.ts`:

```ts
{
  slug: "garden-suite",            // the address: /accommodation/garden-suite
  name: "Garden Suite",
  type: "Suite",
  summary: "One line for cards and search results.",
  description: ["First paragraph.", "Second paragraph."],
  maxGuests: 3,                    // per room, adults and children together
  maxAdults: 2,
  beds: "One king bed, one daybed",
  bathrooms: "One bathroom with tub and rain shower",
  size: 56,                        // square metres
  view: "Courtyard garden",
  price: 420,                      // per night, before service and tax
  hasPrivatePool: false,
  hasOceanView: false,
  amenities: ["breakfast", "garden", "bathtub"],
  highlights: ["Walled courtyard garden"],
  images: [images.gardenSuiteBedroom, images.gardenSuiteBath],  // first one is the cover
  views: { inside: images.gardenSuiteBedroom, outside: images.gardenSuiteVeranda },  // homepage list
  units: 12,                       // how many the resort has
}
```

- **Add a room:** copy an entry and give it a new `slug`. Its page, menu link, filters, booking option and sitemap entry are created from it.
- **Remove a room:** delete the entry, and its slug from `availability.ts` and `roomSlugs` in `offers.ts`.
- **Change a price:** edit `price`. Cards, calculator, offers and booking use the same number.

### Offers

These fields affect the calculated price:

| Field              | Meaning                                            |
| ------------------ | -------------------------------------------------- |
| `minNights`        | Shortest stay                                      |
| `discountRate`     | `0.15` takes 15% off the room rate                 |
| `supplement`       | Fixed amount added for what the package includes   |
| `roomSlugs`        | Rooms it applies to. Empty means all               |
| `season`, `closed` | Yearly dates when it is valid or not, as `"MM-DD"` |

`validity` is the sentence shown to guests. Keep it in step with `season` and `closed`.

## Replace the photographs

1. Save your picture as a JPEG in `public/images`, at least 1800 pixels on the long side.
2. In `src/data/images.ts`, point the entry to the file and describe what the picture shows.

```ts
poolDusk: photo("architecture/pool-dusk", "Long pool at dusk with lit pavilions", "50% 100%"),
```

The first value is the path inside `public/images` without `.jpg`. The optional last value chooses the part that stays visible when the picture is cropped (horizontal, then vertical).

You can also overwrite a file and keep its name. Next.js resizes the pictures and serves AVIF or WebP. If a picture cannot be loaded, a panel with the emblem appears in its place. The shade behind text is dark enough for bright photographs too.

`scripts/photos.txt` lists the source of every demo photograph, and `node scripts/fetch-photos.mjs` downloads the ones that are missing.

## How the booking simulation works

1. **Dates and guests.** The calendar opens on the current day at the resort (`location.timezone`) and applies the limits in `site.booking`.
2. **Room.** Rooms that are full or too small stay visible and say why. Availability is `units` minus the entries in `src/data/availability.ts`, which repeat every year. It is sample data, not a live calendar.
3. **Your details.** Validated in the browser.
4. **Review.** Shows every price line, then a confirmation with a made-up reference.

The price is calculated in `src/lib/pricing.ts`, in whole cents:

```text
nightly rate x nights x rooms
- offer discount
+ offer supplement
= subtotal
+ service charge (serviceRate)
+ tax (taxRate)
= total
```

The answers are kept in the browser's `sessionStorage` until the tab is closed, so a reload does not lose them. Nothing is sent anywhere. The confirmation page says: _This is a demonstration reservation. No actual booking or payment has been processed._

**To take real bookings** you need a booking engine or a server of your own. The simplest route is to point `bookingCta.href` in `src/config/navigation.ts` to the page of your booking provider and replace the other links to `/booking`. For a deeper integration, replace `unitsAvailable` in `src/lib/booking.ts` and the last step of the flow. Do not remove the demonstration notices before a real system stands behind them.

## Connect the forms

The contact, table, treatment, experience and newsletter forms check what was entered and then call `submitForm` in [`src/lib/forms.ts`](src/lib/forms.ts), which sends nothing. Visitors can open the finished message in their own mail app instead.

To send messages, post `payload` to a form service from that function and throw an error when the request fails. The forms already show an error message and keep the answers. Then update the confirmation texts in `src/components/forms`, which say that nothing was sent.

## Deploy

**Vercel.** Import the repository and deploy with the default settings. The site address is detected. For your own domain, set `NEXT_PUBLIC_SITE_URL` to `https://www.your-domain.com`.

**A server with Node.js.** Run `npm run build`, then `npm run start`.

**Any static host** (Netlify, Cloudflare Pages, GitHub Pages with a custom domain, shared hosting). Run `npm run build:static` and upload the `out` folder. Pictures are then served in their original size, so the regular build is faster for visitors.

Set `NEXT_PUBLIC_SITE_URL` before building outside Vercel. It is used for canonical links, link previews and the sitemap.

## Project structure

```text
src/
  app/          Routes. (site) has the newsletter band, (booking) does not
  components/   Grouped by area: ui, layout, navigation, forms, booking, ...
  config/       site.ts, navigation.ts, fonts.ts
  data/         Content
  hooks/        Small React hooks
  lib/          Prices, dates, availability, validation (with tests)
  styles/       Design tokens, type scale and animations
  types/        Types for the config and the content
public/images/  Photographs
scripts/        Static build, photo download
```

## Before you go live

- Replace the name, logo, icons, `og.jpg`, contact details and social links. The phone number and the `.example` email address do not work.
- Replace the reviews in `testimonials.ts` and the people in `about.ts` and `dining.ts`. They are invented. Publish only reviews you can prove. The note that labels the reviews as samples is in `src/components/home/testimonials.tsx`. Remove it only when the reviews are real.
- Check every price, tax rate, offer and term.
- Set `isDemo` to `false` in `site.ts`. This removes the notes that call the resort fictional and adds Hotel data for search engines. The notices in the booking flow and the forms stay until you connect them.
- Add the legal pages your country requires, such as an imprint and a privacy policy. The template sets no cookies and has no tracking.

## Credits and licences

- **Photographs:** [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/), with a light colour grade. They show different places, not one resort. Both licences restrict selling the pictures themselves, so read them before you pass the photographs on in a product, and use your own pictures for a real hotel.
- **Fonts:** Cormorant Garamond and Manrope, SIL Open Font License.
- **Icons:** Lucide, ISC licence.
- **Map outline:** Natural Earth, public domain.

MARVÉLLE, its people, prices and reviews are fictional. The project is hosted at [github.com/Rafirsyadhie/marvelle](https://github.com/Rafirsyadhie/marvelle).

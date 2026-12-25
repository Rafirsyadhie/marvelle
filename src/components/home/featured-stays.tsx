import Link from "next/link";
import { rooms } from "@/data/accommodations";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { cn, formatPrice } from "@/lib/utils";

const byPrice = [...rooms].sort((a, b) => a.price - b.price);
const columns = "lg:grid-cols-[11rem_minmax(0,1.5fr)_minmax(0,1fr)_5rem_6rem_6rem]";

/** Every room as a short row, in columns that can be compared. */
export function FeaturedStays() {
  return (
    <section aria-labelledby="stays-title" className="shell pb-[clamp(4.5rem,9.5vw,9.5rem)]">
      <Reveal contentClassName="grid gap-x-8 gap-y-6 border-t border-line pt-8 md:grid-cols-12 md:items-end">
        <h2 id="stays-title" className="display-section max-w-[18ch] md:col-span-7">
          Rooms with one wall open to the garden or the sea
        </h2>
        <p className="max-w-[34ch] md:col-span-4 md:col-start-9 md:justify-self-end">
          All our rooms, lowest rate first. Rates are per night and include breakfast.
        </p>
      </Reveal>

      <div
        aria-hidden
        className={cn("mt-14 hidden gap-x-8 border-b border-charcoal/45 pb-3 text-sm text-taupe-text lg:grid", columns)}
      >
        <span className="col-span-2">Room</span>
        <span>Opens to</span>
        <span className="text-right">Size</span>
        <span className="text-right">Guests</span>
        <span className="text-right">From</span>
      </div>

      <ul className="mt-10 border-t border-line lg:mt-0 lg:border-t-0">
        {byPrice.map((room) => (
          <li
            key={room.slug}
            className={cn(
              "group relative grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-x-5 border-b border-line py-5 transition-colors duration-300 sm:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-8 lg:py-4 [@media(hover:hover)]:hover:border-charcoal/45",
              columns,
            )}
          >
            <div className="relative aspect-square self-start overflow-hidden bg-sand sm:aspect-[3/2]">
              <Photo photo={room.views.inside} sizes="(min-width: 640px) 11rem, 7.5rem" />
              {/*
               * Pointing at a row slides its wall open. Not quite 100%: browsers do not lazy-load a
               * picture that is clipped away completely. Touch screens never load this one.
               */}
              <div className="absolute inset-0 hidden transition-[clip-path] duration-700 ease-in-out-soft [clip-path:inset(0_0_0_99.7%)] group-focus-within:[clip-path:inset(0)] group-hover:[clip-path:inset(0)] [@media(hover:hover)]:block">
                <Photo photo={room.views.outside} sizes="11rem" decorative />
              </div>
            </div>

            <div className="lg:contents">
              <div>
                <h3 className="display-card">
                  <Link href={`/accommodation/${room.slug}`} className="after:absolute after:inset-0">
                    {room.name}
                  </Link>
                </h3>
                <p className="mt-1.5 hidden max-w-[42ch] text-[0.9375rem] sm:block">{room.summary}</p>
              </div>
              <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-[0.9375rem] lg:contents lg:text-base">
                <div className="w-full lg:w-auto">
                  <dt className="sr-only">Opens to</dt>
                  <dd>{room.view}</dd>
                </div>
                <div className="lg:text-right">
                  <dt className="sr-only">Size</dt>
                  <dd className="tabular-nums">{room.size} m²</dd>
                </div>
                <div className="lg:text-right">
                  <dt className="sr-only">Guests</dt>
                  <dd className="tabular-nums">
                    Up to {room.maxGuests}
                    <span className="lg:hidden"> guests</span>
                  </dd>
                </div>
                <div className="w-full lg:w-auto lg:text-right">
                  <dt className="sr-only">From, per night</dt>
                  <dd className="font-medium tabular-nums">
                    <span className="font-normal lg:hidden">From </span>
                    {formatPrice(room.price)}
                  </dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ul>

      <ButtonLink href="/accommodation" variant="outline" className="mt-10">
        Filter by guests, price or view
      </ButtonLink>
    </section>
  );
}

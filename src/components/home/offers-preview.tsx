import Link from "next/link";
import type { Offer } from "@/types";
import { rooms } from "@/data/accommodations";
import { offers } from "@/data/offers";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { offerStartingPrice } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";

function OfferFacts({ offer }: { offer: Offer }) {
  return (
    <p className="text-sm text-taupe-text">
      {offer.minNights} nights from{" "}
      <span className="text-base font-medium text-charcoal">{formatPrice(offerStartingPrice(offer, rooms))}</span>
    </p>
  );
}

/** One lead package with its inclusions, two more beside it. */
export function OffersPreview() {
  const [lead, ...others] = offers.filter((offer) => offer.featured).slice(0, 3);
  if (!lead) return null;

  return (
    <section aria-labelledby="offers-title" className="bg-cream">
      <div className="shell section-y">
        <Reveal contentClassName="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 id="offers-title" className="display-section max-w-[17ch]">
            Longer evenings, longer stays
          </h2>
          <TextLink href="/offers" className="self-start md:self-auto">
            All offers and packages
          </TextLink>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-[7/5]">
                <Photo photo={lead.image} sizes="(min-width: 1024px) 55vw, 100vw" className="photo-zoom" />
              </div>
              <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <div>
                  <h3 className="display-card">{lead.name}</h3>
                  <p className="mt-2.5">{lead.summary}</p>
                  <div className="mt-3">
                    <OfferFacts offer={lead} />
                  </div>
                </div>
                <div>
                  <ul className="border-t border-line text-[0.9375rem]">
                    {lead.inclusions.map((inclusion) => (
                      <li key={inclusion} className="border-b border-line py-2">
                        {inclusion}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={`/booking?offer=${lead.slug}`} size="sm" className="mt-5">
                    Book this package
                  </ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="grid content-between gap-y-12 sm:grid-cols-2 sm:gap-x-8 lg:col-span-5 lg:grid-cols-1">
            {others.map((offer) => (
              <Reveal key={offer.slug}>
                <article className="group relative grid gap-x-6 gap-y-5 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-[4/5]">
                    <Photo
                      photo={offer.image}
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 100vw"
                      className="photo-zoom"
                    />
                  </div>
                  <div>
                    <h3 className="display-card">
                      <Link href={`/offers#${offer.slug}`} className="after:absolute after:inset-0">
                        {offer.name}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem]">{offer.summary}</p>
                    <div className="mt-3">
                      <OfferFacts offer={offer} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

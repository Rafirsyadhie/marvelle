"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { FilterChips } from "@/components/ui/filter-chips";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { rooms } from "@/data/accommodations";
import { offerStartingPrice } from "@/lib/pricing";
import { cn, formatPrice } from "@/lib/utils";
import type { Offer } from "@/types";

type Filter = "All" | Offer["category"];

/** Picture and text trade sides, and the picture changes shape with them. */
const layouts = [
  { picture: "lg:col-span-7", ratio: "aspect-[4/3]", text: "lg:col-span-4 lg:col-start-9", sizes: "56vw" },
  {
    picture: "lg:order-2 lg:col-span-5 lg:col-start-8",
    ratio: "aspect-[4/3] lg:aspect-[4/5]",
    text: "lg:order-1 lg:col-span-5",
    sizes: "70vw",
  },
];

export function OfferList({ offers }: { offers: Offer[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const categories = [...new Set(offers.map((offer) => offer.category))];
  const visible = offers.filter((offer) => filter === "All" || offer.category === filter);

  // A link to /offers#name from this page must find its offer even when it is filtered out.
  useEffect(() => {
    const showAll = () => setFilter("All");
    window.addEventListener("hashchange", showAll);
    return () => window.removeEventListener("hashchange", showAll);
  }, []);

  return (
    <div className="shell">
      <FilterChips<Filter>
        label="Filter offers"
        options={["All", ...categories]}
        value={filter}
        onChange={setFilter}
        format={(option) => (option === "All" ? "All offers" : option)}
      />
      <p className="sr-only" role="status">
        {visible.length} offers shown
      </p>
      {visible.map((offer, index) => {
        const layout = layouts[index % layouts.length]!;
        return (
          <article
            key={offer.slug}
            id={offer.slug}
            className={cn(
              "grid gap-x-8 gap-y-8 py-14 md:py-20 lg:grid-cols-12 lg:items-center",
              index > 0 && "border-t border-line",
            )}
          >
            <Reveal effect="wipe" className={cn(layout.ratio, layout.picture)}>
              <Photo photo={offer.image} sizes={`(min-width: 1024px) ${layout.sizes}, 100vw`} priority={index === 0} />
            </Reveal>
            <div className={layout.text}>
              <h2 className="display-section">{offer.name}</h2>
              <p className="mt-4 max-w-[46ch]">
                {offer.summary} {offer.description}
              </p>
              <h3 className="mt-7 font-body text-base font-medium">Included</h3>
              <ul className="mt-2 border-t border-line">
                {offer.inclusions.map((inclusion) => (
                  <li key={inclusion} className="border-b border-line py-2.5 text-[0.9375rem]">
                    {inclusion}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.9375rem]">
                <span className="text-taupe-text">Valid</span> {offer.validity}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                <p className="text-sm text-taupe-text">
                  {offer.minNights} nights from{" "}
                  <span className="block font-display text-[1.75rem] leading-tight font-medium text-charcoal lining-nums">
                    {formatPrice(offerStartingPrice(offer, rooms))}
                  </span>
                </p>
                <ButtonLink href={`/booking?offer=${offer.slug}`}>
                  Book this offer<span className="sr-only">: {offer.name}</span>
                </ButtonLink>
              </div>
              <Accordion
                className="mt-7"
                items={[
                  {
                    id: "terms",
                    title: site.isDemo ? "Terms (illustrative)" : "Terms",
                    content: (
                      <ul className="list-disc space-y-1.5 pl-5 text-[0.9375rem] marker:text-taupe">
                        {offer.terms.map((term) => (
                          <li key={term}>{term}</li>
                        ))}
                        <li>The starting price is for one room, before service and tax.</li>
                      </ul>
                    ),
                  },
                ]}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}

import { site } from "@/config/site";
import { buttonClass, TextLink } from "@/components/ui/button";
import { IslandMap } from "@/components/ui/island-map";
import { Reveal } from "@/components/ui/reveal";

export function LocationSection() {
  return (
    <section aria-labelledby="location-title" className="shell section-y">
      <Reveal contentClassName="grid gap-x-8 gap-y-5 md:grid-cols-12">
        <h2 id="location-title" className="display-section md:col-span-7 lg:col-span-6">
          The far south, where the road ends at the sea
        </h2>
        <div className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
          <p>
            The Bukit is the dry limestone foot of Bali: cliffs, small coves and the island&rsquo;s clearest evenings.
            {site.isDemo && " The resort is fictional, so its pin and the driving times are approximate."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={site.location.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonClass({ size: "sm" })}
            >
              Get directions
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <TextLink href="/contact">Arrival and transfers</TextLink>
          </div>
        </div>
      </Reveal>
      <div className="mt-12 md:mt-16">
        <IslandMap />
      </div>
    </section>
  );
}

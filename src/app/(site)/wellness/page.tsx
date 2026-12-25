import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SpaMenu } from "@/components/wellness/spa-menu";
import { getOffer } from "@/data/offers";
import { spa, treatments } from "@/data/wellness";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Spa and wellness at ${spa.name}`,
  description:
    "Balinese massage, plant-based facials and long rituals in six garden pavilions beside a natural spring. Lengths, prices and a request form.",
  path: "/wellness",
  image: spa.images.hero,
});

export default function WellnessPage() {
  const retreat = getOffer("wellness-retreat");
  return (
    <>
      <PageHero title={`${spa.name}, down by the spring`} text={spa.meaning} photo={spa.images.hero}>
        <a href="#massage" className={buttonClass({ variant: "light", className: "mt-6" })}>
          See the treatments
        </a>
      </PageHero>

      <section aria-labelledby="house-title" className="shell pt-[clamp(4.5rem,9.5vw,9.5rem)]">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12 lg:items-end">
          <Reveal effect="wipe" className="aspect-[3/2] lg:col-span-8">
            <Photo photo={spa.images.house} sizes="(min-width: 1024px) 64vw, 100vw" />
          </Reveal>
          <Reveal effect="wipe" delay={0.12} className="aspect-[3/4] max-lg:hidden lg:col-span-3 lg:col-start-10">
            <Photo photo={spa.images.bath} sizes="24vw" />
          </Reveal>
          <h2 id="house-title" className="display-section max-w-[16ch] lg:col-span-6">
            The coolest corner of the garden
          </h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="lede">{spa.summary}</p>
            <p className="mt-4 font-medium">{spa.hours}</p>
          </div>
        </div>
      </section>

      <SpaMenu treatments={treatments}>
        {retreat && (
          <section aria-labelledby="retreat-title" className="grid bg-cream lg:grid-cols-2">
            <div className="flex flex-col items-start justify-center px-[clamp(1.25rem,4.4vw,4.5rem)] py-16 lg:py-24">
              <h2 id="retreat-title" className="display-section max-w-[15ch]">
                Stay for the whole practice
              </h2>
              <p className="mt-5 max-w-[42ch]">
                {retreat.summary} {retreat.description}
              </p>
              <ButtonLink href={`/offers#${retreat.slug}`} className="mt-7">
                See the {retreat.name}
              </ButtonLink>
            </div>
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]">
              <Photo photo={retreat.image} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </section>
        )}
      </SpaMenu>
    </>
  );
}

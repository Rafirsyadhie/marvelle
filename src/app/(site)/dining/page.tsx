import { MenuBrowser } from "@/components/dining/menu-browser";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/config/site";
import { menu, restaurant, signatureDishes } from "@/data/dining";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: `Dining at ${restaurant.name}`,
  description: `${restaurant.name} is a Balinese restaurant in a rebuilt rice barn: fish from Jimbaran, vegetables from the highlands and a kitchen that cooks over coconut husk.`,
  path: "/dining",
  image: restaurant.images.hero,
});

export default function DiningPage() {
  const { chef } = restaurant;
  return (
    <>
      <PageHero
        title={`${restaurant.name}, a table in the rice barn`}
        text={restaurant.meaning}
        photo={restaurant.images.hero}
      >
        <a href="#table" className={buttonClass({ variant: "light", className: "mt-6" })}>
          Request a table
        </a>
      </PageHero>

      <section aria-labelledby="concept-title" className="shell section-y grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="concept-title" className="display-section">
            Husk fire, rice first
          </h2>
          <p className="lede mt-6 max-w-[48ch]">{restaurant.summary}</p>
          {restaurant.concept.map((paragraph) => (
            <p key={paragraph} className="measure mt-5">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="display-card">Hours</h3>
          <dl className="mt-5 border-t border-line">
            {restaurant.hours.map((entry) => (
              <div key={entry.label} className="flex justify-between gap-6 border-b border-line py-3.5">
                <dt>{entry.label}</dt>
                <dd className="text-right font-medium">{entry.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[0.9375rem] text-taupe-text">{restaurant.dressCode}</p>
        </div>
      </section>

      <section aria-labelledby="dishes-title" className="shell pb-[clamp(4.5rem,9.5vw,9.5rem)]">
        <h2 id="dishes-title" className="display-section">
          Three plates to begin with
        </h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-12 md:items-start">
          {signatureDishes.map((dish, index) => (
            <Reveal
              key={dish.name}
              delay={index * 0.07}
              className={cn(
                index === 0 && "md:col-span-6",
                index === 1 && "md:col-span-3 md:mt-28",
                index === 2 && "md:col-span-3",
              )}
            >
              <div className={cn("relative bg-sand", index === 0 ? "aspect-[5/4]" : "aspect-[4/5]")}>
                <Photo
                  photo={dish.image}
                  sizes={index === 0 ? "(min-width: 768px) 48vw, 100vw" : "(min-width: 768px) 24vw, 100vw"}
                />
              </div>
              <h3 className="display-small mt-4">{dish.name}</h3>
              <p className="mt-1.5 max-w-[42ch] text-[0.9375rem]">{dish.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="menu" aria-labelledby="menu-title" className="-scroll-mt-8 bg-cream">
        <div className="shell section-y">
          <div className="grid gap-x-8 gap-y-4 md:grid-cols-12 md:items-end">
            <h2 id="menu-title" className="display-section md:col-span-7">
              The menu
            </h2>
            <p className="max-w-[44ch] md:col-span-5 lg:col-span-4 lg:col-start-9">
              Open a dish to see how it is made. Prices are in {site.commerce.currency}, before service and tax.
            </p>
          </div>
          <div className="mt-8">
            <MenuBrowser categories={menu} />
          </div>
        </div>
      </section>

      <section aria-labelledby="chef-title" className="on-dark bg-forest text-ivory">
        <div className="grid lg:grid-cols-2">
          <Parallax className="aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]">
            <Photo photo={chef.image} sizes="(min-width: 1024px) 50vw, 100vw" />
          </Parallax>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4.4vw,4.5rem)] py-16 lg:py-24">
            <blockquote className="font-display text-[2rem] leading-[1.15] font-medium md:text-[2.75rem]">
              &ldquo;{chef.quote}&rdquo;
            </blockquote>
            <h2 id="chef-title" className="mt-10 font-body text-base font-medium">
              {chef.name}, {chef.role.toLowerCase()}
            </h2>
            {chef.bio.map((paragraph) => (
              <p key={paragraph} className="measure mt-4 text-ivory/90">
                {paragraph}
              </p>
            ))}
            {site.isDemo && <p className="mt-6 text-sm text-sand">Demonstration profile.</p>}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="room-title"
        className="shell section-y grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:items-end"
      >
        <Reveal effect="wipe" className="relative aspect-[3/2] lg:col-span-7">
          <Photo photo={restaurant.images.room} sizes="(min-width: 1024px) 56vw, 100vw" />
        </Reveal>
        <div className="lg:col-span-4 lg:col-start-9">
          <Reveal effect="wipe" className="relative mb-10 aspect-[4/3] max-lg:hidden">
            <Photo photo={restaurant.images.night} sizes="32vw" />
          </Reveal>
          <h2 id="room-title" className="display-section">
            Green by day, amber by night
          </h2>
          <p className="mt-5">{restaurant.atmosphere}</p>
          <ButtonLink href="/experiences/sunset-table" variant="outline" className="mt-7">
            Dine on the beach instead
          </ButtonLink>
        </div>
      </section>

      <section id="table" aria-labelledby="table-title" className="border-t border-line">
        <div className="shell section-y grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="table-title" className="display-section">
              Request a table
            </h2>
            <p className="mt-4 max-w-[36ch]">
              Tell us about allergies here, and the kitchen will plan around them. For more than eight, please call.
            </p>
            <a href={site.contact.phoneHref} className="link-line mt-5 inline-block py-1.5 font-medium">
              {site.contact.phone}
            </a>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <InquiryForm
              form="dining"
              subject={`Table at ${restaurant.name}`}
              choiceLabel="Where would you like to sit?"
              choices={restaurant.request.places}
              times={restaurant.request.times}
              submitLabel="Prepare my request"
            />
          </div>
        </div>
      </section>
    </>
  );
}

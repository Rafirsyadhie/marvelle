import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { bookingCta } from "@/config/navigation";
import { site } from "@/config/site";
import { setting, story, sustainability, team } from "@/data/about";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "How a barn, a spring and a promise to a landowner became a small resort on the Bukit: the idea behind it, the way it is built and the people who run it.",
  path: "/about",
  image: story.images.hero,
});

function Paragraphs({ items, className }: { items: string[]; className?: string }) {
  return items.map((item) => (
    <p key={item} className={cn("measure mt-5", className)}>
      {item}
    </p>
  ));
}

export default function AboutPage() {
  const { images } = story;
  return (
    <>
      <PageHero title="Built around what was here" photo={images.hero} />

      <section aria-label="Philosophy" className="shell section-y grid gap-x-8 gap-y-10 lg:grid-cols-12">
        <p className="font-display text-[2rem] leading-[1.16] font-medium tracking-[-0.012em] md:text-[2.875rem] lg:col-span-10">
          {story.opening}
        </p>
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2 lg:col-span-8 lg:col-start-5">
          {story.philosophy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="concept-title" className="grid bg-cream lg:grid-cols-12">
        <Parallax className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[46rem]">
          <Photo photo={images.concept} sizes="(min-width: 1024px) 58vw, 100vw" />
        </Parallax>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4.4vw,4.5rem)] py-16 lg:col-span-5 lg:py-24">
          <h2 id="concept-title" className="display-section">
            A compound, not a building
          </h2>
          <Paragraphs items={story.concept} />
        </div>
      </section>

      <section aria-labelledby="architecture-title" className="shell section-y grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:self-end">
          <h2 id="architecture-title" className="display-section">
            No taller than a coconut palm
          </h2>
          <Paragraphs items={story.architecture} />
          <Reveal effect="wipe" className="mt-12 aspect-[4/5] w-3/5 max-lg:hidden">
            <Photo photo={images.detail} sizes="22vw" />
          </Reveal>
        </div>
        <Reveal effect="wipe" className="aspect-[4/5] lg:col-span-6 lg:col-start-7 lg:aspect-[3/4]">
          <Photo photo={images.architecture} sizes="(min-width: 1024px) 48vw, 100vw" />
        </Reveal>
      </section>

      <section aria-labelledby="team-title" className="border-t border-line">
        <div className="shell section-y">
          <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 id="team-title" className="display-section lg:col-span-6">
              Neighbours first, then a team
            </h2>
            <div className="lg:col-span-5 lg:col-start-8">
              {story.hospitality.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-14">
            {team.map((person) => (
              <li key={person.name} className="grid grid-cols-[2fr_3fr] items-center gap-x-6 lg:gap-x-8">
                <div className="relative aspect-square overflow-hidden bg-sand">
                  <Photo photo={person.image} sizes="(min-width: 768px) 30vw, 58vw" />
                </div>
                <div>
                  <h3 className="display-card">{person.name}</h3>
                  <p className="mt-1 text-sm text-taupe-text">{person.role}</p>
                  <p className="mt-3 text-[0.9375rem]">{person.note}</p>
                </div>
              </li>
            ))}
          </ul>
          {site.isDemo && (
            <p className="mt-10 text-sm text-taupe-text">Names and profiles are invented for this demonstration.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="care-title" className="on-dark bg-forest text-ivory">
        <div className="shell section-y grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="care-title" className="display-section max-w-[14ch]">
              What we take, and what goes back
            </h2>
            <Reveal effect="wipe" className="mt-10 aspect-[4/3] lg:aspect-[4/5] lg:w-4/5">
              <Photo photo={images.land} sizes="(min-width: 1024px) 32vw, 100vw" />
            </Reveal>
          </div>
          <dl className="self-end border-t border-line-light lg:col-span-6 lg:col-start-7">
            {sustainability.map((entry) => (
              <div
                key={entry.title}
                className="grid gap-x-8 gap-y-2 border-b border-line-light py-7 sm:grid-cols-[1fr_2.2fr] lg:py-9"
              >
                <dt className="display-card">{entry.title}</dt>
                <dd className="text-ivory/90">{entry.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="setting-title"
        className="shell section-y grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:items-center"
      >
        <Reveal effect="wipe" className="aspect-[4/5] lg:col-span-5">
          <Photo photo={images.coast} sizes="(min-width: 1024px) 40vw, 100vw" />
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="setting-title" className="display-section">
            {setting.title}
          </h2>
          <Paragraphs items={setting.text} />
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={bookingCta.href}>{bookingCta.label}</ButtonLink>
            <TextLink href="/experiences">What to do nearby</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}

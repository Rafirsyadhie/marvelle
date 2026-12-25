import { ExperienceCard } from "@/components/experiences/experience-card";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { experienceCategories, experiences } from "@/data/experiences";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Experiences",
  description:
    "Reef kayaks, dawn walks in the rice terraces, temples at dusk and tables for two on the sand. Days on and around the Bukit, arranged by the resort.",
  path: "/experiences",
  image: images.swing,
});

const anchor = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

/** The first card of a group is wide, the next ones are narrower and sit lower. */
const placements = [
  { cell: "sm:col-span-5", ratio: "aspect-[4/3]", sizes: "(min-width: 1024px) 40vw, (min-width: 640px) 58vw, 100vw" },
  {
    cell: "sm:col-span-3 sm:mt-24",
    ratio: "aspect-[4/3] sm:aspect-[3/4]",
    sizes: "(min-width: 1024px) 38vw, (min-width: 640px) 58vw, 100vw",
  },
  {
    cell: "sm:col-span-4 sm:col-start-2",
    ratio: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw",
  },
];

export default function ExperiencesPage() {
  const groups = experienceCategories
    .map((category) => ({ ...category, items: experiences.filter((entry) => entry.category === category.name) }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <PageHero
        title="Good reasons to leave the pool"
        text="Most days here begin early and end barefoot. Tell us what you like, and we will find the boat, the guide or the table."
        photo={images.swing}
        size="medium"
      />

      <nav aria-label="Kinds of experience" className="border-b border-line">
        <ul className="shell no-scrollbar flex gap-x-7 overflow-x-auto md:gap-x-9">
          {groups.map((group) => (
            <li key={group.name} className="shrink-0">
              <a
                href={`#${anchor(group.name)}`}
                className="flex min-h-14 items-center text-[0.9375rem] font-medium text-taupe-text transition-colors hover:text-forest"
              >
                {group.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell">
        {groups.map((group, groupIndex) => (
          <section
            key={group.name}
            id={anchor(group.name)}
            aria-labelledby={`${anchor(group.name)}-title`}
            className={cn(
              "grid gap-x-8 gap-y-10 py-16 md:py-24 lg:grid-cols-12",
              groupIndex > 0 && "border-t border-line",
            )}
          >
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 id={`${anchor(group.name)}-title`} className="display-section">
                  {group.name}
                </h2>
                <p className="mt-4 max-w-[34ch]">{group.note}</p>
              </div>
            </div>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-8 lg:col-span-8">
              {group.items.map((experience, index) => {
                const { cell, ratio, sizes } = placements[index % placements.length]!;
                // Groups with one entry give it the full width.
                const alone = group.items.length === 1;
                return (
                  <Reveal key={experience.slug} className={alone ? "sm:col-span-8" : cell}>
                    <ExperienceCard
                      experience={experience}
                      ratio={alone ? "aspect-[16/9]" : ratio}
                      sizes={alone ? "(min-width: 1024px) 62vw, 100vw" : sizes}
                    />
                  </Reveal>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="plan-title" className="on-dark bg-forest text-ivory">
        <div className="shell flex flex-col gap-x-12 gap-y-7 py-16 md:py-20 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="plan-title" className="display-section max-w-[20ch]">
            Something in mind that is not on the list?
          </h2>
          <div className="max-w-md">
            <p className="text-ivory/90">
              The team knows most of the island and nearly all of its boatmen. Ask, and we will tell you honestly
              whether it is worth the drive.
            </p>
            <ButtonLink href="/contact" variant="light" className="mt-6">
              Write to the team
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

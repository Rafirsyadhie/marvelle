import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperienceCard } from "@/components/experiences/experience-card";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageHero } from "@/components/layout/page-hero";
import { buttonClass, TextLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { experiences, getExperience, getRelatedExperiences } from "@/data/experiences";
import { pageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const experience = getExperience((await params).slug);
  if (!experience) return { title: "Experience not found", robots: { index: false } };
  return pageMetadata({
    title: experience.name,
    description: `${experience.summary} ${experience.duration}, from ${formatPrice(experience.price)} ${experience.priceUnit}.`,
    path: `/experiences/${experience.slug}`,
    image: experience.images[0],
  });
}

export default async function ExperiencePage({ params }: Props) {
  const experience = getExperience((await params).slug);
  if (!experience) notFound();

  const [cover, second, third] = experience.images;
  const facts = [
    { label: "Duration", value: experience.duration },
    { label: "Best for", value: experience.bestFor },
    { label: "When", value: experience.timing },
    { label: "Group", value: experience.groupSize },
    { label: "Price", value: `${formatPrice(experience.price)} ${experience.priceUnit}` },
  ];

  return (
    <>
      <PageHero title={experience.name} text={experience.summary} photo={cover!}>
        <a href="#ask" className={buttonClass({ variant: "light", className: "mt-6" })}>
          Ask for a date
        </a>
      </PageHero>

      <dl className="shell grid gap-x-8 border-b border-line py-4 sm:grid-cols-2 lg:grid-cols-5 lg:py-9">
        {facts.map((fact) => (
          <div key={fact.label} className="max-lg:flex max-lg:gap-4 max-lg:py-2.5">
            <dt className="text-sm text-taupe-text max-lg:w-20 max-lg:shrink-0 max-lg:leading-7">{fact.label}</dt>
            <dd className="font-medium lg:mt-1">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-label="About this experience" className="shell section-y grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {experience.description.map((paragraph, index) => (
            <p
              key={paragraph}
              className={
                index === 0
                  ? "font-display text-[1.625rem] leading-[1.35] font-medium md:text-[2rem] md:leading-[1.3]"
                  : "measure mt-7"
              }
            >
              {paragraph}
            </p>
          ))}
          <h2 className="display-card mt-14">What is arranged</h2>
          <ul className="mt-5 border-t border-line">
            {experience.highlights.map((highlight) => (
              <li key={highlight} className="border-b border-line py-3.5">
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-6 content-start gap-2.5 lg:col-span-5 lg:col-start-8">
          {second && (
            <Reveal effect="wipe" className="relative col-span-6 aspect-[4/5]">
              <Photo photo={second} sizes="(min-width: 1024px) 40vw, 100vw" />
            </Reveal>
          )}
          {third && (
            <Reveal effect="wipe" className="relative col-span-4 col-start-3 aspect-[4/3] lg:-mt-24 lg:-ml-24">
              <Photo photo={third} sizes="(min-width: 1024px) 30vw, 66vw" />
            </Reveal>
          )}
        </div>
      </section>

      <section id="ask" aria-labelledby="ask-title" className="-scroll-mt-8 bg-cream">
        <div className="shell section-y grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="ask-title" className="display-section">
              Ask for a date
            </h2>
            <p className="mt-4 max-w-[36ch]">
              Weather and tides have the last word. Give us a day, and we will suggest the right hour.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <InquiryForm
              form="experience"
              subject={`Experience request: ${experience.name}`}
              choiceLabel="Experience"
              choices={[experience.name]}
              submitLabel="Prepare my request"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="related-title" className="shell section-y">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="related-title" className="display-section">
            Goes well with
          </h2>
          <TextLink href="/experiences">All experiences</TextLink>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {getRelatedExperiences(experience.slug).map((related, index) => (
            <Reveal key={related.slug} delay={index * 0.07}>
              <ExperienceCard experience={related} sizes="(min-width: 768px) 32vw, 100vw" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

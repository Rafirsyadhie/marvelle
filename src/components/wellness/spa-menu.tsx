"use client";

import { useState, type ReactNode } from "react";
import type { Treatment, TreatmentCategory } from "@/types";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { spa, treatmentCategories } from "@/data/wellness";
import { cn, formatPrice } from "@/lib/utils";

type Pick = { choice: string };
type OnPick = (choice: string) => void;

const choiceName = (treatment: Treatment, minutes: number) => `${treatment.name}, ${minutes} minutes`;

/** Length and price of a treatment. Each row puts itself in the request form. */
function TreatmentTimes({ treatment, onPick, light }: { treatment: Treatment; onPick: OnPick; light?: boolean }) {
  return (
    <ul className={cn("mt-5 border-t", light ? "border-line-light" : "border-line")}>
      {treatment.options.map(({ minutes, price }) => (
        <li key={minutes} className={cn("border-b", light ? "border-line-light" : "border-line")}>
          <button
            type="button"
            onClick={() => onPick(choiceName(treatment, minutes))}
            className="group/time flex min-h-13 w-full items-center gap-5 text-left"
          >
            <span className="tabular-nums">{minutes} minutes</span>
            <span className="font-medium tabular-nums">{formatPrice(price)}</span>
            <span className="link-line ml-auto py-1 text-[0.9375rem] font-medium">
              Request<span className="sr-only"> {choiceName(treatment, minutes)}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Includes({ treatment, className }: { treatment: Treatment; className?: string }) {
  return <p className={cn("text-[0.9375rem]", className)}>With {listText(treatment.includes)}.</p>;
}

/** "foot wash, choice of oils and ginger tea" */
function listText(items: string[]): string {
  const words = items.map((item) => item.charAt(0).toLowerCase() + item.slice(1));
  return words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;
}

function CategoryHeading({ name }: { name: TreatmentCategory }) {
  const category = treatmentCategories.find((entry) => entry.name === name);
  return (
    <div className="grid gap-x-8 gap-y-4 md:grid-cols-12 md:items-end">
      <h2 className="display-section md:col-span-7">{plurals[name]}</h2>
      <p className="max-w-[40ch] md:col-span-5 lg:col-span-4 lg:col-start-9">{category?.note}</p>
    </div>
  );
}

const plurals: Record<TreatmentCategory, string> = { Massage: "Massage", Facial: "Facials", Ritual: "Rituals" };

/** The treatment list and the request form. They share the chosen treatment. `children` go between the two. */
export function SpaMenu({ treatments, children }: { treatments: Treatment[]; children?: ReactNode }) {
  const [picked, setPicked] = useState<Pick>();
  const of = (category: TreatmentCategory) => treatments.filter((treatment) => treatment.category === category);

  const pick: OnPick = (choice) => {
    setPicked({ choice });
    const form = document.getElementById("request");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    form?.focus({ preventScroll: true });
  };

  return (
    <>
      <section id="massage" aria-label="Massage" className="shell section-y">
        <CategoryHeading name="Massage" />
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {of("Massage").map((treatment, index) => (
            <Reveal key={treatment.id} delay={index * 0.07} className={cn(index % 3 === 1 && "md:mt-20")}>
              <article>
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Photo photo={treatment.image} sizes="(min-width: 768px) 32vw, 100vw" />
                </div>
                <h3 className="display-card mt-5">{treatment.name}</h3>
                <p className="mt-2.5">{treatment.summary}</p>
                <Includes treatment={treatment} className="mt-2.5 text-taupe-text" />
                <TreatmentTimes treatment={treatment} onPick={pick} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="facials" aria-label="Facials" className="bg-cream">
        <div className="shell section-y">
          <CategoryHeading name="Facial" />
          <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {of("Facial").map((treatment) => (
              <Reveal key={treatment.id}>
                <article className="grid gap-x-7 gap-y-5 sm:grid-cols-[5fr_6fr]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[3/4]">
                    <Photo photo={treatment.image} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 100vw" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="display-card">{treatment.name}</h3>
                    <p className="mt-2.5">{treatment.summary}</p>
                    <Includes treatment={treatment} className="mt-2.5 text-taupe-text" />
                    <div className="sm:mt-auto">
                      <TreatmentTimes treatment={treatment} onPick={pick} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="rituals" aria-label="Rituals" className="on-dark bg-forest text-ivory">
        <div className="shell section-y">
          <CategoryHeading name="Ritual" />
          <div className="mt-12 grid gap-y-16 lg:gap-y-24">
            {of("Ritual").map((treatment, index) => (
              <article key={treatment.id} className="grid gap-x-8 gap-y-7 lg:grid-cols-12 lg:items-center">
                <Reveal
                  effect="wipe"
                  className={cn("aspect-[3/2] lg:col-span-7", index % 2 === 1 && "lg:order-2 lg:col-start-6")}
                >
                  <Photo photo={treatment.image} sizes="(min-width: 1024px) 56vw, 100vw" />
                </Reveal>
                <div className={cn("lg:col-span-4", index % 2 === 0 ? "lg:col-start-9" : "lg:order-1")}>
                  <h3 className="display-card">{treatment.name}</h3>
                  <p className="mt-3">{treatment.summary}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-[0.9375rem] text-ivory/90 marker:text-sand">
                    {treatment.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <TreatmentTimes treatment={treatment} onPick={pick} light />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {children}

      <section
        id="request"
        tabIndex={-1}
        aria-labelledby="request-title"
        className="shell section-y grid -scroll-mt-8 gap-x-8 gap-y-10 outline-none lg:grid-cols-12"
      >
        <div className="lg:col-span-4">
          <h2 id="request-title" className="display-section">
            Request a treatment
          </h2>
          <p className="mt-4 max-w-[36ch]">
            {spa.hours}. {spa.lastBooking}. Please arrive fifteen minutes early for tea and a foot wash.
          </p>
          <p className="mt-4 max-w-[36ch]">Tell us about injuries, allergies or a pregnancy in the notes.</p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <InquiryForm
            form="wellness"
            subject={`Treatment at ${spa.name}`}
            choiceLabel="Treatment"
            choices={treatments.flatMap((treatment) =>
              treatment.options.map(({ minutes }) => choiceName(treatment, minutes)),
            )}
            picked={picked}
            times={spa.requestTimes}
            submitLabel="Prepare my request"
          />
        </div>
      </section>
    </>
  );
}

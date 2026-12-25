"use client";

import Link from "next/link";
import { useState } from "react";
import { home } from "@/data/home";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

/**
 * Four experiences share one full-width photograph. Pointing at a name, or
 * tabbing to it, wipes its picture in. On phones they become a swipeable row.
 */
export function ExperienceSwitcher() {
  const { title, items } = home.experiences;
  const [shown, setShown] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null });
  const show = (index: number) =>
    setShown((current) => (current.active === index ? current : { active: index, previous: current.active }));

  return (
    <section aria-labelledby="experiences-title" className="on-dark relative overflow-hidden bg-forest text-ivory">
      <div className="absolute inset-0 isolate hidden lg:block">
        {/* All four stay mounted, so each picture is ready before it is asked for. */}
        {items.map((item, index) => (
          <div
            key={item.name}
            aria-hidden={index !== shown.active}
            className={cn(
              "absolute inset-0",
              index === shown.active ? "z-2" : index === shown.previous ? "z-1" : "z-0",
              index === shown.active && shown.previous !== null && "animate-wipe-down",
            )}
          >
            <Photo photo={item.image} sizes="100vw" />
          </div>
        ))}
        <div className="absolute inset-0 z-3 bg-linear-to-t from-charcoal/90 via-charcoal/25 to-charcoal/55" />
      </div>

      <div className="relative flex flex-col justify-between gap-10 py-20 lg:min-h-[min(100svh,58rem)] lg:pt-28 lg:pb-14">
        <div className="shell">
          <h2 id="experiences-title" className="display-section">
            {title}
          </h2>
        </div>

        <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4.4vw,4.5rem)] scroll-px-[clamp(1.25rem,4.4vw,4.5rem)] lg:mx-auto lg:grid lg:w-full lg:max-w-[94rem] lg:grid-cols-4 lg:gap-8 lg:overflow-visible">
          {items.map((item, index) => (
            <li key={item.name} className="w-[78vw] max-w-sm shrink-0 snap-start lg:w-auto lg:max-w-none">
              <Link
                href={item.href}
                onPointerEnter={(event) => event.pointerType === "mouse" && show(index)}
                onFocus={() => show(index)}
                className="group block h-full"
              >
                <span className="relative mb-5 block aspect-[4/5] overflow-hidden bg-charcoal lg:hidden">
                  <Photo photo={item.image} sizes="78vw" />
                </span>
                <span className="relative hidden h-px bg-ivory/35 lg:block">
                  <span
                    className={cn(
                      "absolute inset-0 origin-left bg-ivory transition-transform duration-700 ease-out-soft",
                      index === shown.active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
                <span className="display-card mt-5 block">{item.name}</span>
                <span className="mt-2 block max-w-[30ch] text-ivory/90">{item.text}</span>
                <span className="link-line mt-4 inline-block py-1 font-medium">{item.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

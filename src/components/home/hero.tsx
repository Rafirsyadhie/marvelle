import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { home } from "@/data/home";
import { StaySearch } from "@/components/booking/stay-search";
import { HeroBackdrop } from "@/components/home/hero-backdrop";
import { ButtonLink } from "@/components/ui/button";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const { title, text, image, mobileImage } = home.hero;
  const wide = getImageProps({
    src: image.src,
    alt: image.alt,
    width: 2400,
    height: 1600,
    sizes: "100vw",
    quality: 80,
  }).props;
  const tall = getImageProps({
    src: mobileImage.src,
    alt: image.alt,
    width: 1200,
    height: 1800,
    sizes: "100vw",
    quality: 80,
  }).props;

  return (
    <section aria-label="Welcome" className="flex flex-col bg-forest md:h-svh md:min-h-[42rem]">
      <div className="on-dark relative flex min-h-[calc(100svh-1px)] flex-1 flex-col justify-end overflow-hidden text-ivory md:min-h-0">
        <HeroBackdrop>
          <picture>
            <source media="(max-width: 767px)" srcSet={tall.srcSet} sizes="100vw" />
            {/* The first thing painted: eager, high priority, never lazy. */}
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img
              {...wide}
              loading="eager"
              fetchPriority="high"
              className="animate-hero-settle absolute inset-0 size-full object-cover object-[50%_60%] md:object-bottom"
            />
          </picture>
        </HeroBackdrop>
        {/* Shade under the navigation and the headline only. The middle of the picture stays clear. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-charcoal/65 to-transparent" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 hidden h-[54%] bg-linear-to-t from-charcoal/80 via-charcoal/40 to-transparent md:block"
        />

        <div className="relative bg-linear-to-t from-charcoal/85 via-charcoal/55 to-transparent pt-24 pb-10 md:bg-none md:pt-32 md:pb-12">
          <div className="shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h1 className="display-hero">
              {title.map((line, index) => (
                <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                  <span className="animate-line-rise block" style={delay(250 + index * 130)}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <div className="animate-soft-in max-w-md shrink-0 lg:pb-2" style={delay(750)}>
              <p className="lede max-w-sm">{text}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="#resort" variant="light" className="max-sm:px-4! max-sm:text-sm!">
                  Explore the Resort
                </ButtonLink>
                <ButtonLink href="/accommodation" variant="outline-light" className="max-sm:px-4! max-sm:text-sm!">
                  Discover Our Rooms
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#resort"
          aria-label="Scroll to the introduction"
          className="absolute right-[clamp(1.25rem,4.4vw,4.5rem)] bottom-1/2 hidden h-28 w-11 translate-y-1/2 justify-center lg:flex"
        >
          <span className="relative block h-full w-px overflow-hidden bg-ivory/30">
            <span className="absolute inset-0 bg-ivory [animation:scroll-cue_2.6s_var(--ease-in-out-soft)_4]" />
          </span>
        </a>
      </div>

      <div className="bg-ivory">
        <div className="shell py-5">
          <StaySearch />
        </div>
      </div>
    </section>
  );
}

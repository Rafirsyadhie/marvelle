import { home } from "@/data/home";
import { treatments } from "@/data/wellness";
import { ButtonLink } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";

export function WellnessPreview() {
  const { title, text, treatmentIds, image } = home.wellness;
  const selection = treatmentIds.flatMap((id) => treatments.find((treatment) => treatment.id === id) ?? []);

  return (
    <section aria-labelledby="wellness-title" className="on-dark relative overflow-hidden bg-charcoal text-ivory">
      <Parallax className="aspect-[4/3] md:absolute! md:inset-0 md:aspect-auto" strength={5}>
        <Photo photo={image} sizes="100vw" />
      </Parallax>
      {/* The left of the photograph is already dark. This keeps it so at every crop. */}
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-linear-to-r from-charcoal/95 via-charcoal/70 to-transparent md:block"
      />
      <div className="shell relative flex items-center py-16 md:min-h-[min(100svh,56rem)] md:py-24">
        <Reveal className="max-w-xl">
          <h2 id="wellness-title" className="display-section">
            {title}
          </h2>
          <p className="lede mt-5 text-ivory/90">{text}</p>
          <ul className="mt-9 border-t border-line-light">
            {selection.map((treatment) => (
              <li key={treatment.id} className="grid grid-cols-[1fr_auto] gap-x-8 border-b border-line-light py-5">
                <h3 className="display-small">{treatment.name}</h3>
                <p className="text-sm leading-7">
                  {treatment.options.map((option) => option.minutes).join(" or ")} minutes
                </p>
                <p className="mt-1 max-w-[44ch] text-[0.9375rem] text-ivory/85">{treatment.summary}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/wellness" variant="light" className="mt-9">
            See all treatments
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

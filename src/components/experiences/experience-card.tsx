import Link from "next/link";
import type { Experience } from "@/types";
import { Photo } from "@/components/ui/photo";
import { cn, formatPrice } from "@/lib/utils";

type ExperienceCardProps = {
  experience: Experience;
  sizes: string;
  ratio?: string;
  headingLevel?: 2 | 3;
};

export function ExperienceCard({ experience, sizes, ratio = "aspect-[4/3]", headingLevel = 3 }: ExperienceCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group relative">
      <div className={cn("relative overflow-hidden bg-sand", ratio)}>
        <Photo photo={experience.images[0]!} sizes={sizes} className="photo-zoom" />
      </div>
      <Heading className="display-card mt-5">
        <Link href={`/experiences/${experience.slug}`} className="after:absolute after:inset-0">
          {experience.name}
        </Link>
      </Heading>
      <p className="mt-2 max-w-[46ch]">{experience.summary}</p>
      <p className="mt-3 text-sm text-taupe-text">
        {experience.duration}, {formatPrice(experience.price)} {experience.priceUnit}
      </p>
    </article>
  );
}

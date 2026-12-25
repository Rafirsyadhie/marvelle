import type { ReactNode } from "react";
import type { Photo as PhotoData } from "@/types";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  text?: string;
  photo: PhotoData;
  /** "tall" for pages about one place, "medium" for directories. */
  size?: "tall" | "medium";
  children?: ReactNode;
};

/** Full-width photograph with the page title on its lower edge. The header lies over it. */
export function PageHero({ title, text, photo, size = "tall", children }: PageHeroProps) {
  return (
    <header
      className={cn(
        "on-dark relative flex flex-col justify-end overflow-hidden bg-forest text-ivory",
        size === "tall" ? "min-h-[min(88svh,60rem)]" : "min-h-[min(68svh,46rem)]",
      )}
    >
      <div className="animate-hero-settle absolute inset-0">
        <Photo photo={photo} sizes="100vw" priority quality={80} />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-52 bg-linear-to-b from-charcoal/75 to-transparent" />
      <div className="relative bg-linear-to-t from-charcoal/85 via-charcoal/50 to-transparent pt-32 pb-10 md:pt-40 md:pb-14">
        <div className="shell flex flex-col gap-x-12 gap-y-5 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display-page max-w-[16ch]">{title}</h1>
          {(text || children) && (
            <div className="max-w-md lg:pb-1.5">
              {text && <p className="lede">{text}</p>}
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

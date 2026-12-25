"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo as PhotoData } from "@/types";
import { Emblem } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

type PhotoProps = {
  photo: PhotoData;
  /** How wide the picture is shown, for the browser's choice of file. */
  sizes: string;
  className?: string;
  /** For the first picture on a page: loads at once, at high priority. */
  priority?: boolean;
  /** Set when text next to the picture already says what it shows. */
  decorative?: boolean;
  quality?: 70 | 80;
};

/**
 * Fills its nearest positioned parent, so the parent sets the crop.
 * If the file cannot load, a quiet branded panel takes its place.
 */
export function Photo({ photo, sizes, className, priority = false, decorative = false, quality = 70 }: PhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === photo.src) {
    return (
      <div
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : photo.alt}
        className={cn("absolute inset-0 grid place-items-center bg-sand text-forest/45", className)}
      >
        <Emblem className="w-24 max-w-1/3" />
      </div>
    );
  }

  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      quality={quality}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailedSrc(photo.src)}
      style={photo.position ? { objectPosition: photo.position } : undefined}
      className={cn("object-cover", className)}
    />
  );
}

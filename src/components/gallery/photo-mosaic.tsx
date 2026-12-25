"use client";

import { useCallback, useState } from "react";
import type { Photo as PhotoData } from "@/types";
import { Lightbox } from "@/components/gallery/lightbox";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

const lead = { cell: "col-span-2 md:col-span-7 md:row-span-2 aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" };
const wide = { cell: "col-span-2 md:col-span-5 aspect-[2/1] md:aspect-auto", sizes: "(min-width: 768px) 42vw, 100vw" };
const small = { cell: "md:col-span-5 aspect-[4/3] md:aspect-auto", sizes: "(min-width: 768px) 42vw, 50vw" };

/** Cells by number of pictures. The first picture always leads. */
const layouts = [[lead], [lead, wide], [lead, small, small]];

/** Photographs of one place. Each opens the full-screen viewer. */
export function PhotoMosaic({ photos }: { photos: PhotoData[] }) {
  const cells = layouts[Math.min(photos.length, layouts.length) - 1] ?? [];
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const changeIndex = useCallback((index: number | null) => setOpenIndex(index), []);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-12">
        {photos.slice(0, cells.length).map((photo, index) => (
          <li key={photo.src} className={cn("relative", cells[index]!.cell)}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photograph: ${photo.alt}`}
              className="group absolute inset-0 overflow-hidden bg-sand"
            >
              <Photo photo={photo} sizes={cells[index]!.sizes} className="photo-zoom" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} index={openIndex} onIndexChange={changeIndex} />
    </>
  );
}

"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import type { GalleryCategory, GalleryItem } from "@/types";
import { Lightbox } from "@/components/gallery/lightbox";
import { FilterChips } from "@/components/ui/filter-chips";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

type GalleryGridProps = {
  items: GalleryItem[];
  categories: GalleryCategory[];
  /** Show at most this many per category, for a preview. */
  limit?: number;
  /** "large" shows fewer, bigger columns. */
  size?: "small" | "large";
};

type Filter = "All" | GalleryCategory;

/** Masonry of photographs with a category filter and a full-screen viewer. */
export function GalleryGrid({ items, categories, limit, size = "small" }: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const visible = items.filter((item) => filter === "All" || item.category === filter).slice(0, limit);
  const changeIndex = useCallback((index: number | null) => setOpenIndex(index), []);

  return (
    <div>
      <FilterChips label="Filter photographs" options={["All", ...categories]} value={filter} onChange={setFilter} />
      <p className="sr-only" role="status">
        {visible.length} photographs shown
      </p>
      <ul
        key={filter}
        className={cn("mt-8 columns-2 gap-2.5 md:gap-4", size === "large" ? "lg:columns-3" : "lg:columns-4")}
      >
        {visible.map((item, index) => (
          <motion.li
            key={item.photo.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.04, ease: "easeOut" }}
            className="mb-2.5 break-inside-avoid md:mb-4"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photograph: ${item.photo.alt}`}
              className="group block w-full"
            >
              <span
                className={cn(
                  "relative block overflow-hidden bg-sand",
                  item.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]",
                )}
              >
                <Photo
                  photo={item.photo}
                  sizes={size === "large" ? "(min-width: 1024px) 32vw, 48vw" : "(min-width: 1024px) 24vw, 48vw"}
                  className="photo-zoom"
                />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
      <Lightbox photos={visible.map((item) => item.photo)} index={openIndex} onIndexChange={changeIndex} />
    </div>
  );
}

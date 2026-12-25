"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Photo } from "@/types";
import { Dialog } from "@/components/ui/dialog";

type LightboxProps = {
  photos: Photo[];
  /** Position of the open picture, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

const controlStyle =
  "grid size-12 place-items-center rounded-full border border-ivory/40 text-ivory transition-colors hover:bg-ivory hover:text-charcoal";

/** Full-screen viewer. Arrow keys, Home, End, swipe and buttons move through the pictures; Escape closes. */
export function Lightbox({ photos, index, onIndexChange }: LightboxProps) {
  const isOpen = index !== null;
  const [direction, setDirection] = useState(1);
  const count = photos.length;

  const go = (step: number) => {
    if (index === null || count < 2) return;
    setDirection(step);
    onIndexChange((index + step + count) % count);
  };

  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      setDirection(target < index ? -1 : 1);
      onIndexChange((target + count) % count);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, count, onIndexChange]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
  };

  const photo = index === null ? undefined : photos[index];
  const neighbours =
    index === null || count < 2 ? [] : [photos[(index + 1) % count]!, photos[(index - 1 + count) % count]!];

  return (
    <Dialog
      open={isOpen}
      onClose={() => onIndexChange(null)}
      label="Photograph viewer"
      className="on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-charcoal text-ivory"
    >
      <div className="flex h-full flex-col">
        <div className="shell flex h-18 shrink-0 items-center justify-between">
          <p className="text-sm tabular-nums" aria-live="polite">
            {index === null ? "" : `${index + 1} of ${count}`}
          </p>
          <button type="button" aria-label="Close viewer" onClick={() => onIndexChange(null)} className={controlStyle}>
            <X aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <AnimatePresence initial={false} custom={direction}>
            {photo && (
              <motion.div
                key={photo.src}
                custom={direction}
                variants={{
                  enter: (side: number) => ({ opacity: 0, x: side * 60 }),
                  rest: { opacity: 1, x: 0 },
                  leave: (side: number) => ({ opacity: 0, x: side * -60 }),
                }}
                initial="enter"
                animate="rest"
                exit="leave"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                dragMomentum={false}
                onDragEnd={onDragEnd}
                className="absolute inset-x-4 inset-y-0 cursor-grab touch-pan-y active:cursor-grabbing md:inset-x-24"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  quality={80}
                  draggable={false}
                  loading="eager"
                  className="pointer-events-none object-contain select-none"
                />
              </motion.div>
            )}
          </AnimatePresence>
          {/* Keeps the next and previous pictures ready. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-0">
            {neighbours.map((neighbour) => (
              <Image
                key={neighbour.src}
                src={neighbour.src}
                alt=""
                fill
                sizes="100vw"
                quality={80}
                loading="eager"
                className="object-contain"
              />
            ))}
          </div>
        </div>

        <div className="shell flex min-h-24 shrink-0 items-center justify-between gap-6 py-4">
          <p className="max-w-[60ch] text-[0.9375rem] text-ivory/90">{photo?.alt}</p>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => go(-1)}
              disabled={count < 2}
              className={controlStyle}
            >
              <ArrowLeft aria-hidden className="size-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => go(1)}
              disabled={count < 2}
              className={controlStyle}
            >
              <ArrowRight aria-hidden className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

import Link from "next/link";
import type { Room } from "@/types";
import { RoomSpecs } from "@/components/accommodation/room-specs";
import { Photo } from "@/components/ui/photo";
import { cn, formatPrice } from "@/lib/utils";

type RoomCardProps = {
  room: Room;
  sizes: string;
  /** Aspect ratio class for the photograph. */
  ratio?: string;
  headingLevel?: 2 | 3;
};

export function RoomCard({ room, sizes, ratio = "aspect-[4/3]", headingLevel = 3 }: RoomCardProps) {
  const Heading = `h${headingLevel}` as const;
  const href = `/accommodation/${room.slug}`;

  return (
    <article className="group relative">
      <div className={cn("relative overflow-hidden bg-sand", ratio)}>
        <Photo photo={room.images[0]!} sizes={sizes} className="photo-zoom" />
      </div>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading className="display-card">
          {/* The title link covers the card, so the photograph is clickable too. */}
          <Link href={href} className="after:absolute after:inset-0">
            {room.name}
          </Link>
        </Heading>
        <p className="text-sm text-taupe-text">
          From <span className="text-base font-medium text-charcoal">{formatPrice(room.price)}</span> per night
        </p>
      </div>
      <p className="measure mt-2.5">{room.summary}</p>
      <RoomSpecs room={room} className="mt-4" />
      <Link
        href={href}
        aria-label={`Explore room: ${room.name}`}
        className="link-line relative z-10 mt-4 inline-block py-1.5 font-medium"
      >
        Explore room
      </Link>
    </article>
  );
}

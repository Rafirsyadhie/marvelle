import Link from "next/link";
import type { Room } from "@/types";
import { amenityLabels } from "@/data/accommodations";
import { RoomSpecs } from "@/components/accommodation/room-specs";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { formatPrice } from "@/lib/utils";

/** One room in the directory: three photographs beside its facts, price and booking link. */
export function RoomListItem({ room, priority = false }: { room: Room; priority?: boolean }) {
  const href = `/accommodation/${room.slug}`;
  const [main, ...details] = room.images;

  return (
    <article className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
      <Link href={href} tabIndex={-1} aria-hidden className="group grid grid-cols-3 gap-2.5 lg:col-span-7">
        <span className="relative col-span-3 block aspect-[4/3] overflow-hidden bg-sand sm:col-span-2 sm:aspect-auto">
          <Photo
            photo={main!}
            sizes="(min-width: 1024px) 37vw, (min-width: 640px) 64vw, 100vw"
            priority={priority}
            className="photo-zoom"
            decorative
          />
        </span>
        <span className="hidden gap-2.5 sm:grid">
          {details.slice(0, 2).map((photo) => (
            <span key={photo.src} className="relative block aspect-[4/3.9] overflow-hidden bg-sand">
              <Photo photo={photo} sizes="(min-width: 1024px) 18vw, 32vw" decorative />
            </span>
          ))}
        </span>
      </Link>

      <div className="flex flex-col lg:col-span-5 lg:pl-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="display-card">
            <Link href={href} className="link-draw pb-0.5">
              {room.name}
            </Link>
          </h2>
          <p className="text-sm text-taupe-text">
            <span className="text-base font-medium text-charcoal">{formatPrice(room.price)}</span> per night
          </p>
        </div>
        <p className="mt-3 max-w-[52ch]">{room.summary}</p>
        <RoomSpecs room={room} className="mt-5" />
        <ul className="mt-5 grid gap-x-6 border-t border-line pt-4 text-[0.9375rem] sm:grid-cols-2">
          {room.amenities.slice(0, 6).map((amenity) => (
            <li key={amenity} className="py-1">
              {amenityLabels[amenity]}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-auto lg:pt-6">
          <ButtonLink href={`/booking?room=${room.slug}`} aria-label={`Book this room: ${room.name}`}>
            Book this room
          </ButtonLink>
          <Link href={href} aria-label={`Explore room: ${room.name}`} className="link-line py-1.5 font-medium">
            Explore room
          </Link>
        </div>
      </div>
    </article>
  );
}

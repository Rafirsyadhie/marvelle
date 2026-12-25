import { rooms } from "@/data/accommodations";
import { RoomCard } from "@/components/accommodation/room-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Two rows that lean in opposite directions. The wide picture goes to the
 * quieter room in the first row and to the largest house in the second.
 */
const placements = [
  { cell: "md:col-span-7", ratio: "aspect-[4/3] md:aspect-[7/5]", sizes: "(min-width: 768px) 55vw, 100vw" },
  { cell: "md:col-span-5 md:mt-28", ratio: "aspect-[4/3] md:aspect-[4/5]", sizes: "(min-width: 768px) 66vw, 100vw" },
  { cell: "md:col-span-5", ratio: "aspect-[4/3] md:aspect-[4/5]", sizes: "(min-width: 768px) 66vw, 100vw" },
  { cell: "md:col-span-7 md:mt-28", ratio: "aspect-[4/3] md:aspect-[7/5]", sizes: "(min-width: 768px) 55vw, 100vw" },
];

export function FeaturedStays() {
  const featured = rooms.filter((room) => room.featured).slice(0, placements.length);

  return (
    <section aria-labelledby="stays-title" className="shell pb-[clamp(4.5rem,9.5vw,9.5rem)]">
      <Reveal contentClassName="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <h2 id="stays-title" className="display-section max-w-[16ch]">
          Rooms with one wall open to the garden or the sea
        </h2>
        <ButtonLink href="/accommodation" variant="outline" className="self-start md:self-auto">
          View all accommodation
        </ButtonLink>
      </Reveal>
      <div className="mt-12 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-12 md:gap-y-12">
        {featured.map((room, index) => {
          const { cell, ratio, sizes } = placements[index]!;
          return (
            <Reveal key={room.slug} className={cn(cell)}>
              <RoomCard room={room} ratio={ratio} sizes={sizes} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

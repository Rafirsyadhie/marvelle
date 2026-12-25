import { BedDouble, Ruler, Users } from "lucide-react";
import type { Room } from "@/types";
import { cn } from "@/lib/utils";

/** Guests, beds and size on one line. */
export function RoomSpecs({ room, className }: { room: Room; className?: string }) {
  const specs = [
    { icon: Users, label: "Sleeps", value: `Up to ${room.maxGuests} guests` },
    { icon: BedDouble, label: "Beds", value: room.beds },
    { icon: Ruler, label: "Size", value: `${room.size} m²` },
  ];
  return (
    <dl className={cn("flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe-text", className)}>
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-2">
          <dt>
            <Icon aria-hidden className="size-4 text-forest" strokeWidth={1.5} />
            <span className="sr-only">{label}</span>
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

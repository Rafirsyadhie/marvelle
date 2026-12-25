import {
  AirVent,
  Baby,
  Bath,
  BellRing,
  Car,
  Coffee,
  CookingPot,
  Croissant,
  Lamp,
  Refrigerator,
  ShowerHead,
  Sofa,
  Trees,
  Waves,
  WavesLadder,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { AmenityKey } from "@/types";
import { amenityLabels } from "@/data/accommodations";

const icons: Record<AmenityKey, LucideIcon> = {
  wifi: Wifi,
  breakfast: Croissant,
  pool: WavesLadder,
  oceanView: Waves,
  garden: Trees,
  bathtub: Bath,
  outdoorShower: ShowerHead,
  terrace: Sofa,
  butler: BellRing,
  kitchen: CookingPot,
  airConditioning: AirVent,
  minibar: Refrigerator,
  coffee: Coffee,
  workspace: Lamp,
  family: Baby,
  transfer: Car,
};

export function AmenityList({ amenities }: { amenities: AmenityKey[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {amenities.map((amenity) => {
        const Icon = icons[amenity];
        return (
          <li key={amenity} className="flex items-center gap-4 border-b border-line py-3.5">
            <Icon aria-hidden className="size-5 shrink-0 text-forest" strokeWidth={1.4} />
            {amenityLabels[amenity]}
          </li>
        );
      })}
    </ul>
  );
}

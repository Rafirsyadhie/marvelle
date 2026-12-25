"use client";

import { useState } from "react";
import { BALI_PATHS } from "@/components/brand/bali-path";
import { site } from "@/config/site";
import { Photo } from "@/components/ui/photo";
import { locationCopy, nearby } from "@/data/location";
import { cn } from "@/lib/utils";

/** Drawn map of the island with a numbered list. Pointing at a place marks it on both sides. Without a pin, a photograph. */
export function IslandMap() {
  const [active, setActive] = useState<number | null>(null);
  const { mapPin, region } = site.location;

  return (
    <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:items-end">
      {mapPin ? (
        // On phones the map is larger than the screen and shows the south, so the numbers stay readable.
        <div className="-mx-[clamp(1.25rem,4.4vw,4.5rem)] overflow-hidden md:mx-0 lg:col-span-8">
          <svg
            viewBox="0 0 800 509"
            className="h-auto w-[190%] max-w-none -translate-x-[37%] md:w-full md:translate-x-0"
            role="img"
            aria-label={`Illustrated map of Bali. ${site.shortName} is on the ${region.split(",")[0]} in the far south, with ${nearby.length} places nearby.`}
          >
            <g className="fill-sand/55 stroke-taupe" strokeWidth="1" strokeLinejoin="round">
              {BALI_PATHS.map((path) => (
                <path key={path.slice(0, 24)} d={path} />
              ))}
            </g>
            {nearby.map((place, index) => (
              <g key={place.name}>
                <line
                  x1={mapPin.x}
                  y1={mapPin.y}
                  x2={place.x}
                  y2={place.y}
                  className={cn(
                    "stroke-forest transition-opacity duration-300",
                    active === index ? "opacity-100" : "opacity-0",
                  )}
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <circle
                  cx={place.x}
                  cy={place.y}
                  r="11"
                  className={cn(
                    "stroke-forest transition-colors duration-300",
                    active === index ? "fill-forest" : "fill-ivory",
                  )}
                  strokeWidth="1.2"
                />
                <text
                  x={place.x}
                  y={place.y + 4.4}
                  textAnchor="middle"
                  className={cn(
                    "font-body text-[12.5px] font-semibold transition-colors duration-300",
                    active === index ? "fill-ivory" : "fill-forest",
                  )}
                >
                  {index + 1}
                </text>
              </g>
            ))}
            {/* The resort: one leaf of the emblem, standing on its point. */}
            <g transform={`translate(${mapPin.x + 12} ${mapPin.y - 4})`} className="fill-forest">
              <path d="M0 0C-8 -12 -8 -27 0 -41C8 -27 8 -12 0 0Z" />
              <text x="-15" y="-15" textAnchor="end" className="font-display text-[25px] font-semibold">
                {site.shortName}
              </text>
            </g>
          </svg>
        </div>
      ) : (
        <div className="relative aspect-[3/2] lg:col-span-8">
          <Photo photo={locationCopy.image} sizes="(min-width: 1024px) 64vw, 100vw" />
        </div>
      )}

      <ol className="border-t border-line lg:col-span-4">
        {nearby.map((place, index) => (
          <li
            key={place.name}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() => setActive(null)}
            className="flex items-baseline gap-4 border-b border-line py-3.5"
          >
            {mapPin && (
              <span aria-hidden className="w-4 shrink-0 text-sm font-semibold text-forest tabular-nums">
                {index + 1}
              </span>
            )}
            <span className="flex flex-1 flex-wrap justify-between gap-x-4">
              <span className="font-medium">{place.name}</span>
              <span className="text-sm leading-7 text-taupe-text">{place.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

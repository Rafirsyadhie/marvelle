"use client";

import { useState } from "react";
import type { MenuCategory } from "@/types";
import { Accordion } from "@/components/ui/accordion";
import { FilterChips } from "@/components/ui/filter-chips";
import { formatPrice } from "@/lib/utils";

/** The menu, one course at a time. Each dish opens to show how it is made. */
export function MenuBrowser({ categories }: { categories: MenuCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]!.id);
  const active = categories.find((category) => category.id === activeId) ?? categories[0]!;

  return (
    <div>
      <FilterChips
        label="Menu sections"
        options={categories.map((category) => category.id)}
        value={activeId}
        onChange={setActiveId}
        format={(id) => categories.find((category) => category.id === id)?.name ?? id}
      />
      <div className="mt-10 grid gap-x-8 gap-y-6 lg:min-h-[22rem] lg:grid-cols-12" aria-live="polite">
        <div className="lg:col-span-4">
          <h3 className="display-card">{active.name}</h3>
          <p className="mt-2 max-w-[30ch] text-taupe-text">{active.note}</p>
        </div>
        <Accordion
          key={active.id}
          headingLevel={4}
          className="lg:col-span-8"
          items={active.items.map((dish) => ({
            id: dish.name.toLowerCase().replace(/[^a-z]+/g, "-"),
            title: (
              <span className="flex items-baseline justify-between gap-6">
                <span>
                  <span className="display-small block">{dish.name}</span>
                  <span className="mt-1 block font-normal text-taupe-text">{dish.description}</span>
                </span>
                <span className="tabular-nums">{formatPrice(dish.price)}</span>
              </span>
            ),
            content: (
              <div className="max-w-[52ch] pr-10">
                <p>{dish.detail}</p>
                {dish.tags.length > 0 && <p className="mt-2 text-sm text-taupe-text">{dish.tags.join(", ")}</p>}
              </div>
            ),
          }))}
        />
      </div>
    </div>
  );
}

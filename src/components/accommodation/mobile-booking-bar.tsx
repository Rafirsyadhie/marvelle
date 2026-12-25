"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

/** Price and booking link at the bottom of the screen on phones, while the booking card is out of view. */
export function MobileBookingBar({ price }: { price: number }) {
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const card = document.getElementById("book");
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => setCardVisible(entry?.isIntersecting ?? false));
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-bottom-bar
      inert={cardVisible}
      className={cn(
        "print-hidden fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory transition-transform duration-300 ease-out-soft lg:hidden",
        cardVisible && "translate-y-full",
      )}
    >
      <div className="shell flex items-center justify-between gap-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <p className="text-sm text-taupe-text">
          <span className="block text-lg leading-tight font-medium text-charcoal">{formatPrice(price)}</span> per night
        </p>
        <a href="#book" className={buttonClass({ size: "sm" })}>
          Choose dates
        </a>
      </div>
    </div>
  );
}

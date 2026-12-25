"use client";

import { ArrowUp } from "lucide-react";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const visible = useScrolledPast(1.5, "screens");

  return (
    <button
      type="button"
      aria-label="Back to top"
      inert={!visible}
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={cn(
        "print-hidden fixed right-4 bottom-[calc(1rem+var(--bottom-bar,0px))] z-30 grid size-12 place-items-center rounded-full border border-line bg-ivory text-forest shadow-panel transition-[opacity,translate,visibility,color,background-color] duration-300 ease-out-soft hover:bg-forest hover:text-ivory md:right-8 md:bottom-8",
        !visible && "invisible translate-y-3 opacity-0",
      )}
    >
      <ArrowUp aria-hidden className="size-5" strokeWidth={1.5} />
    </button>
  );
}

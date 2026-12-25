"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode };

/** One open panel at a time. Closed panels leave the tab order. */
export function Accordion({
  items,
  className,
  headingLevel = 3,
  defaultOpen = null,
}: {
  items: AccordionItem[];
  className?: string;
  headingLevel?: 3 | 4;
  defaultOpen?: string | null;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen);
  const baseId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item) => {
        const isOpen = item.id === openId;
        const panelId = `${baseId}-${item.id}`;
        return (
          <div key={item.id} className="border-b border-line">
            <Heading className="font-body text-base font-medium">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left transition-colors hover:text-forest"
              >
                <span className="min-w-0 flex-1">{item.title}</span>
                {isOpen ? (
                  <Minus aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
                ) : (
                  <Plus aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
                )}
              </button>
            </Heading>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

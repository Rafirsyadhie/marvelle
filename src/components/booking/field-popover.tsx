"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

type FieldPopoverProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Edge of the field the panel lines up with on wide screens. */
  align?: "left" | "right";
  children: ReactNode;
};

/** A panel under its field on wide screens, a sheet from the bottom edge on phones. */
export function FieldPopover({ open, onClose, title, align = "left", children }: FieldPopoverProps) {
  const isWide = useMediaQuery("(min-width: 768px)");
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);

  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    if (!open || !isWide) return;
    const node = panel.current;
    node?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (!node?.contains(document.activeElement))
      node?.querySelector<HTMLElement>("button:not(:disabled)")?.focus({ preventScroll: true });

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!node?.contains(target) && !target.closest("[data-popover-trigger]")) close.current();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close.current();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, isWide]);

  if (!isWide) {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        label={title}
        className="on-light dialog-from-bottom fixed inset-x-0 top-auto bottom-0 m-0 max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain bg-ivory text-charcoal"
      >
        <div className="flex items-center justify-between border-b border-line py-2 pr-2 pl-5">
          <p className="display-small">{title}</p>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 place-items-center">
            <X aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </div>
        <div className="px-4 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">{open && children}</div>
      </Dialog>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-label={title}
          initial={{ opacity: 0, transform: "translateY(-8px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          exit={{ opacity: 0, transform: "translateY(-6px)", transition: { duration: 0.14 } }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onBlur={(event) => {
            const next = event.relatedTarget as Element | null;
            if (next && !event.currentTarget.contains(next) && !next.closest("[data-popover-trigger]")) onClose();
          }}
          className={cn(
            "on-light absolute top-[calc(100%+0.5rem)] z-30 border border-line bg-ivory p-6 text-charcoal shadow-panel",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

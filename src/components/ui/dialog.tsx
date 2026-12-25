"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  /** Read out when the dialog opens. */
  label: string;
  className?: string;
  children: ReactNode;
};

/**
 * Modal on the native <dialog> element, which already traps focus, closes on
 * Escape, returns focus to the trigger and hides the page from assistive tech.
 */
export function Dialog({ open, onClose, label, className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const { style } = document.documentElement;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const previous = { overflow: style.overflow, paddingRight: style.paddingRight };
    style.overflow = "hidden";
    if (gap > 0) style.paddingRight = `${gap}px`;
    return () => {
      style.overflow = previous.overflow;
      style.paddingRight = previous.paddingRight;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className={cn("dialog-motion", className)}
    >
      {children}
    </dialog>
  );
}

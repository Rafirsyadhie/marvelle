"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (value) => setVisible(value > window.innerHeight * 1.5));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => {
            window.scrollTo({ top: 0 });
            document.getElementById("main")?.focus({ preventScroll: true });
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="print-hidden fixed right-4 bottom-[calc(1rem+var(--bottom-bar,0px))] z-30 grid size-12 place-items-center rounded-full border border-line bg-ivory text-forest shadow-panel transition-colors hover:bg-forest hover:text-ivory md:right-8 md:bottom-8"
        >
          <ArrowUp aria-hidden className="size-5" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

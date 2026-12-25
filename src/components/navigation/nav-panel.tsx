"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { NavItem } from "@/types";
import { Photo } from "@/components/ui/photo";

/** Desktop dropdown: links on the left, a picture of the one under the pointer on the right. */
export function NavPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const links = item.links ?? [];
  const [preview, setPreview] = useState(item.image ?? links[0]?.image);

  return (
    <div className="shell grid grid-cols-12 gap-8 py-10">
      <ul className="col-span-7 grid grid-cols-2 content-start gap-x-8">
        {links.map((link) => (
          <li key={link.href + link.label} className="border-b border-line">
            <Link
              href={link.href}
              onClick={onNavigate}
              onPointerEnter={() => link.image && setPreview(link.image)}
              onFocus={() => link.image && setPreview(link.image)}
              className="group block py-4"
            >
              <span className="display-small link-draw pb-0.5">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative col-span-5 min-h-64 overflow-hidden bg-sand">
        <AnimatePresence initial={false}>
          {preview && (
            <motion.div
              key={preview.src}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Photo photo={preview} sizes="36vw" decorative />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

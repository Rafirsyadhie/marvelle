"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { bookingCta, mainNav } from "@/config/navigation";
import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label="Menu"
      className="on-dark dialog-from-right fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-forest text-ivory lg:hidden"
    >
      <div className="flex h-full flex-col">
        <div className="shell flex h-20 shrink-0 items-center justify-between">
          <Link href="/" onClick={onClose} className="-m-2 p-2" aria-label={`${site.name}, home`}>
            <Logo tone="light" className="h-6 w-auto" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-2.5 grid size-11 place-items-center"
          >
            <X aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile" className="shell flex-1 overflow-y-auto overscroll-contain pb-6">
          <ul className="border-t border-line-light">
            {mainNav.map((item) => {
              const isOpen = expanded === item.label;
              return (
                <li key={item.label} className="border-b border-line-light">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex-1 py-3.5 font-display text-[1.875rem] leading-tight font-medium aria-[current=page]:text-sand"
                    >
                      {item.label}
                    </Link>
                    {item.links && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`Show ${item.label} pages`}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className="-mr-2.5 grid size-12 place-items-center"
                      >
                        {isOpen ? (
                          <Minus aria-hidden className="size-5" strokeWidth={1.5} />
                        ) : (
                          <Plus aria-hidden className="size-5" strokeWidth={1.5} />
                        )}
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {item.links && isOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        {item.links.map((link) => (
                          <li key={link.href + link.label} className="last:pb-4">
                            <Link href={link.href} onClick={onClose} className="block py-2.5 text-ivory/85">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shell shrink-0 border-t border-line-light pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <ButtonLink href={bookingCta.href} variant="light" className="w-full" onClick={onClose}>
            {bookingCta.label}
          </ButtonLink>
          <div className="mt-4 flex flex-wrap justify-between gap-x-6 text-sm">
            <a href={site.contact.phoneHref} className="py-2">
              {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className="py-2">
              {site.contact.email}
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

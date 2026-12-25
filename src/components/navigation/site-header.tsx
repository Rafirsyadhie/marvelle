"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { bookingCta, mainNav, opensOnPhotograph } from "@/config/navigation";
import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { NavPanel } from "@/components/navigation/nav-panel";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Marks the section a page belongs to, including its detail pages. */
function isCurrent(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 48));

  // Close everything when the page changes, during render rather than in an effect.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenPanel(null);
    setMenuOpen(false);
  }

  const solid = scrolled || openPanel !== null || !opensOnPhotograph(pathname);
  const panelItem = mainNav.find((item) => item.label === openPanel);

  const holdOpen = () => window.clearTimeout(closeTimer.current);
  const closeSoon = () => {
    holdOpen();
    closeTimer.current = window.setTimeout(() => setOpenPanel(null), 160);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ease-out-soft",
        solid ? "on-light bg-ivory text-charcoal shadow-[0_1px_0_var(--color-line)]" : "on-dark bg-transparent text-ivory",
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape" && openPanel) {
          setOpenPanel(null);
          document.getElementById(`nav-toggle-${openPanel}`)?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenPanel(null);
      }}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-soft",
          scrolled ? "h-18" : "h-20 lg:h-24",
        )}
      >
        <Link href="/" className="-m-2 shrink-0 p-2" aria-label={`${site.name}, home`}>
          <Logo tone={solid ? "dark" : "light"} className="h-6 w-auto lg:h-7" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {mainNav.map((item) => (
              <li
                key={item.label}
                className="flex items-center"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  holdOpen();
                  setOpenPanel(item.links ? item.label : null);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") closeSoon();
                }}
              >
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className="link-draw py-2 text-[0.9375rem] font-medium"
                >
                  {item.label}
                </Link>
                {item.links && (
                  <button
                    id={`nav-toggle-${item.label}`}
                    type="button"
                    aria-expanded={openPanel === item.label}
                    aria-controls="nav-panel"
                    aria-label={`Show ${item.label} pages`}
                    onClick={() => setOpenPanel(openPanel === item.label ? null : item.label)}
                    className="-mr-2 grid size-8 place-items-center"
                  >
                    <ChevronDown
                      aria-hidden
                      strokeWidth={1.75}
                      className={cn(
                        "size-3.5 transition-transform duration-300 ease-out-soft",
                        openPanel === item.label && "rotate-180",
                      )}
                    />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            href={bookingCta.href}
            size="sm"
            variant={solid ? "primary" : "light"}
          >
            <span className="sm:hidden">{bookingCta.shortLabel}</span>
            <span className="max-sm:hidden">{bookingCta.label}</span>
          </ButtonLink>
          <button
            type="button"
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div id="nav-panel" onPointerEnter={holdOpen} onPointerLeave={closeSoon}>
        <AnimatePresence>
          {panelItem?.links && (
            <motion.div
              key="panel"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)", transition: { duration: 0.22 } }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-ivory text-charcoal lg:block"
            >
              <NavPanel key={panelItem.label} item={panelItem} onNavigate={() => setOpenPanel(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </header>
  );
}

"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRight, ChevronDown, Close, MenuLines } from "@/components/ui/icons";
import { Pill, pillVariants } from "@/components/ui/pill";
import { SmartImage } from "@/components/ui/smart-image";
import { ENQUIRY_HREF, PAGES, site } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { holdHeader } from "./sticky-header";

export type MobileMenuService = { href: string; title: string; tag: string; image: string; alt: string };

type Labels = {
  menu: string;
  close: string;
  services: string;
  allServices: string;
  expertise: string;
  industries: string;
  about: string;
  contact: string;
  sendEnquiry: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Menu for screens below `lg`. A Menu/Close pill toggles a full-height panel
 * under the header. It closes on any link click (also for the current page),
 * on route change and on Escape; while open the page behind can't scroll and
 * the header holds its look. Focus moves into the panel on open and back to
 * the toggle on close.
 */
export function MobileMenu({ services, labels }: { services: MobileMenuService[]; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const lenis = useLenis();
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on navigation (state adjusted during render, per React's guidance).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While open: hold the header, lock page scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const toggle = toggleRef.current;
    const panel = panelRef.current;
    holdHeader(true);
    lenis?.stop();
    root.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      holdHeader(false);
      // Return focus to the toggle if it was inside the menu.
      if (panel?.contains(document.activeElement) || document.activeElement === document.body) {
        toggle?.focus({ preventScroll: true });
      }
    };
  }, [open, lenis]);

  // Any link click closes the menu, including a link to the page already shown.
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  const row = "flex items-center justify-between gap-4 border-b border-line py-4 text-[22px] leading-8 tracking-[-0.02em] text-ink";
  const pages = [
    { href: PAGES.expertise, label: labels.expertise },
    { href: PAGES.industries, label: labels.industries },
    { href: PAGES.about, label: labels.about },
    { href: PAGES.contact, label: labels.contact },
  ];

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(pillVariants({ interactive: true }), "gap-2")}
      >
        {open ? <Close className="text-[10px]" /> : <MenuLines className="text-xs" />}
        {open ? labels.close : labels.menu}
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            ref={panelRef}
            id={panelId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2, ease: EASE } }}
            onClick={closeOnLink}
            // Lenis (paused while the menu is open) still captures wheel/touch events page-wide;
            // this opts the panel out so it scrolls natively.
            data-lenis-prevent=""
            // Fills the screen under the fixed header (88px at the top of the page, 64px once scrolled).
            className="absolute inset-x-0 top-full h-[calc(100dvh-88px)] overflow-y-auto overscroll-contain border-t border-line bg-background group-data-[scrolled=true]/header:h-[calc(100dvh-64px)]"
          >
            <div className="mx-auto flex min-h-full max-w-page flex-col px-4 pb-8 pt-2 sm:px-6">
              <ul>
                <li className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(row, "w-full border-b-0")}
                  >
                    {labels.services}
                    <ChevronDown className={cn("text-sm text-muted transition-transform duration-300", servicesOpen && "rotate-180")} />
                  </button>
                  {/* Height animates with the grid-rows trick: 0fr -> 1fr. */}
                  <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", servicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <ul className="overflow-hidden" inert={!servicesOpen}>
                      {services.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-pill">
                            <SmartImage src={s.image} alt={s.alt} sizes="56px" className="size-14 shrink-0 rounded-xl" />
                            <span className="min-w-0">
                              <Pill variant="tag" size="sm">
                                {s.tag}
                              </Pill>
                              <span className="mt-1 block text-[15px] leading-5">{s.title}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li className="pb-4 pt-2">
                        <Link href={PAGES.services} className={buttonVariants({ variant: "secondary", size: "sm", className: "gap-3" })}>
                          {labels.allServices}
                          <ArrowUpRight className="text-[10px]" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
                {pages.map((p, i) => (
                  <m.li
                    key={p.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE, delay: 0.05 * (i + 1) } }}
                  >
                    <Link href={p.href} aria-current={pathname === p.href ? "page" : undefined} className={cn(row, "aria-[current=page]:text-brand-red")}>
                      {p.label}
                      <ArrowUpRight className="text-xs text-muted" />
                    </Link>
                  </m.li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <div className="rounded-card bg-surface-soft p-6 text-[13px] leading-6">
                  <p>
                    {site.address.street}, {site.address.locality} {site.address.postalCode}
                  </p>
                  <p>
                    <a href={`mailto:${site.email}`} className="hover:underline">
                      {site.email}
                    </a>
                  </p>
                  <p>
                    <a href={site.phoneHref} className="hover:underline">
                      {site.phone}
                    </a>
                  </p>
                  <Link href={ENQUIRY_HREF} className={buttonVariants({ size: "sm", className: "mt-4 gap-3" })}>
                    {labels.sendEnquiry}
                    <ArrowUpRight className="text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

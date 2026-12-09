"use client";

import { useSyncExternalStore } from "react";

/** Set on <html> while a header menu (desktop mega menu or mobile menu) is open. */
const HOLD_ATTR = "data-mega-open";

/**
 * While a header menu is open the header holds its current look; on release it
 * catches up with the scroll position. Safe to call repeatedly.
 */
export function holdHeader(hold: boolean) {
  const root = document.documentElement;
  if (hold) {
    root.setAttribute(HOLD_ATTR, "");
  } else if (root.hasAttribute(HOLD_ATTR)) {
    root.removeAttribute(HOLD_ATTR);
    window.dispatchEvent(new Event("scroll"));
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

// While the mega menu is open the header holds the look it had when the menu opened,
// so scrolling never resizes the mark or swaps the header style under an open menu.
let held = false;
function getScrolled() {
  if (!document.documentElement.hasAttribute(HOLD_ATTR)) held = window.scrollY > 8;
  return held;
}

/**
 * Header shell. At the top of the page it is 88px tall and transparent (room
 * for the large mark); once the page scrolls it shrinks to 64px and gains a
 * frosted background and a hairline. It is `fixed` with an 88px spacer in the
 * flow, so the height change never shifts the page content.
 * Children style themselves off it with `group-data-[scrolled=true]/header:`.
 */
export function StickyHeader({ children }: { children: React.ReactNode }) {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, () => false);

  return (
    <>
      <div aria-hidden="true" className="h-[88px] shrink-0" />
      <header
        data-scrolled={scrolled}
        className="group/header fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 data-[scrolled=true]:bg-background/85 data-[scrolled=true]:shadow-[0_1px_0_var(--line)] data-[scrolled=true]:backdrop-blur-md"
      >
        {children}
      </header>
    </>
  );
}

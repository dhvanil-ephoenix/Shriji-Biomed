"use client";

import { useState } from "react";
import { holdHeader } from "./sticky-header";

type Mode = "floating" | "attached";

/** Same threshold as StickyHeader: past it the header shows its hairline. */
const currentMode = (): Mode => (window.scrollY > 8 ? "attached" : "floating");

/**
 * The Services <li class="group">. The mega menu opens with CSS (hover /
 * keyboard focus); this wrapper handles what CSS can't:
 *
 * - Closing: after a link is clicked the pointer is still over the panel, so
 *   hover alone would keep it open on the new page. Clicking a link (or
 *   pressing Escape) marks it closed until the pointer leaves the item.
 * - Stability: the panel is a floating card at the top of the page and a tab
 *   attached to the header once scrolled. The look (and the header's own
 *   look) is picked when the menu opens and held until it closes, so
 *   scrolling with the menu open never changes borders, sizes or heights.
 */
export function ServicesNavItem({ children }: { children: React.ReactNode }) {
  const [closed, setClosed] = useState(false);
  const [mode, setMode] = useState<Mode>("floating");

  const open = () => {
    setMode(currentMode());
    holdHeader(true);
  };
  const close = () => {
    setClosed(true);
    holdHeader(false);
    // Drop focus too, or keyboard focus (:focus-visible) would hold it open.
    (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <li
      className="group"
      data-mega=""
      data-closed={closed}
      data-mode={mode}
      onPointerEnter={open}
      onPointerLeave={() => {
        setClosed(false);
        holdHeader(false);
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onFocus={(e) => {
        // Re-open for keyboard users tabbing back in.
        if (e.target.matches(":focus-visible")) {
          setClosed(false);
          open();
        }
      }}
      onBlur={(e) => {
        // Focus left the menu entirely (not just moved between its links).
        if (!e.currentTarget.contains(e.relatedTarget as Node | null) && !e.currentTarget.matches(":hover")) holdHeader(false);
      }}
    >
      {children}
    </li>
  );
}

"use client";

import { useLayoutEffect, useRef, type ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

/** Liquid glide: ~0.5s with a slight overshoot as the highlight settles on the new pill. */
const GLIDE: KeyframeAnimationOptions = { duration: 520, easing: "cubic-bezier(0.34, 1.25, 0.64, 1)" };

/**
 * Hand-off between the old and the new active link of a group. When the active link changes,
 * the old one's cleanup records its element here and the new one picks it up in the same React
 * commit, so both rects are measured at the same instant. They sit in the same fixed header, so
 * the distance between them is exact whatever the page scroll did (inline links, mega menu,
 * back/forward, scroll restoration) — the highlight can't fly in from a stale position.
 */
const handoff = new Map<string, HTMLElement>();

/**
 * Link that marks itself current (`aria-current="page"`) on its route or, with `section`, any route below it.
 * With `indicator` (a group name), the current link draws a background shape that glides from the
 * previously active link of the same group when the page changes.
 */
export function NavLink({
  href,
  section,
  className,
  activeClassName = "bg-pill-hover",
  indicator,
  indicatorClassName,
  children,
  ...props
}: ComponentProps<typeof Link> & {
  href: string;
  section?: boolean;
  activeClassName?: string;
  /** Group name for the gliding highlight (e.g. the header pills). */
  indicator?: string;
  indicatorClassName?: string;
}) {
  const pathname = usePathname();
  const active = pathname === href || (section && pathname.startsWith(`${href}/`));
  const linkRef = useRef<HTMLAnchorElement>(null);
  const shapeRef = useRef<HTMLSpanElement>(null);
  const mountedRef = useRef(false);

  useLayoutEffect(() => {
    const link = linkRef.current;
    const shape = shapeRef.current;
    // First paint (page load) shows the pill as is; only later changes animate.
    const mounted = mountedRef.current;
    mountedRef.current = true;
    if (!indicator || !active || !link || !shape) return;

    const from = handoff.get(indicator);
    handoff.delete(indicator);
    // from === link: React re-ran this effect without a change (Strict Mode), nothing to animate.
    if (mounted && from !== link && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (from?.isConnected) {
        const a = from.getBoundingClientRect();
        const b = link.getBoundingClientRect();
        shape.animate(
          [
            { transform: `translateX(${a.left - b.left}px)`, width: `${a.width}px` },
            { transform: "translateX(0)", width: `${b.width}px` },
          ],
          GLIDE,
        );
      } else {
        // Nothing to glide from (first pill after Home/Contact): fade in.
        shape.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "ease-out" });
      }
    }

    return () => {
      // Offer this link as the starting point for whichever link becomes active next. If no
      // link takes it in this commit (e.g. navigating to Home), drop it so a later activation
      // fades in instead of gliding from a stale spot.
      handoff.set(indicator, link);
      requestAnimationFrame(() => {
        if (handoff.get(indicator) === link) handoff.delete(indicator);
      });
    };
  }, [active, indicator]);

  return (
    <Link
      ref={linkRef}
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(className, indicator && "relative isolate", active && activeClassName)}
      {...props}
    >
      {indicator && active && (
        <span
          ref={shapeRef}
          aria-hidden="true"
          className={cn("absolute inset-y-0 left-0 -z-10 w-full rounded-full", indicatorClassName)}
        />
      )}
      {children}
    </Link>
  );
}

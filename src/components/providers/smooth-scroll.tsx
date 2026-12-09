"use client";

import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Starts every new page at the top. Next keeps the scroll position when the new page is
 * already in the viewport, and Lenis would carry on easing toward its old target anyway,
 * so a link clicked mid-scroll landed part-way down the next page. A `#hash` in the URL
 * lands on that element instead (honouring its scroll-margin-top). Back/forward is left
 * to the browser so it restores the previous position.
 */
function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  const handled = useRef(pathname);
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (handled.current === pathname) return;
    handled.current = pathname;
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = hash ? document.getElementById(hash) : null;
    if (lenis) {
      // `force`: the mobile menu stops Lenis while open and is still closing at this point.
      lenis.scrollTo(target ?? 0, { immediate: true, force: true });
    } else if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, lenis]);

  return null;
}

/**
 * Page-wide smooth scrolling (off for prefers-reduced-motion), as in Topgun,
 * except Lenis runs its own frame loop: there is no GSAP ticker to share.
 * Access the instance anywhere with `useLenis()` from "lenis/react".
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      {!reducedMotion && (
        <ReactLenis
          root
          options={{
            autoRaf: true,
            lerp: 0.1,
            smoothWheel: true,
            // Smooth-scroll in-page `#hash` links. Lenis honours the target's scroll-margin-top (globals.css
            // `[id]`, or the element's own), so no offset here; one would be added on top of it.
            anchors: true,
          }}
        />
      )}
      <ScrollReset />
      {children}
    </>
  );
}

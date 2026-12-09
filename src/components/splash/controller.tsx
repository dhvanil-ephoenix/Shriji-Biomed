"use client";

import { useEffect } from "react";
import { isSplashRunning, SPLASH_DONE_EVENT, SPLASH_IDLE_EVENT, SPLASH_RELEASE_EVENT } from "@/lib/splash";

/** When the animation has fully played (ms after first paint): outlines, fill and sheen are done. */
const EXIT_AT = 3600;
/** Safety limit: the splash never waits on holds longer than this. */
const MAX_WAIT_AT = 9000;
const EXIT_AT_REDUCED = 900;
/** Length of the hand-off; matches `.splash.is-leaving` in globals.css. */
const EXIT_MS = 900;
/** When the outlines have finished drawing (see the timing table in ./index.tsx). */
const LINES_DONE_AT = 2550;

/**
 * Ends the splash: glides the logo into the header's logo, fades the
 * background away, then marks <html data-splash="done"> and fires `splash:done`.
 *
 * It closes only once the animation has fully played AND every hold is
 * released. While it waits, a loading line runs under the logo. Any click,
 * tap or key skips straight to the hand-off.
 */
export function SplashController() {
  useEffect(() => {
    if (!isSplashRunning()) return;
    const splash = document.querySelector<HTMLElement>(".splash");
    const logo = splash?.querySelector<HTMLElement>(".splash__logo");
    if (!splash || !logo) return;
    // From here this script owns the exit: switch off the CSS no-script fallback, which would
    // otherwise fade the splash out at 7s while something still holds it.
    const root = document.documentElement;
    root.dataset.splashControlled = "";

    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    let leaving = false;

    const leave = () => {
      if (leaving) return;
      leaving = true;
      const target = document.querySelector("[data-logo-target]")?.getBoundingClientRect();
      const box = logo.getBoundingClientRect();
      // Glide so the splash logo lands on the header's. With data-mark (a sub-rect of the
      // full logo) only that part is aligned; without it, the whole logo is.
      const [mx, my, mw, mh] = (logo.dataset.mark ?? "0,0,1,1").split(",").map(Number);
      const from = { left: box.left + mx * box.width, top: box.top + my * box.height, width: mw * box.width, height: mh * box.height };
      if (target && target.width > 0 && from.width > 0) {
        const scale = target.width / from.width;
        // Scaling is about the logo's centre, so offset the mark's centre from it first.
        const ox = from.left + from.width / 2 - (box.left + box.width / 2);
        const oy = from.top + from.height / 2 - (box.top + box.height / 2);
        const dx = target.left + target.width / 2 - (box.left + box.width / 2) - ox * scale;
        const dy = target.top + target.height / 2 - (box.top + box.height / 2) - oy * scale;
        logo.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      } else {
        splash.classList.add("is-fading");
      }
      splash.classList.add("is-leaving");
      doneTimer = setTimeout(() => {
        document.documentElement.dataset.splash = "done";
        window.dispatchEvent(new Event(SPLASH_DONE_EVENT));
      }, EXIT_MS);
    };
    const skip = () => {
      splash.classList.add("is-skipped");
      leave();
    };

    // Reduced motion: the drawing is skipped (globals.css), so the finished
    // logo only holds briefly.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elapsed = performance.now() - (window.__splashAt ?? 0);
    let played = false;
    const tryLeave = () => {
      if (!played || leaving) return;
      if ((window.__splashHolds ?? 0) > 0) {
        splash.classList.add("is-waiting");
        return;
      }
      leave();
    };
    const exitTimer = setTimeout(() => {
      played = true;
      tryLeave();
    }, Math.max(0, (reduced ? EXIT_AT_REDUCED : EXIT_AT) - elapsed));
    const maxTimer = setTimeout(leave, Math.max(0, MAX_WAIT_AT - elapsed));
    window.addEventListener(SPLASH_RELEASE_EVENT, tryLeave);
    // From here the splash runs on the compositor: heavy setup can start.
    const idleTimer = setTimeout(() => {
      window.__splashIdle = true;
      window.dispatchEvent(new Event(SPLASH_IDLE_EVENT));
    }, Math.max(0, (reduced ? 0 : LINES_DONE_AT) - elapsed));
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      delete root.dataset.splashControlled;
      clearTimeout(exitTimer);
      clearTimeout(maxTimer);
      clearTimeout(idleTimer);
      window.removeEventListener(SPLASH_RELEASE_EVENT, tryLeave);
      clearTimeout(doneTimer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  return null;
}

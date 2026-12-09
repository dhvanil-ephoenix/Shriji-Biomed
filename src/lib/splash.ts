/**
 * The splash screen's state lives on <html data-splash>: "run" while it plays,
 * "done" after it hands off, absent when scripts are off.
 */
export const SPLASH_DONE_EVENT = "splash:done";
/**
 * Fired once the outlines have drawn. Everything left in the splash (fill,
 * sheen, hold) runs on the compositor, so the main thread is free for heavy
 * one-off work without visible stutter.
 */
export const SPLASH_IDLE_EVENT = "splash:idle";

/**
 * Runs before first paint (inlined in <head>) and starts the splash. It plays
 * on every full page load; in-site navigation keeps the layout, so it never
 * replays between pages.
 */
export const splashBootScript = `(function(){var d=document.documentElement;d.dataset.splash="run";window.__splashAt=performance.now()})()`;

export const isSplashRunning = () =>
  typeof document !== "undefined" && document.documentElement.dataset.splash === "run";

/** Calls `fn` once the splash has handed off (right away if it isn't playing). Returns a cleanup. */
export function afterSplash(fn: () => void): () => void {
  if (!isSplashRunning()) {
    fn();
    return () => {};
  }
  window.addEventListener(SPLASH_DONE_EVENT, fn, { once: true });
  return () => window.removeEventListener(SPLASH_DONE_EVENT, fn);
}

/**
 * Calls `fn` once the splash no longer needs the main thread (its outlines are
 * drawn), or right away if it isn't playing. Returns a cleanup.
 */
export function whenSplashIdle(fn: () => void): () => void {
  if (!isSplashRunning() || window.__splashIdle) {
    fn();
    return () => {};
  }
  let called = false;
  const once = () => {
    if (called) return;
    called = true;
    stop();
    fn();
  };
  const stop = () => {
    window.removeEventListener(SPLASH_IDLE_EVENT, once);
    window.removeEventListener(SPLASH_DONE_EVENT, once);
  };
  window.addEventListener(SPLASH_IDLE_EVENT, once);
  window.addEventListener(SPLASH_DONE_EVENT, once);
  return stop;
}

/** Fired whenever a hold on the splash is released. */
export const SPLASH_RELEASE_EVENT = "splash:release";

/**
 * Keeps the splash up (after its animation) until the caller is ready.
 * Returns `release`, safe to call more than once. The controller closes the
 * splash anyway after a safety limit.
 */
export function holdSplash(): () => void {
  if (!isSplashRunning()) return () => {};
  window.__splashHolds = (window.__splashHolds ?? 0) + 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    window.__splashHolds = Math.max(0, (window.__splashHolds ?? 1) - 1);
    window.dispatchEvent(new Event(SPLASH_RELEASE_EVENT));
  };
}

declare global {
  interface Window {
    /** Set by the boot script in <head> when the splash starts. */
    __splashAt?: number;
    /** Set once the splash's outlines have drawn. */
    __splashIdle?: boolean;
    /** Open holds on the splash (see holdSplash). */
    __splashHolds?: number;
  }
}

"use client";

import { useSyncExternalStore } from "react";
import { isSplashRunning, SPLASH_DONE_EVENT } from "@/lib/splash";

function subscribe(onChange: () => void) {
  window.addEventListener(SPLASH_DONE_EVENT, onChange);
  return () => window.removeEventListener(SPLASH_DONE_EVENT, onChange);
}

/** `true` once the splash has handed off (or immediately when it isn't playing). */
export function useSplashDone() {
  return useSyncExternalStore(subscribe, () => !isSplashRunning(), () => false);
}

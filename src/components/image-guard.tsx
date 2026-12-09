"use client";

import { useEffect } from "react";

/** Images, the vector logo and anything inside an image frame (SmartImage sets data-image). */
const PROTECTED = 'img, picture, svg[role="img"], [data-image]';

/**
 * Blocks the context menu ("Save image as…", "Copy image") and dragging for
 * every image on the site; CSS in globals.css blocks selection and the mobile
 * long-press menu. One listener each on the document, so it covers images
 * added later too. This deters casual saving only: it cannot stop screenshots
 * or developer tools.
 */
export function ImageGuard() {
  useEffect(() => {
    const block = (e: Event) => {
      if ((e.target as Element | null)?.closest?.(PROTECTED)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  return null;
}

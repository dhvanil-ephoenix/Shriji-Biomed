import type { Metadata } from "next";

/**
 * Per-page metadata: title, description, canonical and share tags. Paths are
 * relative; the layout's `metadataBase` (the request origin) makes them absolute.
 * The share image comes from the `opengraph-image` file convention.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  // Set explicitly: an `openGraph` object on a page replaces the file-convention image.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Shriji Biomed" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: "Shriji Biomed", locale: "en_IN", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

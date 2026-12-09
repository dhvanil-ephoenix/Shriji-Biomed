import type { MetadataRoute } from "next";
import { allowIndexing, requestOrigin } from "@/lib/origin";

/**
 * Crawling is blocked until launch. Set NEXT_PUBLIC_ALLOW_INDEXING=true to
 * allow it and advertise the sitemap (pages also switch their noindex meta off).
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const origin = await requestOrigin();
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}

import { headers } from "next/headers";

/**
 * The origin this request came in on (e.g. https://example.com). Canonical
 * URLs, the sitemap, share images and schema use it, so the site works on any
 * host without a configured domain. Reading headers makes the caller request-time.
 */
export async function requestOrigin() {
  const h = await headers();
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000").split(",")[0].trim();
  const proto = (h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https")).split(",")[0].trim();
  return `${proto}://${host}`;
}

/** Search engines may index the site only once this is switched on at launch. */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

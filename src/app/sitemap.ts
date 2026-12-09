import type { MetadataRoute } from "next";
import { PAGES, SERVICES, servicePath } from "@/config/site";
import { requestOrigin } from "@/lib/origin";

/** Every public page, with absolute URLs on the host this request came in on. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await requestOrigin();
  const pages = [
    { path: PAGES.home, priority: 1 },
    { path: PAGES.services, priority: 0.9 },
    ...SERVICES.map((s) => ({ path: servicePath(s.slug), priority: 0.8 })),
    { path: PAGES.expertise, priority: 0.7 },
    { path: PAGES.industries, priority: 0.7 },
    { path: PAGES.about, priority: 0.7 },
    { path: PAGES.contact, priority: 0.6 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${origin}${path === "/" ? "/" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}

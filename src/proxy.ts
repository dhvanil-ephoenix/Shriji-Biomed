import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { SERVICES } from "./config/site";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);
const SERVICE_PATH = /^(?:\/en)?\/services\/([^/]+)\/?$/;

export default function proxy(request: NextRequest) {
  // Unknown service slugs get a real 404. With Cache Components the page's notFound()
  // runs after the prerendered shell (status 200) has been sent, so reject them here and
  // let the catch-all route render the not-found page.
  const slug = SERVICE_PATH.exec(request.nextUrl.pathname)?.[1];
  if (slug && !SERVICES.some((s) => s.slug === slug)) {
    return NextResponse.rewrite(new URL(`/${routing.defaultLocale}/not-found`, request.url));
  }
  return intl(request);
}

export const config = {
  // Skip API/internal paths and files with an extension (icon.png, robots.txt, sitemap.xml).
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};

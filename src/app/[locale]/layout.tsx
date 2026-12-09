import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Inter } from "next/font/google";
import { connection } from "next/server";
import { Suspense } from "react";
import { ImageGuard } from "@/components/image-guard";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LogoDefs } from "@/components/logo/logo-defs";
import { MotionProviders } from "@/components/motion/providers";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Splash } from "@/components/splash";
import { resolveLocale } from "@/i18n/locale";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { allowIndexing, requestOrigin } from "@/lib/origin";
import { splashBootScript } from "@/lib/splash";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Only what client components read via useTranslations is sent to the browser.
const CLIENT_NAMESPACES = ["Common", "Nav", "Contact", "Error"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Metadata" });

  // Home-page defaults; every other page sets its own through pageMetadata().
  return {
    ...pageMetadata({ title: t("title"), description: t("description"), path: "/" }),
    // Absolute URLs (share image, canonicals) use the host this request came in on.
    metadataBase: new URL(await requestOrigin()),
    title: { default: t("title"), template: t("titleTemplate") },
    applicationName: t("siteName"),
    robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#fafafa",
  colorScheme: "light",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations("Common");
  const messages = await getMessages();
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    // The splash boot script sets <html data-splash> before first paint.
    <html lang={locale} className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <LogoDefs />
        <Splash />
        <RequestTimeMarker />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider messages={clientMessages}>
          <MotionProviders>
            <SmoothScroll>
              <ImageGuard />
              <Header />
              <main id="main" className="flex flex-1 flex-col">
                {children}
              </main>
              <Footer />
            </SmoothScroll>
          </MotionProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

/**
 * Renders nothing. The metadata reads the request host (for absolute URLs), so
 * it resolves at request time; this marker tells Next.js that is intended,
 * while the rest of every page still prerenders into the static shell.
 */
function RequestTimeMarker() {
  return (
    <Suspense>
      <RequestTime />
    </Suspense>
  );
}

async function RequestTime() {
  await connection();
  return null;
}

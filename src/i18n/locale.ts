import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "./routing";

/** Narrows a raw `[locale]` param, 404s if unsupported, and enables static rendering. */
export function resolveLocale(raw: string): Locale {
  if (!hasLocale(routing.locales, raw)) notFound();
  setRequestLocale(raw);
  return raw;
}

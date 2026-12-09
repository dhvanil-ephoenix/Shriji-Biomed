import { defineRouting } from "next-intl/routing";

// To add a language: append its code here and add messages/<code>.json.
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

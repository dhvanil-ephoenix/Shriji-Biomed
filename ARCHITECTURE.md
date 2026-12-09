# Architecture

Next.js 16 App Router (Cache Components), TypeScript, Tailwind 4, `next-intl`, Framer Motion (`motion`), Lenis.

```
messages/en.json       all visible copy (client content, copy-edited); add a locale = add a file
src/
  app/[locale]/        routes: home, about, services, services/[slug], expertise, industries, contact
  app/{sitemap,robots}.ts, app/icon.png, app/apple-icon.png, app/[locale]/opengraph-image.tsx
  config/site.ts       contact details, services (slug/image), page paths, image map — single source
  components/ui/       primitives with cva variants (Button, Pill, Accordion, SmartImage, PointList, ...)
  components/layout/   sticky header + services mega menu, footer, page header
  components/logo/     traced vector logo (paths.ts is generated), <LogoDefs/>, <Logo/>, <LogoMark/>
  components/splash/   loading splash (ported 1:1 from Topgun), CSS in globals.css
  components/motion/   LazyMotion providers, <Reveal/>, <RevealGroup/>/<RevealItem/>
  components/seo/      <JsonLd/>, <Breadcrumbs/>
  features/<page>/     page sections composed from ui/
  lib/                 origin (request host), metadata, schema (JSON-LD builders), splash events
  proxy.ts             locale routing + 404 for unknown service slugs
scripts/               trace-logo.mjs, brand-assets.mjs (dev only: potrace + sharp)
```

## Conventions
- Design tokens live in `src/app/globals.css` (`@theme`). Light-only; grid is 3 × 432px with 40px gaps, sections 112px apart, 32px radii.
- No hard-coded copy: add keys to `messages/en.json`; keys are type-checked (`src/global.d.ts`).
- Facts (contact, services, images) only in `src/config/site.ts`.
- Use `Link` from `@/i18n/navigation`. Pages call `resolveLocale(...)` first.
- Animations: wrap blocks in `<Reveal>` (client island; children stay server-rendered). Only opacity/transform; each element animates once, after the splash.

## SEO
- Site URL is always the request host (`lib/origin.ts`); no domain to configure.
- Crawling is blocked until launch: set `NEXT_PUBLIC_ALLOW_INDEXING=true` **and rebuild** (robots.txt is generated at build time while blocked; pages switch their `noindex` meta).

## Logo
`node scripts/trace-logo.mjs && node scripts/brand-assets.mjs` regenerates the vector paths, favicon, Apple icon and `public/brand/*` from `logo.png`.

## Add a language
1. Add the code to `locales` in `src/i18n/routing.ts`.
2. Copy `messages/en.json` to `messages/<code>.json` and translate.

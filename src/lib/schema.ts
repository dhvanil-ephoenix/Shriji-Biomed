import { site } from "@/config/site";

// schema.org JSON-LD builders. `origin` is the request origin (see lib/origin.ts).

const orgId = (origin: string) => `${origin}/#organization`;

export function organizationSchema(origin: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId(origin),
    name: site.name,
    url: `${origin}/`,
    logo: `${origin}${site.logo}`,
    image: `${origin}${site.logo}`,
    description,
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.email,
      telephone: site.phone,
    },
  };
}

export function websiteSchema(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: site.name,
    url: `${origin}/`,
    publisher: { "@id": orgId(origin) },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(origin: string, crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${origin}${c.path === "/" ? "/" : c.path}`,
    })),
  };
}

export function serviceSchema(origin: string, { name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${origin}${path}`,
    provider: { "@id": orgId(origin) },
    areaServed: "IN",
  };
}

export function personSchema(
  origin: string,
  { name, jobTitle, credentials, image }: { name: string; jobTitle: string; credentials: string; image: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    honorificSuffix: credentials,
    image: `${origin}${image}`,
    worksFor: { "@id": orgId(origin) },
  };
}

export function pageSchema(origin: string, type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage", { name, path }: { name: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: `${origin}${path}`,
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": orgId(origin) },
  };
}

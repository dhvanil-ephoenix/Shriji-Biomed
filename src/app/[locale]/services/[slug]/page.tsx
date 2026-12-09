import type { Metadata } from "next";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { Container, Grid, Section } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/icons";
import { PointList } from "@/components/ui/point-list";
import { Heading, Text } from "@/components/ui/typography";
import { ENQUIRY_HREF, PAGES, SERVICES, serviceBySlug, servicePath } from "@/config/site";
import { WhyChoose } from "@/features/home/why-choose";
import { ServiceCard } from "@/features/services/service-card";
import { ServiceApproach, ServiceOfferings, type Offering } from "@/features/services/service-details";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/i18n/locale";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => SERVICES.map((s) => ({ locale, slug: s.slug })));
}

type ServiceContent = { overview?: string; includes?: string[]; offerings?: Offering[]; approach?: string[] };

// Every part of this page depends on the slug, so there is no slug-independent shell to show
// first. All slugs are prerendered above, so letting the navigation wait for the page is cheap.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const service = serviceBySlug(slug);
  if (!service) notFound();
  const t = await getTranslations({ locale, namespace: "Services.items" });
  // SEO title/description are shorter than the on-page title/summary (≤60 / ≤155 chars with the brand).
  return pageMetadata({
    title: t(`${service.id}.metaTitle`),
    description: t(`${service.id}.metaDescription`),
    path: servicePath(slug),
  });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale: raw, slug } = await params;
  resolveLocale(raw);
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const t = await getTranslations("Services");
  const index = SERVICES.indexOf(service);
  const title = t(`items.${service.id}.title`);
  const summary = t(`items.${service.id}.summary`);
  // Most services have one "includes" list; richer ones add an overview, offering groups and an approach.
  const item: ServiceContent = (await getMessages()).Services.items[service.id];
  // The next three services, wrapping around, so every page links onward.
  const related = [1, 2, 3].map((k) => SERVICES[(index + k) % SERVICES.length]);

  return (
    <>
      <JsonLd build={(origin) => serviceSchema(origin, { name: title, description: summary, path: servicePath(slug) })} />
      <PageHeader
        trail={[
          { name: t("title"), path: PAGES.services },
          { name: title, path: servicePath(slug) },
        ]}
        eyebrow={t("number", { n: String(index + 1).padStart(2, "0") })}
        title={title}
        intro={item.overview ? [summary, item.overview] : summary}
        image={service.image}
        imageAlt={t(`items.${service.id}.alt`)}
      />

      {item.offerings ? (
        <ServiceOfferings title={t("offeringsTitle")} groups={item.offerings} />
      ) : (
        <Section>
          <Container>
            <Grid className="items-start">
              <Reveal>
                <Heading>{t("includesTitle")}</Heading>
              </Reveal>
              <PointList items={item.includes ?? []} className="md:col-span-2" />
            </Grid>
          </Container>
        </Section>
      )}
      {item.approach && <ServiceApproach title={t("approachTitle")} paragraphs={item.approach} />}

      {/* The client's own "Why choose" copy: gives each service page enough substance to rank. */}
      <WhyChoose />

      <Section>
        <Container>
          <Reveal>
            <Grid className="rounded-panel bg-surface-soft p-6 sm:p-8 lg:px-0 lg:py-8">
              <Heading className="lg:pl-8">{t("cta.title")}</Heading>
              <Text className="max-w-[360px]">{t("cta.body")}</Text>
              <div className="lg:justify-self-end lg:pr-8">
                <Link href={ENQUIRY_HREF} className={buttonVariants({ size: "sm", className: "gap-3" })}>
                  {t("cta.button")}
                  <ArrowUpRight className="text-[10px]" />
                </Link>
              </div>
            </Grid>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <Heading>{t("relatedTitle")}</Heading>
          </Reveal>
          <RevealGroup className="mt-10">
            <Grid>
              {related.map((s) => (
                <RevealItem key={s.id}>
                  <ServiceCard service={s} number={SERVICES.indexOf(s) + 1} />
                </RevealItem>
              ))}
            </Grid>
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}

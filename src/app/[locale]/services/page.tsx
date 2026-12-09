import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Grid, Section } from "@/components/ui/container";
import { IMAGES, PAGES, SERVICES } from "@/config/site";
import { ServiceCard } from "@/features/services/service-card";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Services" });
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: PAGES.services });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  resolveLocale((await params).locale);
  const t = await getTranslations("Services");

  return (
    <>
      <JsonLd build={(origin) => pageSchema(origin, "CollectionPage", { name: t("title"), path: PAGES.services })} />
      <PageHeader
        trail={[{ name: t("title"), path: PAGES.services }]}
        title={t("title")}
        intro={t("intro")}
        image={IMAGES.pageServices}
        imageAlt={t("imageAlt")}
      />
      <Section>
        <Container>
          <RevealGroup>
            <Grid className="gap-y-14 lg:gap-y-16">
              {SERVICES.map((service, i) => (
                <RevealItem key={service.id}>
                  <ServiceCard service={service} number={i + 1} eager={i < 3} />
                </RevealItem>
              ))}
            </Grid>
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}

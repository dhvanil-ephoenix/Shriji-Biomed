import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Grid, Section } from "@/components/ui/container";
import { Text } from "@/components/ui/typography";
import { IMAGES, PAGES } from "@/config/site";
import { FeaturedServices } from "@/features/home/featured-services";
import { IndustriesCollage } from "@/features/home/industries-collage";
import { WhyChoose } from "@/features/home/why-choose";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

export async function generateMetadata({ params }: PageProps<"/[locale]/industries">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Industries" });
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: PAGES.industries });
}

export default async function IndustriesPage({ params }: PageProps<"/[locale]/industries">) {
  resolveLocale((await params).locale);
  const t = await getTranslations("Industries");
  const items = t.raw("items") as string[];

  return (
    <>
      <JsonLd build={(origin) => pageSchema(origin, "WebPage", { name: t("title"), path: PAGES.industries })} />
      <PageHeader
        trail={[{ name: t("title"), path: PAGES.industries }]}
        title={t("title")}
        intro={t("intro")}
        image={IMAGES.pageIndustries}
        imageAlt={t("imageAlt")}
      />
      <Section>
        <Container>
          <RevealGroup>
            <Grid>
              {items.map((item, i) => (
                <RevealItem key={item} className="flex min-h-40 flex-col justify-between gap-8 rounded-card bg-surface-soft p-6 sm:p-8">
                  <p className="text-[13px] leading-5 text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <Text className="text-lg leading-7 tracking-[-0.01em]">{item}</Text>
                </RevealItem>
              ))}
            </Grid>
          </RevealGroup>
        </Container>
      </Section>
      <IndustriesCollage showLink={false} />
      <FeaturedServices showImages={false} />
      <WhyChoose />
    </>
  );
}

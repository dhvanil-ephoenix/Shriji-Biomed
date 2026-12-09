import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Grid, Section } from "@/components/ui/container";
import { PointList } from "@/components/ui/point-list";
import { Heading, Text } from "@/components/ui/typography";
import { IMAGES, PAGES } from "@/config/site";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

const AREAS = ["glp", "tox", "vet", "specialists", "docs"] as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/expertise">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Expertise" });
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: PAGES.expertise });
}

export default async function ExpertisePage({ params }: PageProps<"/[locale]/expertise">) {
  resolveLocale((await params).locale);
  const t = await getTranslations("Expertise");

  return (
    <>
      <JsonLd build={(origin) => pageSchema(origin, "WebPage", { name: t("title"), path: PAGES.expertise })} />
      <PageHeader
        trail={[{ name: t("title"), path: PAGES.expertise }]}
        title={t("title")}
        intro={t("intro")}
        image={IMAGES.pageExpertise}
        imageAlt={t("imageAlt")}
      />
      {AREAS.map((id, i) => (
        <Section key={id} id={id}>
          <Container>
            <Grid className="items-start">
              <Reveal>
                <p className="text-[13px] leading-5 text-muted">{String(i + 1).padStart(2, "0")}</p>
                <Heading className="mt-2">{t(`items.${id}.title`)}</Heading>
                {id === "specialists" && <Text className="mt-6">{t("items.specialists.intro")}</Text>}
              </Reveal>
              <div className="md:col-span-2">
                <PointList items={t.raw(`items.${id}.points`) as string[]} />
                {id === "specialists" && (
                  <Reveal>
                    <Text tone="muted" className="mt-6 max-w-[660px]">
                      {t("items.specialists.outro")}
                    </Text>
                  </Reveal>
                )}
              </div>
            </Grid>
          </Container>
        </Section>
      ))}
    </>
  );
}

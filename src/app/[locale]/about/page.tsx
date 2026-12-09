import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { IMAGES, PAGES } from "@/config/site";
import { LeaderMessage } from "@/features/about/leader-message";
import { Pillars } from "@/features/about/pillars";
import { Story } from "@/features/about/story";
import { WhyChoose } from "@/features/home/why-choose";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/metadata";
import { pageSchema, personSchema } from "@/lib/schema";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "About" });
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: PAGES.about });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  resolveLocale((await params).locale);
  const t = await getTranslations("About");
  const [intro] = t.raw("paragraphs") as string[];

  return (
    <>
      <JsonLd
        build={(origin) => [
          pageSchema(origin, "AboutPage", { name: t("title"), path: PAGES.about }),
          personSchema(origin, {
            name: t("leader.name"),
            jobTitle: t("leader.role"),
            credentials: t("leader.credentials"),
            image: IMAGES.leader,
          }),
        ]}
      />
      <PageHeader
        trail={[{ name: t("eyebrow"), path: PAGES.about }]}
        title={t("title")}
        intro={intro}
        image={IMAGES.pageAbout}
        imageAlt={t("imageAlt")}
      />
      <Story />
      <Pillars />
      <LeaderMessage />
      <WhyChoose />
    </>
  );
}

import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/json-ld";
import { AboutTeaser } from "@/features/home/about-teaser";
import { ExpertiseTeaser } from "@/features/home/expertise-teaser";
import { FeaturedServices } from "@/features/home/featured-services";
import { Hero, HomeIntro } from "@/features/home/hero";
import { IndustriesCollage } from "@/features/home/industries-collage";
import { ServicesIntro } from "@/features/home/services-intro";
import { Tagline } from "@/features/home/tagline";
import { WhyChoose } from "@/features/home/why-choose";
import { resolveLocale } from "@/i18n/locale";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  resolveLocale((await params).locale);
  const t = await getTranslations("Metadata");
  const description = t("description");

  return (
    <>
      <JsonLd build={(origin) => [organizationSchema(origin, description), websiteSchema(origin)]} />
      <HomeIntro>
        <Tagline />
        <Hero />
      </HomeIntro>
      <FeaturedServices />
      <AboutTeaser />
      <ServicesIntro />
      <ExpertiseTeaser />
      <IndustriesCollage />
      <WhyChoose />
    </>
  );
}

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container, Grid, Section } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import { IMAGES, PAGES } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { richTags } from "@/i18n/rich";

/** "A few things" layout: wide image, then the services intro and the professional-network paragraph. */
export function ServicesIntro() {
  const t = useTranslations("Home.services");
  const ts = useTranslations("Services");
  const ta = useTranslations("About");
  const network = (ta.raw("paragraphs") as string[])[3];

  return (
    <Section>
      <Container>
        <Grid className="items-start">
          <Reveal variant="image" className="md:col-span-2">
            <SmartImage
              src={IMAGES.homeServices}
              alt={t("alt")}
              sizes="(min-width: 1024px) 904px, 100vw"
              className="aspect-[4/3] lg:aspect-[904/515]"
            />
          </Reveal>
          <Reveal className="flex flex-col items-start md:col-span-2 lg:col-span-1">
            <Heading>{t.rich("title", richTags)}</Heading>
            <div className="mt-6 space-y-4">
              <Text>{ts("intro")}</Text>
              <Text>{network}</Text>
            </div>
            <Link href={PAGES.services} className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-[26px] gap-6" })}>
              {t("cta")}
              <ArrowUpRight className="text-xs" />
            </Link>
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { Container, Grid, Section } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import { IMAGES, PAGES } from "@/config/site";
import { Link } from "@/i18n/navigation";

const PILLARS = ["mission", "vision", "commitment"] as const;

/** "Know what goes in" layout: who we are, mission/vision/commitment accordion, wide image. */
export function AboutTeaser() {
  const t = useTranslations("Home.about");
  const ta = useTranslations("About");
  const items = PILLARS.map((id) => ({ id, title: ta(`pillars.${id}.title`), body: ta(`pillars.${id}.body`) }));
  const [intro] = ta.raw("paragraphs") as string[];

  return (
    <Section>
      <Container>
        <Grid className="items-start">
          <Reveal className="flex flex-col">
            <Heading size="h2sm">{t("title")}</Heading>
            <Text className="mt-[23px]">{intro}</Text>
            <Accordion items={items} name="pillars" defaultOpen="mission" indicator="plus" size="sm" className="mt-6 border-b" />
            <Link
              href={PAGES.about}
              className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-[25px] gap-7 self-start" })}
            >
              {t("cta")}
              <ArrowRight className="text-xs" />
            </Link>
          </Reveal>
          <Reveal variant="image" className="md:col-span-2">
            <SmartImage
              src={IMAGES.homeAbout}
              alt={t("alt")}
              sizes="(min-width: 1024px) 904px, 100vw"
              className="aspect-[4/3] lg:aspect-[904/515]"
            />
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}

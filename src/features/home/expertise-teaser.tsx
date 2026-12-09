import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container, Grid, Section } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import { IMAGES, PAGES } from "@/config/site";
import { Link } from "@/i18n/navigation";

const CARDS = [
  { id: "glp", image: IMAGES.expGlp },
  { id: "tox", image: IMAGES.expTox },
] as const;

/** "Care notes" layout: expertise intro and two expertise cards. */
export function ExpertiseTeaser() {
  const t = useTranslations("Home.expertise");
  const te = useTranslations("Expertise");
  const tc = useTranslations("Common");

  return (
    <Section>
      <Container>
        <Grid>
          <Reveal className="flex flex-col items-start md:col-span-2 lg:col-span-1">
            <Heading>{t("title")}</Heading>
            <Text tone="muted" className="mt-4">
              {te("intro")}
            </Text>
            <Link href={PAGES.expertise} className={buttonVariants({ variant: "secondary", size: "sm", className: "mt-4 gap-6" })}>
              {t("cta")}
              <ArrowUpRight className="text-xs" />
            </Link>
          </Reveal>
          {/* Per-card reveals: a group wrapper would need `display: contents`, which has no box to observe. */}
          {CARDS.map(({ id, image }, i) => (
              <Reveal key={id} delay={0.1 * (i + 1)} className="flex flex-col">
                <article className="flex h-full flex-col">
                  <SmartImage
                    src={image}
                    alt={t(`cards.${id}.alt`)}
                    sizes="(min-width: 1024px) 432px, (min-width: 768px) 45vw, 100vw"
                    className="aspect-[432/224]"
                  />
                  {/* The ↗ promises a link, so the title row is one (same target as "Learn more"). */}
                  <Link
                    href={`${PAGES.expertise}#${id}`}
                    className="group/title mt-4 flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <Heading as="h3" size="h3" className="group-hover/title:underline group-hover/title:underline-offset-4">
                      {t(`cards.${id}.title`)}
                    </Heading>
                    <ArrowUpRight className="mt-1.5 shrink-0 text-xs transition-transform group-hover/title:-translate-y-0.5 group-hover/title:translate-x-0.5" />
                  </Link>
                  <Text tone="muted" className="mt-3">
                    {t(`cards.${id}.body`)}
                  </Text>
                  <Link
                    href={`${PAGES.expertise}#${id}`}
                    className="mt-auto w-fit pt-4 text-[13px] leading-5 text-muted underline underline-offset-2 hover:text-ink"
                  >
                    {tc("learnMore")}
                  </Link>
                </article>
              </Reveal>
            ))}
        </Grid>
      </Container>
    </Section>
  );
}

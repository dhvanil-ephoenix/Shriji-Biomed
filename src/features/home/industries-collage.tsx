import { useTranslations } from "next-intl";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Container, Grid, Section } from "@/components/ui/container";
import { MediaTile } from "@/components/ui/media-tile";
import { IMAGES, PAGES } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { richTags } from "@/i18n/rich";

/** "Moments" collage carrying the industries we serve (no play badges: these are photos, not videos). */
export function IndustriesCollage({ showLink = true }: { showLink?: boolean }) {
  const t = useTranslations("Home.industries");

  return (
    <Section>
      <Container>
        <RevealGroup stagger={0.12}>
          <Grid className="items-start">
            <RevealItem variant="image">
              <MediaTile
                shape="circle"
                play={false}
                src={IMAGES.indPharma}
                alt={t("alts.pharma")}
                caption={t("captions.pharma")}
                sizes="(min-width: 1024px) 432px, 50vw"
                className="mx-auto max-w-sm md:max-w-none"
              />
            </RevealItem>
            {/* Two 196x352 tiles; the first drops 80px so it bottoms out with the circle. */}
            <div className="grid grid-cols-2 items-start gap-4 lg:gap-10">
              <RevealItem variant="image" className="mt-10 lg:mt-20">
                <MediaTile
                  play={false}
                  src={IMAGES.indAgro}
                  alt={t("alts.agro")}
                  caption={t("captions.agro")}
                  sizes="(min-width: 1024px) 196px, 45vw"
                  className="aspect-[196/352]"
                />
              </RevealItem>
              <RevealItem variant="image">
                <MediaTile
                  play={false}
                  src={IMAGES.indHealth}
                  alt={t("alts.health")}
                  caption={t("captions.health")}
                  sizes="(min-width: 1024px) 196px, 45vw"
                  className="aspect-[196/352]"
                />
              </RevealItem>
            </div>
            <RevealItem className="text-center md:col-span-2 lg:col-span-1">
              <MediaTile
                shape="pill"
                play={false}
                src={IMAGES.indCro}
                alt={t("alts.cro")}
                caption={t("captions.cro")}
                sizes="(min-width: 1024px) 432px, 100vw"
                className="aspect-[432/224]"
              />
              <Reveal delay={0.2}>
                <p className="text-gradient-accent mx-auto mt-[42px] w-fit text-[13px] leading-5">{t("lead")}</p>
                <p className="mt-[18px] text-[13px] leading-6 text-ink">{t.rich("body", richTags)}</p>
                {showLink && (
                  <Link href={PAGES.industries} className="mt-3 inline-block text-[13px] leading-5 text-muted underline underline-offset-2 hover:text-ink">
                    {t("cta")}
                  </Link>
                )}
              </Reveal>
            </RevealItem>
          </Grid>
        </RevealGroup>
      </Container>
    </Section>
  );
}

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { Container, Grid, Section } from "@/components/ui/container";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import { IMAGES } from "@/config/site";

/** Message from Dr. Bipinchandra Trada, with the portrait the client supplied. */
export function LeaderMessage() {
  const t = useTranslations("About");
  const paragraphs = t.raw("leader.paragraphs") as string[];

  return (
    <Section id="leader">
      <Container>
        <Grid className="items-start">
          <Reveal variant="image">
            <SmartImage
              src={IMAGES.leader}
              alt={t("leader.name")}
              sizes="(min-width: 1024px) 432px, (min-width: 768px) 45vw, 100vw"
              className="aspect-square"
              imgClassName="object-top"
            />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-1 lg:col-span-2">
            <Heading>{t("leader.title")}</Heading>
            <div className="mt-6 space-y-4">
              {paragraphs.map((p) => (
                <Text key={p.slice(0, 24)}>{p}</Text>
              ))}
            </div>
            <blockquote className="mt-8 border-l-2 border-brand-red pl-5">
              <p className="text-lg leading-7 tracking-[-0.01em]">{t("leader.quote")}</p>
            </blockquote>
            <p className="mt-8 text-[15px] leading-6">
              {t("leader.name")} <span className="text-muted">| {t("leader.credentials")}</span>
            </p>
            <p className="text-[13px] leading-5 text-muted">{t("leader.role")}</p>
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}

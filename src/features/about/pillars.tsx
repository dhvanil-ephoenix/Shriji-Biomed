import { useTranslations } from "next-intl";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Container, Grid, Section } from "@/components/ui/container";
import { Heading, Text } from "@/components/ui/typography";

const IDS = ["mission", "vision", "commitment"] as const;

/** Mission, vision and commitment as three cards on the page grid. */
export function Pillars() {
  const t = useTranslations("About");

  return (
    <Section>
      <Container>
        <Reveal>
          <Heading className="max-w-[300px]">{t("pillarsTitle")}</Heading>
        </Reveal>
        <RevealGroup className="mt-10">
          <Grid>
            {IDS.map((id) => (
              <RevealItem key={id} className="rounded-card bg-surface-soft p-6 sm:p-8">
                <p className="text-gradient-accent w-fit text-xl leading-7">{t(`pillars.${id}.title`)}</p>
                <Text className="mt-4">{t(`pillars.${id}.body`)}</Text>
              </RevealItem>
            ))}
          </Grid>
        </RevealGroup>
      </Container>
    </Section>
  );
}

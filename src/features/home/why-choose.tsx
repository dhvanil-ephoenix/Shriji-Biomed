import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Container, Grid, Section } from "@/components/ui/container";
import { GradientText, Heading, Text } from "@/components/ui/typography";

const IDS = ["experience", "glp", "veterinary", "specialists", "evidence", "regulatory", "client"] as const;

/**
 * "Why choose Shriji Biomed?" in the FAQ layout. `expanded` shows every answer as a static
 * list instead of an accordion (Contact page: all text visible, nothing to open).
 */
export function WhyChoose({ expanded = false }: { expanded?: boolean }) {
  const t = useTranslations("WhyChoose");
  const items = IDS.map((id) => ({ id, title: t(`items.${id}.title`), body: t(`items.${id}.body`) }));

  return (
    <Section id="why">
      <Container>
        <Grid className="items-start">
          <Reveal>
            <Heading className="max-w-[300px]">{t("title")}</Heading>
            <Text tone="muted" className="mt-6 max-w-[260px]">
              {t("intro")}
            </Text>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-2">
            {expanded ? (
              <dl className="divide-y divide-line border-t border-line">
                {items.map((item) => (
                  <div key={item.id} className="py-5">
                    <dt className="text-[15px] leading-6 text-ink">
                      <GradientText>{item.title}</GradientText>
                    </dt>
                    <dd className="mt-1 text-[15px] leading-6 text-muted">{item.body}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <Accordion items={items} name="why" defaultOpen="experience" />
            )}
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}

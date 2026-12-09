import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Container, Grid, Section } from "@/components/ui/container";
import { PointList } from "@/components/ui/point-list";
import { Heading, Text } from "@/components/ui/typography";

export type Offering = { title: string; points: string[] };

/**
 * A service's numbered offering groups as cards on the page grid (3 / 2 / 1 columns),
 * in the About pillars' card style with the site's checklist rows. Cards in a row share a height.
 */
export function ServiceOfferings({ title, groups }: { title: string; groups: Offering[] }) {
  return (
    <Section>
      <Container>
        <Reveal>
          <Heading>{title}</Heading>
        </Reveal>
        <RevealGroup className="mt-10">
          <Grid>
            {groups.map((group, i) => (
              <RevealItem key={group.title} className="flex flex-col rounded-card bg-surface-soft p-6 sm:p-8">
                <p className="text-[13px] leading-5 text-muted">{String(i + 1).padStart(2, "0")}</p>
                <Heading as="h3" size="h2sm" className="mt-2">
                  {group.title}
                </Heading>
                <PointList items={group.points} className="mt-6" />
              </RevealItem>
            ))}
          </Grid>
        </RevealGroup>
      </Container>
    </Section>
  );
}

/** Heading on the left, paragraphs side by side on the right (About story style). */
export function ServiceApproach({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <Section>
      <Container>
        <Grid className="items-start">
          <Reveal>
            <Heading>{title}</Heading>
          </Reveal>
          <RevealGroup className="grid gap-6 sm:grid-cols-2 md:col-span-2 lg:gap-10">
            {paragraphs.map((p) => (
              <RevealItem key={p.slice(0, 24)} className="border-t border-line pt-6">
                <Text>{p}</Text>
              </RevealItem>
            ))}
          </RevealGroup>
        </Grid>
      </Container>
    </Section>
  );
}

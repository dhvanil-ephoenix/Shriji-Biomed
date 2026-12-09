import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Container, Grid } from "@/components/ui/container";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import type { Crumb } from "@/lib/schema";

/**
 * Inner-page opening, in the home page's text-column + wide-image layout:
 * breadcrumbs, optional gradient eyebrow, gradient h1, intro, then a 904x515 image.
 */
export function PageHeader({
  trail,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  trail: Crumb[];
  /** Only where it adds something (e.g. "Service 01"); left out where it would repeat the title. */
  eyebrow?: string;
  title: string;
  /** One paragraph, or several (e.g. a service with a two-paragraph introduction). */
  intro: string | string[];
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="pb-10 pt-6 lg:pb-14 lg:pt-10">
      <Container>
        <Grid className="items-start">
          <Reveal className="flex flex-col">
            <Breadcrumbs trail={trail} />
            {eyebrow && <p className="text-gradient-accent mt-8 w-fit text-[13px] leading-5">{eyebrow}</p>}
            <Heading as="h1" className={eyebrow ? "mt-2" : "mt-8"}>
              {title}
            </Heading>
            {[intro].flat().map((p, i) => (
              <Text key={i} tone="muted" className={i ? "mt-4" : "mt-6"}>
                {p}
              </Text>
            ))}
          </Reveal>
          <Reveal variant="image" className="md:col-span-2">
            <SmartImage src={image} alt={imageAlt} priority sizes="(min-width: 1024px) 904px, 100vw" className="aspect-[4/3] lg:aspect-[904/515]" />
          </Reveal>
        </Grid>
      </Container>
    </section>
  );
}

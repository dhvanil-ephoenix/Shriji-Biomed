import { useTranslations } from "next-intl";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Container, Section } from "@/components/ui/container";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

/**
 * About paragraphs 2–5 (the first opens the page header) as a numbered zigzag: one paragraph
 * per row, alternating left and right columns, so the reading order is unmistakable.
 */
export function Story() {
  const t = useTranslations("About");
  const paragraphs = (t.raw("paragraphs") as string[]).slice(1);

  return (
    <Section>
      <Container>
        <RevealGroup>
          {/* A column, not the grid: auto-placement would pair paragraphs into rows. Each item is
              half the width (minus half the page grid's gap); odd ones push to the right. */}
          <div className="flex flex-col gap-6 lg:gap-10">
            {paragraphs.map((p, i) => (
              <RevealItem
                key={p.slice(0, 24)}
                className={cn("border-t border-line pt-6 md:w-[calc(50%-12px)] lg:w-[calc(50%-20px)]", i % 2 === 1 && "md:ml-auto")}
              >
                <p className="text-[13px] leading-5 text-muted">{String(i + 1).padStart(2, "0")}</p>
                <Text className="mt-2">{p}</Text>
              </RevealItem>
            ))}
          </div>
        </RevealGroup>
      </Container>
    </Section>
  );
}

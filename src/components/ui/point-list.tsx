import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Check } from "./icons";

/**
 * Static checklist in the accordion's row style (dividers, 57px rows), staggered in on scroll.
 * Rows carry a brand-red tick, not a "+": these rows don't open, and a plus reads as an
 * accordion control.
 */
export function PointList({ items, className }: { items: string[]; className?: string }) {
  return (
    <RevealGroup className={className} stagger={0.06}>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <RevealItem as="li" key={item} className="flex items-start gap-4 py-[18px] text-[15px] leading-6">
            <Check className="mt-1 shrink-0 text-sm text-brand-red" aria-hidden="true" />
            {item}
          </RevealItem>
        ))}
      </ul>
    </RevealGroup>
  );
}

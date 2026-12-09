import { cva } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { ChevronDown, Minus, Plus } from "./icons";
import { GradientText } from "./typography";

export type AccordionItem = { id: string; title: string; body: string };

// Row metrics match the reference: sm rows are 57px (Ingredients), md rows 73px (FAQ).
const summary = cva(
  "flex cursor-pointer list-none items-center justify-between gap-4 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink [&::-webkit-details-marker]:hidden",
  {
    variants: { size: { sm: "py-[18px] text-[13px] leading-5", md: "py-6 text-[15px] leading-6" } },
    defaultVariants: { size: "md" },
  },
);

const body = cva("text-[15px] leading-6 text-muted", {
  variants: { size: { sm: "-mt-[9px] max-w-[336px] pb-[17px]", md: "max-w-[660px] pb-6" } },
  defaultVariants: { size: "md" },
});

/**
 * Single-open accordion on native <details name>: keyboard and screen-reader
 * support, and exclusivity, with no client JS.
 */
export function Accordion({
  items,
  name,
  defaultOpen,
  indicator = "chevron",
  size = "md",
  className,
}: {
  items: AccordionItem[];
  name: string;
  defaultOpen?: string;
  indicator?: "chevron" | "plus";
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-line border-t border-line", className)}>
      {items.map((item) => (
        <details key={item.id} name={name} open={item.id === defaultOpen} className="group">
          <summary className={summary({ size })}>
            <GradientText>{item.title}</GradientText>
            {indicator === "plus" ? (
              <span className="mr-2 text-[10px]">
                <Plus className="group-open:hidden" />
                <Minus className="hidden group-open:block" />
              </span>
            ) : (
              <ChevronDown className="mr-2.5 shrink-0 -rotate-90 text-xs transition-transform group-open:rotate-0" />
            )}
          </summary>
          <p className={body({ size })}>{item.body}</p>
        </details>
      ))}
    </div>
  );
}

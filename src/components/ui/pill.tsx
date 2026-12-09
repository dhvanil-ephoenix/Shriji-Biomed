import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const pillVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-normal text-ink transition-colors",
  {
    variants: {
      variant: {
        solid: "bg-pill",
        tag: "bg-tag",
        white: "bg-white/90",
        outline: "border border-line",
      },
      size: {
        sm: "h-6 px-2.5 text-xs",
        md: "h-8 px-4 text-[13px]",
      },
      interactive: { true: "hover:bg-pill-hover focus-visible:outline-2 focus-visible:outline-ink", false: "" },
    },
    defaultVariants: { variant: "solid", size: "md", interactive: false },
  },
);

/** Static chip: category tags, sold-out badge, price. For nav pills use `pillVariants({ interactive: true })` on a Link. */
export function Pill({
  className,
  variant,
  size,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof pillVariants>) {
  return (
    <span className={cn(pillVariants({ variant, size }), className)} {...props}>
      {/* Category tags carry the brand gradient on their text; the pill keeps its grey fill. */}
      {variant === "tag" ? <span className="text-gradient-accent">{children}</span> : children}
    </span>
  );
}

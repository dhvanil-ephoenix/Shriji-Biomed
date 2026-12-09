import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const headingVariants = cva("font-normal text-ink", {
  variants: {
    size: {
      h2: "text-[28px] leading-8 tracking-[-0.02em]",
      h2sm: "text-2xl leading-8 tracking-[-0.02em]",
      h3: "text-[15px] leading-6",
    },
  },
  defaultVariants: { size: "h2" },
});

/**
 * Brand blue -> red text on an inline span, so the gradient spans the words rather than
 * the whole column, and restarts on each wrapped line (box-decoration-clone).
 */
export function GradientText({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("text-gradient-accent box-decoration-clone", className)} {...props} />;
}

export function Heading({
  as: Tag = "h2",
  size,
  tone = "gradient",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof headingVariants> & { as?: "h1" | "h2" | "h3" | "h4"; tone?: "gradient" | "plain" }) {
  return (
    <Tag className={cn(headingVariants({ size }), className)} {...props}>
      {tone === "gradient" ? <GradientText>{children}</GradientText> : children}
    </Tag>
  );
}

const textVariants = cva("", {
  variants: {
    tone: { default: "text-ink", muted: "text-muted" },
    size: { xs: "text-[13px] leading-5", sm: "text-[15px] leading-6" },
  },
  defaultVariants: { tone: "default", size: "sm" },
});

export function Text({
  tone,
  size,
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof textVariants>) {
  return <p className={cn(textVariants({ tone, size }), className)} {...props} />;
}

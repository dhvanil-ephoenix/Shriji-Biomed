import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-wait",
  {
    variants: {
      variant: {
        primary: "bg-ink text-white hover:bg-ink/85",
        secondary: "bg-pill text-ink hover:bg-pill-hover",
        outline: "border border-line text-ink hover:bg-pill",
        ghost: "text-ink hover:bg-pill",
      },
      size: {
        sm: "h-8 gap-2 px-4 text-[13px]",
        md: "h-10 gap-2 px-5 text-[15px]",
        lg: "h-12 gap-3 px-6 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { loading?: boolean };

/** For links styled as buttons, use `<Link className={buttonVariants({...})}>`. */
export function Button({ className, variant, size, loading, disabled, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    />
  );
}

export const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  {
    variants: {
      variant: {
        solid: "bg-pill text-ink hover:bg-pill-hover",
        ghost: "text-ink hover:bg-black/5",
        dark: "bg-ink text-white hover:bg-ink/85",
      },
      size: { sm: "size-5 text-[10px]", md: "size-8 text-sm", lg: "size-10 text-base" },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);

/** `aria-label` is required: icon-only buttons need an accessible name. */
export function IconButton({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof iconButtonVariants> & { "aria-label": string }) {
  return <button type={type} className={cn(iconButtonVariants({ variant, size }), className)} {...props} />;
}

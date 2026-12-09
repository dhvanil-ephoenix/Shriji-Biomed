import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8", className)} {...props} />;
}

/**
 * The page's shared 3-column grid (3 x 432px + 2 x 40px gaps at full width).
 * Items get min-w-0 so long content (e.g. a long dropdown label) truncates instead of
 * stretching the column past the screen.
 */
export function Grid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-10 [&>*]:min-w-0", className)} {...props} />;
}

/** Sections are 112px apart at desktop (56px + 56px). */
export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("py-10 lg:py-14", className)} {...props} />;
}

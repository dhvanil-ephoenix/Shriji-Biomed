import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { LOGO_HEIGHT, LOGO_WIDTH, MARK_BOX } from "./paths";

type SvgProps = { alt: string } & Omit<ComponentProps<"svg">, "viewBox" | "role">;

/**
 * The Shriji Biomed logo as vector art. It draws the symbol from <LogoDefs>
 * (rendered once in the layout), so it is safe in Client Components and costs
 * a few bytes per use. Size it by width; the height follows the aspect ratio.
 */
export function Logo({ alt, className, style, ...props }: SvgProps) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      role="img"
      aria-label={alt}
      className={cn("h-auto w-[114px] select-none", className)}
      // From the traced logo, so a new logo.png never leaves a stale ratio behind.
      style={{ aspectRatio: `${LOGO_WIDTH} / ${LOGO_HEIGHT}`, ...style }}
      {...props}
    >
      <use href="#sb-logo" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
    </svg>
  );
}

/** The cross + rat mark on its own: the viewBox crops the full logo to MARK_BOX. */
export function LogoMark({ alt, className, ...props }: SvgProps) {
  return (
    <svg
      viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.width} ${MARK_BOX.height}`}
      role="img"
      aria-label={alt}
      className={cn("aspect-square h-auto w-10 select-none", className)}
      {...props}
    >
      <use href="#sb-logo-mark" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
    </svg>
  );
}

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Play } from "./icons";
import { SmartImage } from "./smart-image";
import { GradientText } from "./typography";

/**
 * Image tile with an optional caption below the image and an optional play badge.
 * `play` is off by default: a play badge promises a video, so only set it on tiles that have one.
 */
export function MediaTile({
  caption,
  play = false,
  className,
  ...image
}: ComponentProps<typeof SmartImage> & { caption?: string; play?: boolean }) {
  return (
    <figure>
      <SmartImage {...image} className={cn("w-full", className)}>
        {play && (
          <span
            className="absolute left-1/2 top-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[10px] text-ink backdrop-blur"
            aria-hidden="true"
          >
            <Play />
          </span>
        )}
      </SmartImage>
      {caption && (
        <figcaption className="mt-3 text-center text-[15px] leading-6">
          <GradientText>{caption}</GradientText>
        </figcaption>
      )}
    </figure>
  );
}

import { cva, type VariantProps } from "class-variance-authority";
import Image from "next/image";
import { cn } from "@/lib/cn";

const frame = cva("relative overflow-hidden bg-surface", {
  variants: {
    shape: {
      card: "rounded-card",
      circle: "aspect-square rounded-full",
      pill: "rounded-full",
    },
  },
  defaultVariants: { shape: "card" },
});

type Props = VariantProps<typeof frame> & {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  /** "eager" for images that can be the LCP without being the page's one preloaded image. */
  loading?: "eager" | "lazy";
  /** 75 (default) or 90; must be listed in next.config `images.qualities`. */
  quality?: 75 | 90;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
};

/** Fixed-shape image frame. Size it with aspect/width classes; renders a tinted block when `src` is absent. */
export function SmartImage({ src, alt, shape, sizes = "100vw", priority, loading, quality, className, imgClassName, children }: Props) {
  return (
    // data-image: ImageGuard blocks right-click/drag anywhere on the frame, including overlays.
    <div data-image="" className={cn(frame({ shape }), className)}>
      {src && (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} loading={loading} quality={quality} draggable={false} className={cn("object-cover", imgClassName)} />
      )}
      {children}
    </div>
  );
}

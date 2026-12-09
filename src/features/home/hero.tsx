import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { SmartImage } from "@/components/ui/smart-image";
import { IMAGES } from "@/config/site";
import { richTags } from "@/i18n/rich";
import { cn } from "@/lib/cn";

// Concave 40px fillets where the caption tab meets the hero's top edge.
const fillet = "absolute top-0 size-10";

/**
 * Fills whatever height its parent leaves (see HomeIntro): the image stretches
 * to the bottom of the first screen. Its bottom gap (16px / 24px) is smaller
 * than the cards' top padding below (24px / 40px), so at the top of the page
 * the service cards always start just below the fold.
 * Not wrapped in a reveal: the hero image is the page's largest paint and shows as the splash fades.
 */
export function Hero() {
  const t = useTranslations("Home.hero");
  const caption = t.rich("caption", {
    ...richTags,
    // A drawn 5px dot (bigger than a "·" glyph); screen readers hear a comma instead.
    dot: () => (
      <>
        <span aria-hidden="true" className="mx-2.5 inline-block size-[5px] -translate-y-0.5 rounded-full bg-linear-to-r from-brand-blue to-brand-red align-middle" />
        <span className="sr-only">, </span>
      </>
    ),
  });

  return (
    <Container className="flex min-h-0 flex-1 flex-col pb-4 lg:pb-6">
      <div className="relative min-h-[280px] flex-1">
        <SmartImage
          src={IMAGES.hero}
          alt={t("alt")}
          priority
          sizes="(min-width: 1440px) 1376px, 100vw"
          className="absolute inset-0"
        />
        {/* sm and up: the caption hangs from the hero's top edge as a tab. Lines are fixed in the
            message (<br>), two items each, so a separator dot never starts or ends a line. */}
        <div className="absolute left-1/2 top-0 hidden w-[360px] -translate-x-1/2 rounded-b-card bg-background px-6 pb-8 pt-6 text-center text-[15px] leading-6 sm:block">
          <span
            aria-hidden="true"
            className={cn(fillet, "right-full bg-[radial-gradient(circle_farthest-side_at_0_100%,transparent_97%,var(--background)_100%)]")}
          />
          <span
            aria-hidden="true"
            className={cn(fillet, "left-full bg-[radial-gradient(circle_farthest-side_at_100%_100%,transparent_97%,var(--background)_100%)]")}
          />
          <p className="text-gradient-shimmer">{caption}</p>
        </div>
        {/* Phones: a tab would nearly span the hero and leave thin slivers of image beside it,
            so the caption sits on a frosted card along the image's bottom edge instead. */}
        {/* Only one of the two captions is ever displayed (sm:hidden / hidden sm:block), so assistive tech reads it once. */}
        {/* The gradient sits on an inner span: clipping the card's own background to the text would drop its frosted fill. */}
        <p className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/80 px-4 py-3 text-center text-xs leading-5 backdrop-blur-md sm:hidden">
          <span className="text-gradient-shimmer">{caption}</span>
        </p>
      </div>
    </Container>
  );
}

/**
 * The home page's first screen: tagline + hero, exactly one screen tall below
 * the 88px header (svh, so mobile browser bars don't make it jump), with a
 * floor so very short screens still get a usable hero.
 */
export function HomeIntro({ children }: { children: React.ReactNode }) {
  return <div className="flex h-[calc(100svh-88px)] min-h-[520px] flex-col">{children}</div>;
}

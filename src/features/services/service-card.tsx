import { useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/ui/icons";
import { Pill, pillVariants } from "@/components/ui/pill";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import { servicePath, type Service } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

/** The approved product card, carrying a service: image, tag, title, summary, "Learn more" pill. */
/** `eager`: the card can be the page's largest paint (first row under the page header). */
/** `showImage={false}`: a text-only card on a soft panel; the tag moves above the title. */
export function ServiceCard({
  service,
  number,
  eager,
  showImage = true,
}: {
  service: Service;
  number?: number;
  eager?: boolean;
  showImage?: boolean;
}) {
  const t = useTranslations("Services.items");
  const tc = useTranslations("Common");
  const href = servicePath(service.slug);

  return (
    <article className={cn("flex h-full flex-col items-center text-center", !showImage && "rounded-card bg-surface-soft p-6 sm:p-8")}>
      {/* Image repeats the title link; hidden from keyboard/screen readers to avoid a duplicate stop. */}
      {showImage ? (
        <Link href={href} tabIndex={-1} aria-hidden="true" className="group block w-full">
          <SmartImage
            src={service.image}
            alt={t(`${service.id}.alt`)}
            sizes="(min-width: 1024px) 432px, (min-width: 768px) 45vw, 100vw"
            quality={90}
            loading={eager ? "eager" : undefined}
            className="aspect-[432/559] w-full"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          >
            {number !== undefined && (
              <Pill variant="white" className="absolute left-4 top-4">
                {String(number).padStart(2, "0")}
              </Pill>
            )}
            <Pill variant="tag" className="absolute right-4 top-4">
              {t(`${service.id}.tag`)}
            </Pill>
          </SmartImage>
        </Link>
      ) : (
        <Pill variant="tag">{t(`${service.id}.tag`)}</Pill>
      )}
      <Heading as="h3" size="h3" className="mt-6 max-w-[380px]">
        <Link href={href} className="hover:underline">
          {t(`${service.id}.title`)}
        </Link>
      </Heading>
      <Text size="xs" tone="muted" className="mt-2.5 max-w-[380px]">
        {t(`${service.id}.summary`)}
      </Text>
      {/* mt-auto keeps the pills on one line across a row of cards with different summary lengths. */}
      <div className="mt-auto pt-3">
        {/* Brand gradient fill with white text; it dims slightly on hover. */}
        <Link
          href={href}
          className={cn(
            pillVariants({ interactive: true }),
            "bg-linear-to-r from-brand-blue to-brand-red px-5 text-white transition-opacity hover:opacity-90",
          )}
        >
          <span className="sr-only">{t(`${service.id}.title`)}: </span>
          {tc("learnMore")}
          <ArrowUpRight className="text-[10px]" />
        </Link>
      </div>
    </article>
  );
}

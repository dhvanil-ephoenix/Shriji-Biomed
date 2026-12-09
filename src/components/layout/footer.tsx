import { useTranslations } from "next-intl";
import { Logo } from "@/components/logo";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container, Grid } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/icons";
import { Heading } from "@/components/ui/typography";
import { ENQUIRY_HREF, PAGES, site } from "@/config/site";
import { Link } from "@/i18n/navigation";

const COLUMNS = [
  ["services", "expertise", "industries"],
  ["about", "contact"],
] as const;

/**
 * Agency credit with UTM tags so ePhoenix's analytics attribute these visits to this
 * site's footer. rel="noopener" without "noreferrer" keeps the referrer as well.
 */
const CREDIT_URL =
  "https://ephoenixsolutions.com/?utm_source=shrijibiomed&utm_medium=referral&utm_campaign=client_site_credit&utm_content=footer";

export function Footer() {
  const t = useTranslations("Footer");
  const tn = useTranslations("Nav");
  const tc = useTranslations("Common");

  return (
    <footer className="pt-10 lg:pt-14">
      <Container>
        <Reveal>
          {/* The card shares the page grid; columns keep their own 32px insets. */}
          <Grid className="rounded-panel bg-surface-soft p-6 sm:p-8 lg:min-h-[255px] lg:px-0 lg:py-8">
            <div className="flex flex-col justify-between gap-6 lg:pl-8">
              <Heading size="h2sm" tone="plain" className="max-w-[320px]">
                {t("title")}
              </Heading>
              <Logo alt={tn("logoAlt")} className="w-[180px] lg:w-[200px]" />
            </div>
            <div>
              <address className="not-italic text-[13px] leading-6">
                <p className="max-w-[310px]">{site.address.street}, {site.address.locality} {site.address.postalCode}</p>
                <p>
                  <a href={`mailto:${site.email}`} className="hover:underline">
                    {site.email}
                  </a>
                </p>
                <p>
                  <a href={site.phoneHref} className="hover:underline">
                    {site.phone}
                  </a>
                </p>
              </address>
              <Link href={ENQUIRY_HREF} className={buttonVariants({ size: "sm", className: "mt-6 gap-3" })}>
                {tc("sendEnquiry")}
                <ArrowUpRight className="text-[10px]" />
              </Link>
            </div>
            <nav aria-label={t("links")} className="flex gap-10 text-[13px] leading-8 lg:-mt-1 lg:justify-self-end lg:pr-8">
              {COLUMNS.map((col, i) => (
                <ul key={i}>
                  {col.map((key) => (
                    <li key={key}>
                      <Link href={PAGES[key]} className="text-gradient-hover hover:underline">
                        {tn(key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </nav>
          </Grid>
        </Reveal>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 pt-7 text-[13px] leading-5 text-muted">
          <p>{t("copyright", { year: 2026 })}</p>
          <p>
            {t.rich("credit", {
              link: (chunks) => (
                <a href={CREDIT_URL} target="_blank" rel="noopener" className="text-ink hover:underline">
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>
      </Container>
    </footer>
  );
}

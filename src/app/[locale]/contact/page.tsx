import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Grid, Section } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/icons";
import { Pill } from "@/components/ui/pill";
import { Heading, Text } from "@/components/ui/typography";
import { ENQUIRY_ANCHOR, IMAGES, PAGES, SERVICES, servicePath, site } from "@/config/site";
import { ContactForm } from "@/features/contact/contact-form";
import { WhyChoose } from "@/features/home/why-choose";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/metadata";
import { pageSchema } from "@/lib/schema";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Contact" });
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: PAGES.contact });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  resolveLocale((await params).locale);
  const t = await getTranslations("Contact");
  const ts = await getTranslations("Services.items");
  const services = SERVICES.map((s) => ts(`${s.id}.title`));
  const [aboutIntro] = (await getTranslations("About")).raw("paragraphs") as string[];

  const row = "border-t border-line py-4";
  const term = "text-[13px] leading-5 text-muted";
  const value = "mt-1 text-[15px] leading-6";

  return (
    <>
      <JsonLd build={(origin) => pageSchema(origin, "ContactPage", { name: t("title"), path: PAGES.contact })} />
      <PageHeader
        trail={[{ name: t("eyebrow"), path: PAGES.contact }]}
        title={t("title")}
        intro={t("intro")}
        image={IMAGES.pageContact}
        imageAlt={t("imageAlt")}
      />
      <Section>
        <Container>
          <Grid className="items-start">
            <Reveal>
              <Heading size="h2sm">{t("details.title")}</Heading>
              <dl className="mt-6 border-b border-line">
                <div className={row}>
                  <dt className={term}>{t("details.office")}</dt>
                  <dd className={value}>
                    <address className="not-italic">
                      {site.address.street}, {site.address.locality} {site.address.postalCode}
                    </address>
                  </dd>
                </div>
                <div className={row}>
                  <dt className={term}>{t("details.email")}</dt>
                  <dd className={value}>
                    <a href={`mailto:${site.email}`} className="hover:underline">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className={row}>
                  <dt className={term}>{t("details.phone")}</dt>
                  <dd className={value}>
                    <a href={site.phoneHref} className="hover:underline">
                      {site.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.1} className="rounded-panel bg-surface-soft p-6 sm:p-8 md:col-span-2">
              {/* #enquiry: target of every "Send an enquiry" button. The scroll margin (inline, to beat the
                  global [id] rule) clears the fixed header and the card padding and leaves ~56px of air above the card. */}
              <Heading id={ENQUIRY_ANCHOR} size="h2sm" style={{ scrollMarginTop: "9.625rem" }}>
                {t("form.title")}
              </Heading>
              <div className="mt-6">
                <ContactForm services={services} />
              </div>
            </Reveal>
          </Grid>
        </Container>
      </Section>

      {/* Services we offer: its own section (not squeezed under the contact details), styled like
          the services mega menu, so visitors can check a service before enquiring. */}
      <Section>
        <Container>
          <Grid className="items-start">
            <Reveal>
              <Heading>{t("details.services")}</Heading>
              <Text tone="muted" className="mt-4">
                {aboutIntro}
              </Text>
            </Reveal>
            <RevealGroup className="md:col-span-2">
              <ul className="grid gap-3 sm:grid-cols-2">
                {SERVICES.map((s, i) => (
                  <RevealItem as="li" key={s.id}>
                    <Link
                      href={servicePath(s.slug)}
                      className="group flex h-full items-center gap-4 rounded-2xl bg-surface-soft p-5 transition-colors hover:bg-pill focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      <span className="min-w-0 flex-1">
                        <Pill variant="tag" size="sm">
                          {ts(`${s.id}.tag`)}
                        </Pill>
                        <span className="mt-2 block text-[15px] leading-6 text-ink">{services[i]}</span>
                      </span>
                      <ArrowUpRight className="shrink-0 text-[10px] text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </RevealItem>
                ))}
              </ul>
            </RevealGroup>
          </Grid>
        </Container>
      </Section>

      <WhyChoose expanded />
    </>
  );
}

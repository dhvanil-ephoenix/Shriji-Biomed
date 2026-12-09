import { useTranslations } from "next-intl";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui/container";
import { ArrowUpRight, ChevronDown } from "@/components/ui/icons";
import { pillVariants } from "@/components/ui/pill";
import { PAGES, SERVICES, servicePath } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ServicesMegaMenu } from "./services-mega-menu";
import { ServicesNavItem } from "./services-nav-item";
import { StickyHeader } from "./sticky-header";

const NAV = [
  { key: "expertise", href: PAGES.expertise },
  { key: "industries", href: PAGES.industries },
  { key: "about", href: PAGES.about },
] as const;

export function Header() {
  const t = useTranslations("Nav");
  const ts = useTranslations("Services.items");
  const tc = useTranslations("Common");
  const pill = pillVariants({ interactive: true });
  // The current page's pill is dark, like the Contact button. The dark shape is drawn by
  // NavLink's indicator (it glides between pills on navigation); the pill itself turns its
  // own background off and its text white, with a colour crossfade.
  const activePill = "bg-transparent text-white hover:bg-transparent duration-300";
  const contactPill =
    "inline-flex h-8 items-center justify-center rounded-full bg-ink text-[13px] text-white transition-colors group-hover/contact:bg-ink/85";

  return (
    <StickyHeader>
      {/* 88px tall at the top of the page (24px padding + 40px row), 64px once scrolled. */}
      <Container className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-6 transition-[padding] duration-300 ease-out group-data-[scrolled=true]/header:py-3">
        <nav aria-label={t("main")} className="flex items-center">
          {/* Below lg: full-height menu panel (client component; text is translated here on the server). */}
          <div className="lg:hidden">
            <MobileMenu
              services={SERVICES.map((s) => ({
                href: servicePath(s.slug),
                title: ts(`${s.id}.title`),
                tag: ts(`${s.id}.tag`),
                image: s.image,
                alt: ts(`${s.id}.alt`),
              }))}
              labels={{
                menu: t("menu"),
                close: t("close"),
                services: t("services"),
                allServices: t("allServices"),
                expertise: t("expertise"),
                industries: t("industries"),
                about: t("about"),
                contact: t("contact"),
                sendEnquiry: tc("sendEnquiry"),
              }}
            />
          </div>

          <ul className="hidden items-center gap-2 lg:flex">
            {/* Services: the mega menu opens on hover and keyboard focus (CSS only); the pill links to /services.
                The <li> is deliberately not `relative`, so the panel spans the whole header. */}
            <ServicesNavItem>
              <NavLink href={PAGES.services} section className={cn(pill, "gap-1")} activeClassName={activePill} indicator="header-active" indicatorClassName="bg-ink">
                {t("services")}
                <ChevronDown className="text-[10px] transition-transform group-hover:rotate-180 group-has-[:focus-visible]:rotate-180 group-data-[closed=true]:rotate-0!" />
              </NavLink>
              <ServicesMegaMenu />
            </ServicesNavItem>
            {NAV.map(({ key, href }) => (
              <li key={key}>
                <NavLink href={href} className={pill} activeClassName={activePill} indicator="header-active" indicatorClassName="bg-ink">
                  {t(key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/" aria-label={t("home")} className="block">
          {/* Full logo (mark + name); the splash glides its logo into this one. 60px tall at the top
              of the page (centred in the 88px header, 14px clear above and below), 40px once scrolled.
              Phones scale up less so it clears the menu button and the Contact pill. */}
          <Logo
            alt={t("logoAlt")}
            data-logo-target
            className="w-[120px] scale-125 transition-transform duration-300 ease-out sm:scale-[1.5] group-data-[scrolled=true]/header:scale-100"
          />
        </Link>

        {/* Primary action: dark pill + arrow circle, which lighten together on hover. */}
        <NavLink
          href={PAGES.contact}
          className="group/contact flex items-center justify-self-end gap-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          activeClassName=""
        >
          <span className={cn(contactPill, "px-4")}>{t("contact")}</span>
          <span className={cn(contactPill, "hidden w-8 sm:inline-flex")} aria-hidden="true">
            <ArrowUpRight className="text-[10px] transition-transform group-hover/contact:-translate-y-px group-hover/contact:translate-x-px" />
          </span>
        </NavLink>
      </Container>
    </StickyHeader>
  );
}

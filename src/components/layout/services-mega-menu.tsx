import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/icons";
import { Pill } from "@/components/ui/pill";
import { SmartImage } from "@/components/ui/smart-image";
import { Heading, Text } from "@/components/ui/typography";
import { IMAGES, PAGES, SERVICES, servicePath } from "@/config/site";
import { cn } from "@/lib/cn";
import { NavLink } from "./nav-link";

/** Fillets and edge lines: shown only when the panel is attached to the scrolled header. */
const attached = "absolute top-0 group-data-[mode=floating]:hidden";

/**
 * Full-width services panel under the header. Rendered inside the Services
 * <li class="group"> (ServicesNavItem); the header (fixed, so positioned) is its
 * containing block, so `inset-x-0` spans the page. Shown by CSS on hover or
 * keyboard focus; hidden after a link click until the pointer leaves.
 */
export function ServicesMegaMenu() {
  const t = useTranslations("Services");
  const tn = useTranslations("Nav");
  const tc = useTranslations("Home");

  return (
    <div
      className={cn(
        // Fades in and out in place (no slide), so it never jumps while closing.
        "invisible absolute inset-x-0 top-full opacity-0 transition-[opacity,visibility] duration-200",
        // The panel's own box starts right under the Services pill, so the gap is padding of this
        // element and the pointer stays inside the menu all the way down: no hover gap. The pill's
        // bottom is 28px above the header's edge in the 88px header (floating look) and 16px in
        // the 64px one (attached look); +2px leaves no sub-pixel seam. The header holds its height
        // while the menu is open, so the look and the gap always agree.
        "-mt-[18px] pt-[18px] group-data-[mode=floating]:-mt-[30px] group-data-[mode=floating]:pt-[30px]",
        // Opens at once; closes after 150ms, so a quick diagonal move can't drop it.
        "delay-150 group-hover:visible group-hover:opacity-100 group-hover:delay-[0ms]",
        "group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-has-[:focus-visible]:delay-[0ms]",
        // Closed after a link click / Escape (see ServicesNavItem); wins over hover and focus, no delay.
        "group-data-[closed=true]:invisible! group-data-[closed=true]:opacity-0! group-data-[closed=true]:delay-[0ms]!",
        // The outline's header lines run to the page edges; clip them so they never scroll sideways.
        "overflow-x-clip",
      )}
    >
      {/* Two looks, picked when the menu opens and held while it is open (ServicesNavItem's data-mode):
          - Scrolled: the header has a hairline, so the panel hangs from it like a tab: square
            top corners, no top border, concave 40px fillets, and one continuous 1px outline:
            header line -> fillet arc -> side -> rounded bottom -> side -> fillet arc -> header
            line. The before/after covers hide the side borders' top 40px, where the arcs take over.
          - At the top of the page the header has no line, so lines running to the page edges
            would appear from nowhere. The panel is a floating card instead: 8px below the
            header, white, fully rounded and outlined, no fillets or edge lines. */}
      <Container className="group-data-[mode=floating]:pt-2">
        <div
          className={cn(
            "relative grid grid-cols-3 gap-10 rounded-b-panel border-x border-b border-line bg-background p-8 shadow-[0_28px_60px_-28px_rgb(0_0_0/0.2)]",
            "before:absolute before:-left-px before:top-0 before:h-10 before:w-px before:bg-background",
            "after:absolute after:-right-px after:top-0 after:h-10 after:w-px after:bg-background",
            "group-data-[mode=floating]:rounded-panel group-data-[mode=floating]:border-t group-data-[mode=floating]:bg-white",
            "group-data-[mode=floating]:before:hidden group-data-[mode=floating]:after:hidden",
          )}
        >
          <span aria-hidden="true" className={cn(attached, "right-[calc(100%+40px)] h-px w-screen bg-line")} />
          <span
            aria-hidden="true"
            className={cn(attached, "right-full size-10 bg-[radial-gradient(circle_farthest-side_at_0_100%,transparent_39px,var(--line)_39px,var(--line)_40px,var(--background)_40px)]")}
          />
          <span
            aria-hidden="true"
            className={cn(attached, "left-full size-10 bg-[radial-gradient(circle_farthest-side_at_100%_100%,transparent_39px,var(--line)_39px,var(--line)_40px,var(--background)_40px)]")}
          />
          <span aria-hidden="true" className={cn(attached, "left-[calc(100%+40px)] h-px w-screen bg-line")} />
          <div className="flex flex-col">
            <Heading size="h2sm">
              {t("title")}
            </Heading>
            <Text tone="muted" size="xs" className="mt-3">
              {t("intro")}
            </Text>
            {/* Grows to fill the column, which stretches to the services list's height, so the
                button's bottom lines up with the last service row. */}
            <SmartImage
              src={IMAGES.homeServices}
              alt={tc("services.alt")}
              sizes="380px"
              className="mt-6 min-h-40 flex-1 rounded-[1.25rem]"
            />
            <NavLink
              href={PAGES.services}
              activeClassName=""
              className={buttonVariants({ size: "sm", className: "mt-6 gap-3 self-start" })}
            >
              {tn("allServices")}
              <ArrowUpRight className="text-[10px]" />
            </NavLink>
          </div>
          <ul className="col-span-2 grid grid-cols-2 content-start gap-x-6 gap-y-2">
            {SERVICES.map((s, i) => (
              <li key={s.id}>
                <NavLink
                  href={servicePath(s.slug)}
                  activeClassName="bg-pill"
                  className="group/item flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-pill focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <SmartImage src={s.image} alt={t(`items.${s.id}.alt`)} sizes="72px" className="size-[72px] shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[13px] leading-5 text-muted">
                      {String(i + 1).padStart(2, "0")}
                      <Pill variant="tag" size="sm">
                        {t(`items.${s.id}.tag`)}
                      </Pill>
                    </span>
                    <span className="mt-1 block text-[15px] leading-5 text-ink">{t(`items.${s.id}.title`)}</span>
                  </span>
                  <ArrowUpRight className="shrink-0 text-[10px] text-muted transition-transform group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5" />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}

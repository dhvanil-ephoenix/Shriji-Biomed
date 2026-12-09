import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";

/**
 * Tagline plus the experience line under it. The header takes 88px at the top
 * of the page (24px more than the reference's 64px) and the subline 32px, so
 * the paddings are reduced by those amounts to keep the hero at y=304.
 */
export function Tagline() {
  const t = useTranslations("Home");

  return (
    <Container className="pb-10 pt-6 text-center lg:pb-[79px] lg:pt-[71px]">
      <Reveal>
        <h1 className="text-gradient-accent inline-block text-[22px] font-normal leading-[34px] tracking-[-0.02em] sm:text-[28px]">
          {t("tagline")}
        </h1>
        <p className="mt-3 text-[13px] leading-5 text-muted">{t("experience")}</p>
      </Reveal>
    </Container>
  );
}

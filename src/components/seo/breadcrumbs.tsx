import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { JsonLd } from "./json-ld";

/** Visible trail plus matching BreadcrumbList data. `trail` excludes Home; the last item is the current page. */
export async function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const t = await getTranslations("Breadcrumbs");
  const crumbs: Crumb[] = [{ name: t("home"), path: "/" }, ...trail];

  return (
    <>
      <nav aria-label={t("label")}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-5 text-muted">
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="hover:text-ink">
                      {c.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd build={(origin) => breadcrumbSchema(origin, crumbs)} />
    </>
  );
}

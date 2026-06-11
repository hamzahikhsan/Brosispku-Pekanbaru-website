import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAreas, getCategories, getLocations } from "@/lib/api";
import Breadcrumb from "@/components/Breadcrumb";
import { cx, badgeClassForGroup } from "@/lib/utils";

export async function generateMetadata() {
  const t = await getTranslations("guide");
  return { title: `${t("title")} - BroSisPKU` };
}

export default async function GuidePage() {
  const t = await getTranslations("guide");
  const tBreadcrumb = await getTranslations("breadcrumb");
  const tNav = await getTranslations("nav");
  const locale = await getLocale();

  const areas = getAreas();
  const locations = getLocations();
  const categories = getCategories();
  const groups = ["kuliner", "bisnis", "info"] as const;
  const groupLabels: Record<(typeof groups)[number], string> = {
    kuliner: tNav("groupKuliner"),
    bisnis: tNav("tempatLayanan"),
    info: tNav("groupInfoKota"),
  };

  const toc = [
    { id: "kawasan", label: tBreadcrumb("kawasan") },
    { id: "lokasi", label: tBreadcrumb("lokasi") },
    { id: "kategori", label: tBreadcrumb("kategori") },
  ];

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("title") }]} />

      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label={t("tableOfContents")} className="sticky top-24 flex flex-col gap-2">
            <h2 className="mb-1 text-caption font-semibold uppercase text-ink-500">{t("tableOfContents")}</h2>
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-ui text-ink-600 hover:text-brand-500 hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="flex flex-col gap-12">
          <header>
            <h1 className="text-h1 text-ink-900">{t("title")}</h1>
            <p className="mt-2 max-w-2xl text-body text-ink-600">{t("subtitle")}</p>
          </header>

          <section id="kawasan">
            <h2 className="mb-5 text-h2 text-ink-900">{tBreadcrumb("kawasan")}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {areas.map((area) => {
                const name = area.name_i18n?.[locale] ?? area.name;
                return (
                  <Link key={area.slug} href={`/kawasan/${area.slug}`} className="card flex items-center justify-between p-4 hover:shadow-z2">
                    <span className="text-ui font-medium text-ink-900">{name}</span>
                    <span className="text-caption text-brand-500">→</span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section id="lokasi">
            <h2 className="mb-5 text-h2 text-ink-900">{tBreadcrumb("lokasi")}</h2>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <Link key={loc.slug} href={`/lokasi/${loc.slug}`} className="chip">
                  {loc.name}
                </Link>
              ))}
            </div>
          </section>

          <section id="kategori">
            <h2 className="mb-5 text-h2 text-ink-900">{tBreadcrumb("kategori")}</h2>
            <div className="flex flex-col gap-6">
              {groups.map((group) => (
                <div key={group}>
                  <h3 className="mb-3 text-h3-card text-ink-900">{groupLabels[group]}</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories
                      .filter((c) => c.group === group)
                      .map((c) => (
                        <Link key={c.slug} href={`/kategori/${c.slug}`} className={cx("badge", badgeClassForGroup(c.group))}>
                          {c.name}
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

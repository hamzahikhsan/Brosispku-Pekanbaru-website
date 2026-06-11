"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { cx } from "@/lib/utils";
import type { Category, Location } from "@/lib/types";

const QUICK_SLUGS = ["coffee-shop", "restoran", "street-food", "minuman", "kafe", "jajanan"];

export default function FilterBar({
  categories,
  locations,
  totalResults,
}: {
  categories: Category[];
  locations: Location[];
  totalResults: number;
}) {
  const t = useTranslations("filter");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [modalOpen, setModalOpen] = useState(false);

  const activeCategories = searchParams.getAll("kategori");
  const activeLocations = searchParams.getAll("lokasi");
  const activeMealtimes = searchParams.getAll("waktu");
  const sort = searchParams.get("sort") ?? "terbaru";

  const mealtimeCategories = useMemo(() => categories.filter((c) => c.group === "mealtime"), [categories]);
  const kulinerCategories = useMemo(() => categories.filter((c) => c.group === "kuliner"), [categories]);
  const bisnisCategories = useMemo(() => categories.filter((c) => c.group === "bisnis"), [categories]);
  const infoCategories = useMemo(() => categories.filter((c) => c.group === "info"), [categories]);

  const quickChips = useMemo(
    () => categories.filter((c) => QUICK_SLUGS.includes(c.slug)),
    [categories]
  );

  function buildUrl(updater: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    updater(params);
    params.delete("page");
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  function toggleParam(key: string, value: string) {
    router.push(
      buildUrl((params) => {
        const values = params.getAll(key);
        params.delete(key);
        if (values.includes(value)) {
          values.filter((v) => v !== value).forEach((v) => params.append(key, v));
        } else {
          [...values, value].forEach((v) => params.append(key, v));
        }
      })
    );
  }

  function setSort(value: string) {
    router.push(
      buildUrl((params) => {
        if (value === "terbaru") params.delete("sort");
        else params.set("sort", value);
      })
    );
  }

  const activeCount = activeCategories.length + activeLocations.length + activeMealtimes.length;

  function clearAll() {
    router.push(pathname);
    setModalOpen(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {quickChips.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => toggleParam("kategori", c.slug)}
            className={cx("chip", activeCategories.includes(c.slug) && "chip-active")}
            aria-pressed={activeCategories.includes(c.slug)}
          >
            {c.name}
          </button>
        ))}

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label={t("sort")}
          className="rounded-nav border border-line bg-white px-3 py-2 text-ui text-ink-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          <option value="terbaru">{t("sortNewest")}</option>
          <option value="populer">{t("sortPopular")}</option>
        </select>

        <button type="button" onClick={() => setModalOpen(true)} className="chip inline-flex items-center gap-1.5">
          <SlidersHorizontal size={14} aria-hidden="true" />
          {t("filterTitle")}
          {activeCount > 0 && <span className="ms-1 rounded-full bg-brand-500 px-1.5 text-[11px] text-white">{activeCount}</span>}
        </button>

        {activeCount > 0 && (
          <button type="button" onClick={clearAll} className="text-caption text-ink-500 underline hover:text-brand-500">
            {tCommon("clearFilters")}
          </button>
        )}
      </div>

      <p aria-live="polite" className="text-caption text-ink-500">
        {tCommon("showingResults", { count: totalResults })}
      </p>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" role="dialog" aria-modal="true" aria-label={t("filterTitle")}>
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-card bg-white sm:rounded-card">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-h3-card text-ink-900">{t("filterTitle")}</h2>
              <button type="button" onClick={() => setModalOpen(false)} aria-label={tCommon("close")} className="text-ink-500 hover:text-ink-900">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <FilterGroup title={t("mealtime")} items={mealtimeCategories} active={activeMealtimes} onToggle={(slug) => toggleParam("waktu", slug)} />
              <FilterGroup title={`${t("category")} - Kuliner`} items={kulinerCategories} active={activeCategories} onToggle={(slug) => toggleParam("kategori", slug)} />
              <FilterGroup title={`${t("category")} - Bisnis`} items={bisnisCategories} active={activeCategories} onToggle={(slug) => toggleParam("kategori", slug)} />
              <FilterGroup title={`${t("category")} - Info`} items={infoCategories} active={activeCategories} onToggle={(slug) => toggleParam("kategori", slug)} />
              <FilterGroup
                title={t("location")}
                items={locations.map((l) => ({ slug: l.slug, name: l.name }))}
                active={activeLocations}
                onToggle={(slug) => toggleParam("lokasi", slug)}
              />
            </div>

            <div className="flex gap-2 border-t border-line px-5 py-4">
              <button type="button" onClick={clearAll} className="btn-ghost flex-1 justify-center">
                {tCommon("clearFilters")}
              </button>
              <button type="button" onClick={() => setModalOpen(false)} className="btn-primary flex-1 justify-center">
                {tCommon("apply")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  title,
  items,
  active,
  onToggle,
}: {
  title: string;
  items: Array<{ slug: string; name: string }>;
  active: string[];
  onToggle: (slug: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <fieldset className="mb-5">
      <legend className="mb-2 text-ui font-semibold text-ink-900">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => onToggle(item.slug)}
            className={cx("chip", active.includes(item.slug) && "chip-active")}
            aria-pressed={active.includes(item.slug)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

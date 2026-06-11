"use client";

import { useMemo } from "react";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { getEvents, getPastEvents, getCategories } from "@/lib/api";
import { cx } from "@/lib/utils";
import EventCard from "./EventCard";
import EmptyState from "./EmptyState";

const RANGES = ["minggu-ini", "bulan-ini", "semua", "lewat"] as const;

export default function EventList() {
  const t = useTranslations("event");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const range = (searchParams.get("range") as (typeof RANGES)[number]) ?? "minggu-ini";
  const category = searchParams.get("kategori") ?? undefined;
  const categories = useMemo(() => getCategories(), []);

  const events = useMemo(() => {
    if (range === "lewat") return getPastEvents();
    return getEvents({ range, category });
  }, [range, category]);

  function setRange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "minggu-ini") params.delete("range");
    else params.set("range", value);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function setCategory(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) params.delete("kategori");
    else params.set("kategori", value);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        {RANGES.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={cx("chip", range === r && "chip-active")}
            aria-pressed={range === r}
          >
            {t(r === "minggu-ini" ? "thisWeek" : r === "bulan-ini" ? "thisMonth" : r === "semua" ? "all" : "past")}
          </button>
        ))}

        <select
          value={category ?? ""}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={t("category")}
          className="rounded-nav border border-line bg-white px-3 py-2 text-ui text-ink-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          <option value="">{t("category")}</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {events.length === 0 ? (
        <EmptyState title={t("noEvents")} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

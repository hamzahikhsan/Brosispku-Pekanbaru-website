"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin } from "lucide-react";
import { getAllPosts, getCategories } from "@/lib/api";
import { badgeClassForCategory, cx } from "@/lib/utils";
import type { MapMarker } from "./MapView";

const MapView = dynamic(() => import("./MapView"), { ssr: false, loading: () => <div className="h-[500px] animate-pulse rounded-card bg-surface" /> });

const QUICK_SLUGS = ["coffee-shop", "restoran", "street-food", "minuman", "kafe", "jajanan"];

export default function MapPageClient() {
  const t = useTranslations("map");
  const tNav = useTranslations("nav");
  const categories = useMemo(() => getCategories(), []);
  const quickChips = useMemo(() => categories.filter((c) => QUICK_SLUGS.includes(c.slug)), [categories]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const places = useMemo(() => {
    return getAllPosts().filter((p) => p.place && (!activeCategory || p.categories.includes(activeCategory)));
  }, [activeCategory]);

  const markers: MapMarker[] = places.map((p) => ({
    id: p.id,
    lat: p.place!.lat,
    lng: p.place!.lng,
    title: p.title,
    href: `/post/${p.id}/${p.slug}`,
    badgeLabel: categories.find((c) => c.slug === p.categories[0])?.name,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory(null)}
          className={cx("chip", activeCategory === null && "chip-active")}
          aria-pressed={activeCategory === null}
        >
          {tNav("semuaKategori")}
        </button>
        {quickChips.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setActiveCategory(c.slug)}
            className={cx("chip", activeCategory === c.slug && "chip-active")}
            aria-pressed={activeCategory === c.slug}
          >
            {c.name}
          </button>
        ))}
      </div>

      <MapView markers={markers} />

      <div>
        <h2 className="mb-3 text-h3-card text-ink-900">{t("listView")}</h2>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => {
            const cat = categories.find((c) => c.slug === p.categories[0]);
            return (
              <li key={p.id}>
                <Link href={`/post/${p.id}/${p.slug}`} className="card flex items-center gap-3 p-3 hover:shadow-z2">
                  <MapPin size={18} className="shrink-0 text-brand-500" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="line-clamp-1 text-ui font-medium text-ink-900">{p.title}</p>
                    {cat && <span className={cx("badge", badgeClassForCategory(p.categories[0], categories))}>{cat.name}</span>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

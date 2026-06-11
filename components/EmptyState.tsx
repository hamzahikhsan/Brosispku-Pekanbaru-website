"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SearchX } from "lucide-react";
import { getCategories } from "@/lib/api";

const popularSlugs = ["coffee-shop", "restoran", "street-food", "minuman"];

export default function EmptyState({ title, suggestion }: { title?: string; suggestion?: string }) {
  const t = useTranslations("common");
  const categories = getCategories();
  const popular = categories.filter((c) => popularSlugs.includes(c.slug));

  return (
    <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-line bg-white px-6 py-16 text-center">
      <SearchX size={40} className="text-ink-400" aria-hidden="true" />
      <h3 className="text-h3-card text-ink-900">{title ?? t("emptyTitle")}</h3>
      <p className="max-w-sm text-ui text-ink-600">{suggestion ?? t("emptySuggestion")}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {popular.map((c) => (
          <Link key={c.slug} href={`/kategori/${c.slug}`} className="chip">
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { getCategories, getAllPosts } from "@/lib/api";
import { cx, badgeClassForGroup } from "@/lib/utils";
import type { Category } from "@/lib/types";

const GROUP_LABELS: Record<string, string> = {
  kuliner: "Kuliner",
  mealtime: "Waktu Makan",
  bisnis: "Tempat & Layanan",
  info: "Info Kota",
};

export default function AdminKategoriPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const cats = getCategories();
    setCategories(cats);
    const posts = getAllPosts();
    const map: Record<string, number> = {};
    for (const cat of cats) {
      map[cat.slug] = posts.filter((p) => p.categories.includes(cat.slug)).length;
    }
    setCounts(map);
  }, []);

  const groups = ["kuliner", "mealtime", "bisnis", "info"] as const;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-h1 text-ink-900">Kategori</h1>
        <p className="mt-1 text-ui text-ink-600">{categories.length} kategori tersedia (dikelola lewat data/categories.json).</p>
      </div>

      {groups.map((group) => {
        const items = categories.filter((c) => c.group === group);
        if (items.length === 0) return null;
        return (
          <section key={group}>
            <h2 className="mb-4 text-h3-card text-ink-900">{GROUP_LABELS[group]}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((cat) => (
                <div key={cat.slug} className="card flex items-center justify-between p-4">
                  <div>
                    <span className={cx("badge mb-2 inline-block", badgeClassForGroup(cat.group))}>{cat.name}</span>
                    <p className="line-clamp-2 text-caption text-ink-500">{cat.description}</p>
                  </div>
                  <span className="ms-3 shrink-0 text-h3-card text-ink-900">{counts[cat.slug] ?? 0}</span>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

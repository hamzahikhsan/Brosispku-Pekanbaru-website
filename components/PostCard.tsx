"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin, Clock } from "lucide-react";
import type { Post } from "@/lib/types";
import { getCategories, getLocations } from "@/lib/api";
import { badgeClassForCategory, localizedPost, relativeTime } from "@/lib/utils";
import SaveButton from "./SaveButton";

const categories = getCategories();
const locations = getLocations();

export default function PostCard({ post }: { post: Post }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const { title } = localizedPost(post, locale);

  const primaryCategory = categories.find((c) => post.categories.includes(c.slug));
  const primaryLocation = locations.find((l) => post.locations.includes(l.slug));
  const badgeClass = badgeClassForCategory(post.categories[0], categories);

  const groupLabel: Record<string, string> = {
    kuliner: t("groupKuliner"),
    mealtime: t("groupKuliner"),
    bisnis: t("tempatLayanan"),
    info: t("infoKota"),
  };

  return (
    <article className="card group relative flex flex-col overflow-hidden">
      <Link href={`/post/${post.id}/${post.slug}`} className="absolute inset-0 z-10" aria-label={title}>
        <span className="sr-only">{title}</span>
      </Link>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-line-light">
        <Image
          src={post.thumbnail}
          alt={post.thumbnail_alt}
          fill
          sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {primaryCategory && (
          <span className={`badge absolute left-3 top-3 ${badgeClass}`}>
            {primaryCategory.name}
          </span>
        )}
        <div className="absolute right-2 top-2 z-20">
          <SaveButton postId={post.id} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-h3-card line-clamp-2 text-ink-900 group-hover:text-brand-500">{title}</h3>
        <div className="mt-auto flex min-h-[44px] flex-wrap items-center gap-x-3 gap-y-1 text-caption text-ink-600">
          {primaryLocation && (
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} aria-hidden="true" /> {primaryLocation.name}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock size={14} aria-hidden="true" /> {relativeTime(post.published_at, locale)}
          </span>
          <span className="ms-auto text-[11px] text-ink-400">{groupLabel[primaryCategory?.group ?? "info"]}</span>
        </div>
      </div>
    </article>
  );
}
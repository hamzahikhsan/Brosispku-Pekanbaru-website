import Image from "next/image";
import { Bookmark, MapPin, Clock } from "lucide-react";
import { getCategories, getLocationBySlug } from "@/lib/api";
import { badgeClassForCategory, cx, formatDateShort } from "@/lib/utils";
import type { Post } from "@/lib/types";

export default function PreviewCard({ post }: { post: Post }) {
  const categories = getCategories();
  const cat = categories.find((c) => c.slug === post.categories[0]);
  const locationName = getLocationBySlug(post.locations[0])?.name;

  return (
    <article className="card overflow-hidden">
      <div className="relative aspect-[4/5] w-full">
        <Image src={post.thumbnail} alt="" fill sizes="320px" className="object-cover" />
        {cat && <span className={cx("badge absolute left-2 top-2", badgeClassForCategory(post.categories[0], categories))}>{cat.name}</span>}
        <span className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-700 shadow-z1">
          <Bookmark size={16} aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-h3-card text-ink-900">{post.title || "Judul konten..."}</h3>
        <p className="line-clamp-2 text-caption text-ink-600">{post.excerpt || "Ringkasan konten akan tampil di sini."}</p>
        <div className="flex items-center gap-3 text-caption text-ink-500">
          {locationName && (
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} aria-hidden="true" /> {locationName}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock size={14} aria-hidden="true" /> {formatDateShort(post.published_at)}
          </span>
        </div>
      </div>
    </article>
  );
}

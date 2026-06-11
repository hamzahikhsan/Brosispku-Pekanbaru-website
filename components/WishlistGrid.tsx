"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useWishlist } from "@/lib/useWishlist";
import { getPostById } from "@/lib/api";
import PostCard from "./PostCard";

export default function WishlistGrid() {
  const t = useTranslations("wishlist");
  const { ids } = useWishlist();

  const posts = ids.map((id) => getPostById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-card border border-dashed border-line bg-white px-6 py-16 text-center">
        <p className="max-w-sm text-ui text-ink-600">{t("empty")}</p>
        <Link href="/" className="btn-primary">
          {t("exploreCta")}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

"use client";

import { useTranslations } from "next-intl";
import { Heart, MessageCircle, Bookmark, Share2 } from "lucide-react";
import type { PostStats } from "@/lib/types";

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return String(n);
}

export default function EngagementStats({ stats, instagramUrl }: { stats: PostStats; instagramUrl: string }) {
  const t = useTranslations("common");

  return (
    <div className="flex flex-wrap items-center gap-4 border-y border-line py-3 text-ui text-ink-600">
      <span className="inline-flex items-center gap-1.5">
        <Heart size={18} aria-hidden="true" /> {formatCount(stats.likes)} <span className="hidden sm:inline">{t("likes")}</span>
      </span>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 hover:text-brand-500 hover:underline"
      >
        <MessageCircle size={18} aria-hidden="true" /> {formatCount(stats.comments)} {t("commentsOnInstagram")}
      </a>
      <span className="inline-flex items-center gap-1.5">
        <Bookmark size={18} aria-hidden="true" /> {formatCount(stats.saves)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Share2 size={18} aria-hidden="true" /> {formatCount(stats.shares)} <span className="hidden sm:inline">{t("shares")}</span>
      </span>
    </div>
  );
}
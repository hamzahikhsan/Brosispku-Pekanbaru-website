"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function LoadMore({
  hasMore,
  loading,
  remaining,
  onLoadMore,
}: {
  hasMore: boolean;
  loading: boolean;
  remaining: number;
  onLoadMore: () => void;
}) {
  const t = useTranslations("common");
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMore || loading) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMore();
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, onLoadMore]);

  if (!hasMore) return null;

  return (
    <div ref={sentinelRef} className="flex justify-center py-8">
      <button type="button" onClick={onLoadMore} disabled={loading} className="btn-secondary">
        {loading ? t("loading") : `${t("loadMore")} ${t("remaining", { count: remaining })}`}
      </button>
    </div>
  );
}

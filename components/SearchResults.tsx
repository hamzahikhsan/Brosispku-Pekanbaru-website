"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { searchAll } from "@/lib/api";
import PostCard from "./PostCard";
import EventCard from "./EventCard";
import EmptyState from "./EmptyState";

export default function SearchResults() {
  const t = useTranslations("search");
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  const results = useMemo(() => searchAll(q), [q]);
  const hasResults = results.posts.length + results.news.length + results.events.length > 0;

  if (!q.trim()) return null;

  if (!hasResults) {
    return <EmptyState title={t("noResults", { q })} suggestion={t("tryAgain")} />;
  }

  return (
    <div className="flex flex-col gap-10">
      <p className="text-ui text-ink-600">{t("resultsFor", { q })}</p>

      {results.posts.length > 0 && (
        <section>
          <h2 className="mb-4 text-h2 text-ink-900">{t("places")}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {results.posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {results.news.length > 0 && (
        <section>
          <h2 className="mb-4 text-h2 text-ink-900">{t("news")}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {results.news.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {results.events.length > 0 && (
        <section>
          <h2 className="mb-4 text-h2 text-ink-900">{t("events")}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

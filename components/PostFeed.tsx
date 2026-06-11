"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getPosts, getCategories, getLocations } from "@/lib/api";
import type { Post } from "@/lib/types";
import FilterBar from "./FilterBar";
import PostCard from "./PostCard";
import LoadMore from "./LoadMore";
import EmptyState from "./EmptyState";

const PER_PAGE = 12;

export default function PostFeed({
  baseCategories,
  baseLocations,
}: {
  baseCategories?: string[];
  baseLocations?: string[];
}) {
  const searchParams = useSearchParams();
  const categories = useMemo(() => getCategories(), []);
  const locations = useMemo(() => getLocations(), []);

  const kategori = [...(baseCategories ?? []), ...searchParams.getAll("kategori")];
  const lokasi = [...(baseLocations ?? []), ...searchParams.getAll("lokasi")];
  const waktu = searchParams.getAll("waktu");
  const sort = (searchParams.get("sort") as "terbaru" | "populer") ?? "terbaru";
  const q = searchParams.get("q") ?? undefined;

  const [page, setPage] = useState(1);
  const [items, setItems] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [kategori.join(","), lokasi.join(","), waktu.join(","), sort, q]);

  useEffect(() => {
    setLoading(true);
    const result = getPosts({
      categories: [...kategori, ...waktu].length ? [...kategori, ...waktu] : undefined,
      locations: lokasi.length ? lokasi : undefined,
      sort,
      q,
      page,
      perPage: PER_PAGE,
    });
    setItems((prev) => (page === 1 ? result.items : [...prev, ...result.items]));
    setTotal(result.total);
    setHasMore(result.hasMore);
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, kategori.join(","), lokasi.join(","), waktu.join(","), sort, q]);

  return (
    <div className="flex flex-col gap-6">
      <FilterBar categories={categories} locations={locations} totalResults={total} />

      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <LoadMore
        hasMore={hasMore}
        loading={loading}
        remaining={total - items.length}
        onLoadMore={() => setPage((p) => p + 1)}
      />
    </div>
  );
}

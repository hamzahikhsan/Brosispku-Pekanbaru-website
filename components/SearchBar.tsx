"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchAll } from "@/lib/api";
import type { SearchResult } from "@/lib/types";

export default function SearchBar({ placeholder, autoFocus }: { placeholder?: string; autoFocus?: boolean }) {
  const t = useTranslations("filter");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [results, setResults] = useState<SearchResult | null>(null);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim().length < 2) {
      setResults(null);
      return;
    }
    debounceRef.current = setTimeout(() => {
      setResults(searchAll(query));
      setOpen(true);
    }, 250);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  function submit(q: string) {
    setOpen(false);
    router.push(`/cari?q=${encodeURIComponent(q)}`);
  }

  const suggestions = results
    ? [...results.posts, ...results.news, ...results.events].slice(0, 6)
    : [];

  return (
    <div ref={ref} className="relative w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim()) submit(query.trim());
        }}
        className="relative"
      >
        <Search size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results && setOpen(true)}
          placeholder={placeholder ?? t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          className="input-field ps-10 pe-10"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setResults(null);
            }}
            className="absolute end-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
            aria-label="Clear"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </form>

      {open && suggestions.length > 0 && (
        <ul className="absolute z-30 mt-2 w-full overflow-hidden rounded-card border border-line bg-white shadow-z3">
          {suggestions.map((item) => {
            const isEvent = "date_start" in item;
            const href = isEvent ? `/event/${item.id}/${item.slug}` : `/post/${item.id}/${item.slug}`;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(href);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-start text-ui text-ink-700 hover:bg-surface"
                >
                  <Search size={14} className="shrink-0 text-ink-400" aria-hidden="true" />
                  <span className="line-clamp-1">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

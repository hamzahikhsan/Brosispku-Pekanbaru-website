// GANTI implementasi fungsi-fungsi ini dengan fetch API/DB pada fase backend —
// signature dan bentuk return TIDAK BOLEH BERUBAH agar UI tetap kompatibel.

import postsData from "@/data/posts.json";
import categoriesData from "@/data/categories.json";
import locationsData from "@/data/locations.json";
import eventsData from "@/data/events.json";
import areasData from "@/data/areas.json";
import siteData from "@/data/site.json";
import type {
  Post,
  Category,
  Location,
  EventItem,
  Area,
  SiteConfig,
  GetPostsParams,
  GetPostsResult,
  GetEventsParams,
  SearchResult,
} from "./types";

const posts = postsData as Post[];
const categories = categoriesData as Category[];
const locations = locationsData as Location[];
const events = eventsData as EventItem[];
const areas = areasData as Area[];
const site = siteData as SiteConfig;

/** Read locally-published draft/posts saved from the admin prototype (browser only). */
function getLocalPosts(): Post[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("brosispku_admin_posts");
    return raw ? (JSON.parse(raw) as Post[]) : [];
  } catch {
    return [];
  }
}

function allPosts(): Post[] {
  const local = getLocalPosts().filter((p) => (p as any).status === "published");
  const localIds = new Set(local.map((p) => p.id));
  return [...local, ...posts.filter((p) => !localIds.has(p.id))];
}

export function getPosts(params: GetPostsParams = {}): GetPostsResult {
  const {
    categories: cats,
    mealtimes,
    locations: locs,
    type,
    q,
    sort = "terbaru",
    page = 1,
    perPage = 12,
  } = params;

  let items = allPosts();

  if (type) items = items.filter((p) => p.type === type);
  if (cats?.length) items = items.filter((p) => p.categories.some((c) => cats.includes(c)));
  if (mealtimes?.length) items = items.filter((p) => p.mealtimes.some((m) => mealtimes.includes(m)));
  if (locs?.length) items = items.filter((p) => p.locations.some((l) => locs.includes(l)));
  if (q) {
    const needle = q.toLowerCase();
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.excerpt.toLowerCase().includes(needle) ||
        p.place?.name.toLowerCase().includes(needle)
    );
  }

  items = [...items].sort((a, b) => {
    if (sort === "populer") {
      return b.stats.likes + b.stats.shares - (a.stats.likes + a.stats.shares);
    }
    return new Date(b.published_at).getTime() - new Date(a.published_at).getTime();
  });

  const total = items.length;
  const start = (page - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);
  const hasMore = start + perPage < total;

  return { items: pageItems, total, hasMore };
}

export function getPostById(id: string): Post | undefined {
  return allPosts().find((p) => p.id === id);
}

export function getPostBySlug(slug: string): Post | undefined {
  return allPosts().find((p) => p.slug === slug);
}

export function getAllPosts(): Post[] {
  return allPosts();
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getLocations(): Location[] {
  return locations;
}

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

function getLocalEvents(): EventItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("brosispku_admin_events");
    return raw ? (JSON.parse(raw) as EventItem[]) : [];
  } catch {
    return [];
  }
}

function allEvents(): EventItem[] {
  return [...getLocalEvents(), ...events];
}

export function getEvents(params: GetEventsParams = {}): EventItem[] {
  const { range = "semua", category } = params;
  let items = allEvents();

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfWeek = new Date(startOfToday);
  endOfWeek.setDate(endOfWeek.getDate() + (7 - startOfToday.getDay()));
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  if (category) items = items.filter((e) => e.category === category);

  if (range === "minggu-ini") {
    items = items.filter((e) => {
      const d = new Date(e.date_end);
      return d >= startOfToday && new Date(e.date_start) <= endOfWeek;
    });
  } else if (range === "bulan-ini") {
    items = items.filter((e) => {
      const d = new Date(e.date_end);
      return d >= startOfToday && new Date(e.date_start) <= endOfMonth;
    });
  } else if (range === "lewat") {
    items = items.filter((e) => new Date(e.date_end) < startOfToday);
  } else {
    items = items.filter((e) => new Date(e.date_end) >= startOfToday);
  }

  return items.sort((a, b) => new Date(a.date_start).getTime() - new Date(b.date_start).getTime());
}

export function getPastEvents(): EventItem[] {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return allEvents()
    .filter((e) => new Date(e.date_end) < startOfToday)
    .sort((a, b) => new Date(b.date_start).getTime() - new Date(a.date_start).getTime());
}

export function getEventById(id: string): EventItem | undefined {
  return allEvents().find((e) => e.id === id);
}

export function getEventBySlug(slug: string): EventItem | undefined {
  return allEvents().find((e) => e.slug === slug);
}

export function getAllEvents(): EventItem[] {
  return allEvents();
}

export function getAreas(): Area[] {
  return areas;
}

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

export function getSiteConfig(): SiteConfig {
  return site;
}

export function searchAll(q: string): SearchResult {
  const needle = q.trim().toLowerCase();
  if (!needle) return { posts: [], news: [], events: [] };

  const matchedPosts = allPosts().filter(
    (p) =>
      p.title.toLowerCase().includes(needle) ||
      p.excerpt.toLowerCase().includes(needle) ||
      p.place?.name.toLowerCase().includes(needle) ||
      p.categories.some((c) => c.includes(needle)) ||
      p.locations.some((l) => l.includes(needle))
  );

  const placeAndActivity = matchedPosts.filter((p) => p.type === "place_review" || p.type === "activity");
  const news = matchedPosts.filter((p) => p.type === "news" || p.type === "story");

  const matchedEvents = allEvents().filter(
    (e) =>
      e.title.toLowerCase().includes(needle) ||
      e.venue.toLowerCase().includes(needle) ||
      e.category.toLowerCase().includes(needle)
  );

  return { posts: placeAndActivity, news, events: matchedEvents };
}

import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllPosts, getAllEvents, getCategories, getLocations, getAreas } from "@/lib/api";

const BASE_URL = "https://brosispku.com";

function localizedPath(path: string, locale: string): string {
  if (locale === routing.defaultLocale) return `${BASE_URL}${path}`;
  return `${BASE_URL}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/event",
    "/peta",
    "/panduan-pekanbaru",
    "/pasang-iklan",
    "/cari",
  ];

  const posts = getAllPosts();
  const events = getAllEvents();
  const categories = getCategories();
  const locations = getLocations();
  const areas = getAreas();

  const dynamicPaths = [
    ...posts.map((p) => `/post/${p.id}/${p.slug}`),
    ...events.map((e) => `/event/${e.id}/${e.slug}`),
    ...categories.map((c) => `/kategori/${c.slug}`),
    ...locations.map((l) => `/lokasi/${l.slug}`),
    ...areas.map((a) => `/kawasan/${a.slug}`),
  ];

  const allPaths = [...staticPaths, ...dynamicPaths];

  const entries: MetadataRoute.Sitemap = [];
  for (const path of allPaths) {
    for (const locale of routing.locales) {
      entries.push({
        url: localizedPath(path, locale),
        lastModified: new Date(),
        alternates: {
          languages: Object.fromEntries(routing.locales.map((l) => [l, localizedPath(path, l)])),
        },
      });
    }
  }

  return entries;
}

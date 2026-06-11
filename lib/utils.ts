import type { Category, Post, EventItem, PostI18n } from "./types";

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const GROUP_BADGE_CLASS: Record<string, string> = {
  kuliner: "bg-badge-kuliner",
  mealtime: "bg-badge-kuliner",
  bisnis: "bg-badge-bisnis",
  info: "bg-badge-info",
  event: "bg-badge-event",
};

export function badgeClassForCategory(categorySlug: string, categories: Category[]): string {
  const cat = categories.find((c) => c.slug === categorySlug);
  return GROUP_BADGE_CLASS[cat?.group ?? "info"];
}

export function badgeClassForGroup(group: string): string {
  return GROUP_BADGE_CLASS[group] ?? GROUP_BADGE_CLASS.info;
}

export function formatDate(iso: string, locale: string = "id"): string {
  return new Intl.DateTimeFormat(localeToIntl(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatDateShort(iso: string, locale: string = "id"): string {
  return new Intl.DateTimeFormat(localeToIntl(locale), {
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

export function formatTime(iso: string, locale: string = "id"): string {
  return new Intl.DateTimeFormat(localeToIntl(locale), {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function localeToIntl(locale: string): string {
  const map: Record<string, string> = {
    id: "id-ID",
    en: "en-US",
    ms: "ms-MY",
    zh: "zh-CN",
    ja: "ja-JP",
    ar: "ar-SA",
    ko: "ko-KR",
  };
  return map[locale] ?? "id-ID";
}

export function relativeTime(iso: string, locale: string = "id"): string {
  const rtf = new Intl.RelativeTimeFormat(localeToIntl(locale), { numeric: "auto" });
  const diffMs = new Date(iso).getTime() - Date.now();
  const diffSec = Math.round(diffMs / 1000);
  const diffMin = Math.round(diffSec / 60);
  const diffHour = Math.round(diffMin / 60);
  const diffDay = Math.round(diffHour / 24);

  if (Math.abs(diffSec) < 60) return rtf.format(diffSec, "second");
  if (Math.abs(diffMin) < 60) return rtf.format(diffMin, "minute");
  if (Math.abs(diffHour) < 24) return rtf.format(diffHour, "hour");
  if (Math.abs(diffDay) < 30) return rtf.format(diffDay, "day");
  return formatDate(iso, locale);
}

export function localizedPost(post: Post, locale: string): { title: string; excerpt: string; body_md: string; usedFallback: boolean } {
  if (locale === "id") {
    return { title: post.title, excerpt: post.excerpt, body_md: post.body_md, usedFallback: false };
  }
  const t: PostI18n | undefined = post.i18n?.[locale];
  if (t?.title && t?.excerpt) {
    return {
      title: t.title,
      excerpt: t.excerpt,
      body_md: t.body_md ?? post.body_md,
      usedFallback: false,
    };
  }
  return { title: post.title, excerpt: post.excerpt, body_md: post.body_md, usedFallback: true };
}

export function localizedEvent(event: EventItem, locale: string): { title: string; description_md: string; usedFallback: boolean } {
  if (locale === "id") {
    return { title: event.title, description_md: event.description_md, usedFallback: false };
  }
  const t = event.i18n?.[locale];
  if (t?.title) {
    return { title: t.title, description_md: t.description_md ?? event.description_md, usedFallback: false };
  }
  return { title: event.title, description_md: event.description_md, usedFallback: true };
}

export function gmapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function waUrl(phone: string, message?: string): string {
  const cleaned = phone.replace(/[^\d]/g, "");
  const base = `https://wa.me/${cleaned}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function googleCalendarUrl(opts: {
  title: string;
  description: string;
  location: string;
  start: string;
  end: string;
}): string {
  const fmt = (iso: string) => iso.replace(/[-:]/g, "").split(".")[0] + "Z";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    details: opts.description,
    location: opts.location,
    dates: `${fmt(opts.start)}/${fmt(opts.end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

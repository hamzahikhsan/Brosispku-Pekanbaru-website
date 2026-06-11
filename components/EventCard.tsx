"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin } from "lucide-react";
import type { EventItem } from "@/lib/types";
import { localizedEvent } from "@/lib/utils";

export default function EventCard({ event }: { event: EventItem }) {
  const locale = useLocale();
  const t = useTranslations("event");
  const { title } = localizedEvent(event, locale);

  const start = new Date(event.date_start);
  const now = new Date();
  const isToday = start.toDateString() === now.toDateString();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isTomorrow = start.toDateString() === tomorrow.toDateString();

  const month = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : locale, { month: "short" }).format(start);
  const day = start.getDate();

  return (
    <article className="card group relative flex gap-4 overflow-hidden p-3 sm:flex-col sm:p-0">
      <Link href={`/event/${event.id}/${event.slug}`} className="absolute inset-0 z-10" aria-label={title}>
        <span className="sr-only">{title}</span>
      </Link>

      <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded sm:aspect-[4/3] sm:w-full sm:rounded-none">
        <Image src={event.thumbnail} alt="" fill sizes="(min-width: 640px) 33vw, 80px" className="object-cover" />
        <div className="absolute left-2 top-2 hidden flex-col items-center rounded bg-white px-2 py-1 text-center shadow-z1 sm:flex">
          <span className="text-[11px] font-semibold uppercase text-brand-500">{month}</span>
          <span className="text-h4 font-bold leading-none text-ink-900">{day}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 sm:p-4">
        <div className="flex items-center gap-2">
          <span className="badge bg-badge-event sm:hidden">{month} {day}</span>
          {(isToday || isTomorrow) && (
            <span className="badge bg-accent">{isToday ? t("today") : t("tomorrow")}</span>
          )}
        </div>
        <h3 className="text-h3-card line-clamp-2 text-ink-900 group-hover:text-brand-500">{title}</h3>
        <span className="inline-flex items-center gap-1 text-caption text-ink-600">
          <MapPin size={14} aria-hidden="true" /> {event.venue}
        </span>
        <span className="text-caption font-medium text-brand-600">{event.is_free ? t("free") : event.price}</span>
      </div>
    </article>
  );
}
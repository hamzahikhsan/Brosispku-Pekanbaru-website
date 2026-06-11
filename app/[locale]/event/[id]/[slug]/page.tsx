import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { getAllEvents, getEventById, getLocationBySlug } from "@/lib/api";
import { localizedEvent, formatDate, formatTime, gmapsSearchUrl, googleCalendarUrl } from "@/lib/utils";
import { renderMarkdown } from "@/lib/markdown";
import Breadcrumb from "@/components/Breadcrumb";
import ShareButton from "@/components/ShareButton";
import { MapPin, Calendar, Wallet, User } from "lucide-react";

export function generateStaticParams() {
  return getAllEvents().map((e) => ({ id: e.id, slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) return {};
  const locale = await getLocale();
  const { title, description_md } = localizedEvent(event, locale);
  return {
    title: `${title} - BroSisPKU`,
    description: description_md.slice(0, 160),
    alternates: { canonical: `/event/${event.id}/${event.slug}` },
    openGraph: { title, images: [event.thumbnail] },
  };
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id, slug } = await params;
  const event = getEventById(id);
  if (!event || event.slug !== slug) notFound();

  const locale = await getLocale();
  const t = await getTranslations("event");
  const tBreadcrumb = await getTranslations("breadcrumb");
  const tCommon = await getTranslations("common");
  const { title, description_md, usedFallback } = localizedEvent(event, locale);

  const locationNames = event.locations.map((s) => getLocationBySlug(s)?.name).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: title,
    startDate: event.date_start,
    endDate: event.date_end,
    location: { "@type": "Place", name: event.venue, address: event.address },
    image: `https://brosispku.com${event.thumbnail}`,
    organizer: { "@type": "Organization", name: event.organizer },
    isAccessibleForFree: event.is_free,
  };

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: tBreadcrumb("event"), href: "/event" }, { label: title }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-card">
            <Image src={event.thumbnail} alt="" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" priority />
          </div>

          <div>
            <span className="badge bg-badge-event">{event.category}</span>
            <h1 className="mt-3 text-h1 text-ink-900">{title}</h1>
          </div>

          {usedFallback && (
            <div className="rounded-card bg-surface px-4 py-3 text-caption text-ink-600">
              {tCommon("translationFallback", { lang: locale.toUpperCase() })}
            </div>
          )}

          <div className="prose-article" dangerouslySetInnerHTML={{ __html: renderMarkdown(description_md) }} />

          <ShareButton title={title} url={`https://brosispku.com/event/${event.id}/${event.slug}`} />
        </div>

        <aside className="flex flex-col gap-6">
          <div className="card flex flex-col gap-3 p-5">
            <div className="flex items-start gap-3 text-ui">
              <Calendar size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />
              <div>
                <p className="text-ink-900">{formatDate(event.date_start, locale)}</p>
                <p className="text-caption text-ink-500">{event.time || `${formatTime(event.date_start, locale)} - ${formatTime(event.date_end, locale)}`}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-ui">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />
              <div>
                <p className="text-ink-900">{event.venue}</p>
                <p className="text-caption text-ink-500">{event.address}</p>
                {locationNames.length > 0 && <p className="text-caption text-ink-500">{locationNames.join(", ")}</p>}
              </div>
            </div>
            <div className="flex items-start gap-3 text-ui">
              <Wallet size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />
              <p className="text-ink-900">{event.is_free ? t("free") : event.price}</p>
            </div>
            <div className="flex items-start gap-3 text-ui">
              <User size={18} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />
              <div>
                <p className="text-caption text-ink-500">{t("organizer")}</p>
                <p className="text-ink-900">{event.organizer}</p>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-2">
              <a
                href={googleCalendarUrl({
                  title,
                  description: description_md,
                  location: event.address,
                  start: event.date_start,
                  end: event.date_end,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                <Calendar size={16} aria-hidden="true" /> {t("addToCalendar")}
              </a>
              <a
                href={gmapsSearchUrl(`${event.venue}, ${event.address}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center"
              >
                <MapPin size={16} aria-hidden="true" /> {t("viewLocation")}
              </a>
            </div>
          </div>
        </aside>
      </article>
    </div>
  );
}

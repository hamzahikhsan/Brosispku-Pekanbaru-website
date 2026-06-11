import { Suspense } from "react";
import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getEvents, getAreas } from "@/lib/api";
import SearchBar from "@/components/SearchBar";
import EventCard from "@/components/EventCard";
import PostFeed from "@/components/PostFeed";

export default async function HomePage() {
  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();

  const weekEvents = getEvents({ range: "minggu-ini" }).slice(0, 3);
  const areas = getAreas();

  return (
    <div className="flex flex-col gap-12 pb-16 sm:gap-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-stripe">
        <div className="container-page flex flex-col items-center gap-6 py-16 text-center sm:py-24">
          <h1 className="max-w-2xl text-display text-white">{t("heroTagline")}</h1>
          <p className="max-w-xl text-body text-white/85">{t("heroSubtitle")}</p>
          <div className="w-full max-w-xl">
            <SearchBar placeholder={t("searchPlaceholder")} />
          </div>
        </div>
      </section>

      {/* Event Minggu Ini */}
      {weekEvents.length > 0 && (
        <section className="container-page">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-h2 text-ink-900">{t("thisWeekEvents")}</h2>
            <Link href="/event" className="text-ui font-medium text-brand-500 hover:underline">
              {t("viewAllEvents")}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {weekEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* Jelajahi Kawasan */}
      {areas.length > 0 && (
        <section className="container-page">
          <h2 className="mb-5 text-h2 text-ink-900">{t("exploreAreas")}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {areas.map((area) => {
              const name = area.name_i18n?.[locale] ?? area.name;
              return (
                <Link
                  key={area.slug}
                  href={`/kawasan/${area.slug}`}
                  className="group relative flex h-48 items-end overflow-hidden rounded-card shadow-z1 sm:h-64"
                >
                  <Image
                    src={area.hero_image}
                    alt={name}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="relative z-10 p-5 text-h3 text-white">{name}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Konten Terbaru */}
      <section className="container-page">
        <h2 className="mb-5 text-h2 text-ink-900">{t("latestContent")}</h2>
        <Suspense fallback={<p className="text-ui text-ink-500">{tCommon("loading")}</p>}>
          <PostFeed />
        </Suspense>
      </section>
    </div>
  );
}

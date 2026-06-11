import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import Breadcrumb from "@/components/Breadcrumb";
import EventList from "@/components/EventList";

export async function generateMetadata() {
  const t = await getTranslations("event");
  return { title: `${t("thisWeek")} - Event - BroSisPKU` };
}

export default async function EventPage() {
  const t = await getTranslations("breadcrumb");
  const tCommon = await getTranslations("common");

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("event") }]} />
      <div className="container-page">
        <h1 className="mb-6 text-h1 text-ink-900">{t("event")}</h1>
        <Suspense fallback={<p className="text-ui text-ink-500">{tCommon("loading")}</p>}>
          <EventList />
        </Suspense>
      </div>
    </div>
  );
}

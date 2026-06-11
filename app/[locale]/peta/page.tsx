import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import Breadcrumb from "@/components/Breadcrumb";
import MapPageClient from "@/components/MapPageClient";

export async function generateMetadata() {
  const t = await getTranslations("map");
  return { title: `${t("title")} - BroSisPKU` };
}

export default async function MapPage() {
  const t = await getTranslations("breadcrumb");
  const tMap = await getTranslations("map");
  const tCommon = await getTranslations("common");

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("peta") }]} />
      <div className="container-page">
        <h1 className="mb-6 text-h1 text-ink-900">{tMap("title")}</h1>
        <Suspense fallback={<p className="text-ui text-ink-500">{tCommon("loading")}</p>}>
          <MapPageClient />
        </Suspense>
      </div>
    </div>
  );
}

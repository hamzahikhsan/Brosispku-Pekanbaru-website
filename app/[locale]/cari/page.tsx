import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import Breadcrumb from "@/components/Breadcrumb";
import SearchResults from "@/components/SearchResults";
import SearchBar from "@/components/SearchBar";

export async function generateMetadata() {
  const t = await getTranslations("search");
  return { title: `${t("title")} - BroSisPKU` };
}

export default async function SearchPage() {
  const t = await getTranslations("breadcrumb");
  const tSearch = await getTranslations("search");
  const tCommon = await getTranslations("common");

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("cari") }]} />
      <div className="container-page flex flex-col gap-6">
        <h1 className="text-h1 text-ink-900">{tSearch("title")}</h1>
        <div className="max-w-xl">
          <Suspense fallback={null}>
            <SearchBar autoFocus />
          </Suspense>
        </div>
        <Suspense fallback={<p className="text-ui text-ink-500">{tCommon("loading")}</p>}>
          <SearchResults />
        </Suspense>
      </div>
    </div>
  );
}

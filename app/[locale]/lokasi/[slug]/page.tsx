import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getLocations, getLocationBySlug } from "@/lib/api";
import Breadcrumb from "@/components/Breadcrumb";
import PostFeed from "@/components/PostFeed";

export function generateStaticParams() {
  return getLocations().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};
  return {
    title: `${location.name} - BroSisPKU`,
    description: location.description,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const t = await getTranslations("breadcrumb");
  const tCommon = await getTranslations("common");

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("lokasi"), href: "/peta" }, { label: location.name }]} />

      <header className="container-page mb-6">
        <h1 className="text-h1 text-ink-900">{location.name}</h1>
        <p className="mt-2 max-w-2xl text-body text-ink-600">{location.description}</p>
      </header>

      <div className="container-page">
        <Suspense fallback={<p className="text-ui text-ink-500">{tCommon("loading")}</p>}>
          <PostFeed baseLocations={[slug]} />
        </Suspense>
      </div>
    </div>
  );
}

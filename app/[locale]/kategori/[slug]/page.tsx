import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getCategories, getCategoryBySlug } from "@/lib/api";
import Breadcrumb from "@/components/Breadcrumb";
import PostFeed from "@/components/PostFeed";

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `${category.name} - BroSisPKU`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const t = await getTranslations("breadcrumb");
  const tCommon = await getTranslations("common");

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("kategori"), href: "/kategori" }, { label: category.name }]} />

      <header className="container-page mb-6">
        <h1 className="text-h1 text-ink-900">{category.name}</h1>
        <p className="mt-2 max-w-2xl text-body text-ink-600">{category.description}</p>
      </header>

      <div className="container-page">
        <Suspense fallback={<p className="text-ui text-ink-500">{tCommon("loading")}</p>}>
          <PostFeed baseCategories={[slug]} />
        </Suspense>
      </div>
    </div>
  );
}

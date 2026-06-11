import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import {
  getAllPosts,
  getPostById,
  getCategories,
  getCategoryBySlug,
  getLocationBySlug,
  getPosts,
} from "@/lib/api";
import { localizedPost, formatDate, badgeClassForCategory, cx } from "@/lib/utils";
import { renderMarkdown } from "@/lib/markdown";
import Breadcrumb from "@/components/Breadcrumb";
import PostCard from "@/components/PostCard";
import SaveButton from "@/components/SaveButton";
import InfoBlock from "@/components/InfoBlock";
import EngagementStats from "@/components/EngagementStats";
import ShareButton from "@/components/ShareButton";
import { MapPin, Clock } from "lucide-react";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ id: p.id, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id } = await params;
  const post = getPostById(id);
  if (!post) return {};
  const locale = await getLocale();
  const { title, excerpt } = localizedPost(post, locale);
  return {
    title: `${title} - BroSisPKU`,
    description: excerpt,
    alternates: { canonical: `/post/${post.id}/${post.slug}` },
    openGraph: {
      title,
      description: excerpt,
      images: [post.thumbnail],
    },
  };
}

export default async function PostDetailPage({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id, slug } = await params;
  const post = getPostById(id);
  if (!post || post.slug !== slug) notFound();

  const locale = await getLocale();
  const t = await getTranslations("post");
  const tCommon = await getTranslations("common");
  const { title, excerpt, body_md, usedFallback } = localizedPost(post, locale);

  const categories = getCategories();
  const primaryCategory = getCategoryBySlug(post.categories[0]);
  const locationNames = post.locations.map((slug) => getLocationBySlug(slug)?.name).filter(Boolean);

  const related = getPosts({ categories: post.categories, perPage: 5 }).items.filter((p) => p.id !== post.id).slice(0, 4);

  const jsonLd: Record<string, unknown> = post.place
    ? {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: post.place.name,
        image: `https://brosispku.com${post.thumbnail}`,
        address: { "@type": "PostalAddress", streetAddress: post.place.address, addressLocality: "Pekanbaru" },
        telephone: post.place.phone,
        priceRange: post.place.price_range,
      }
    : {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        image: `https://brosispku.com${post.thumbnail}`,
        datePublished: post.published_at,
        description: excerpt,
      };

  return (
    <div className="pb-16">
      <Breadcrumb
        items={[
          ...(primaryCategory ? [{ label: primaryCategory.name, href: `/kategori/${primaryCategory.slug}` }] : []),
          { label: title },
        ]}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card sm:aspect-[16/9]">
            <Image src={post.thumbnail} alt={post.thumbnail_alt} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" priority />
            <div className="absolute right-3 top-3">
              <SaveButton postId={post.id} />
            </div>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {post.categories.map((slug) => {
                const cat = getCategoryBySlug(slug);
                if (!cat) return null;
                return (
                  <span key={slug} className={cx("badge", badgeClassForCategory(slug, categories))}>
                    {cat.name}
                  </span>
                );
              })}
            </div>
            <h1 className="text-h1 text-ink-900">{title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-caption text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" /> {t("publishedOn")} {formatDate(post.published_at, locale)}
              </span>
              {locationNames.length > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} aria-hidden="true" /> {locationNames.join(", ")}
                </span>
              )}
            </div>
          </div>

          {usedFallback && (
            <div className="rounded-card bg-surface px-4 py-3 text-caption text-ink-600">
              {tCommon("translationFallback", { lang: locale.toUpperCase() })}
            </div>
          )}

          <EngagementStats stats={post.stats} instagramUrl={post.instagram_url} />

          <div className="prose-article" dangerouslySetInnerHTML={{ __html: renderMarkdown(body_md) }} />

          <div className="flex flex-wrap items-center gap-3">
            <ShareButton title={title} url={`https://brosispku.com/post/${post.id}/${post.slug}`} />
            <a href={post.instagram_url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {tCommon("watchOnInstagram")}
            </a>
          </div>
        </div>

        <aside className="flex flex-col gap-6">
          {post.place && <InfoBlock place={post.place} />}
        </aside>
      </article>

      {related.length > 0 && (
        <section className="container-page mt-12">
          <h2 className="mb-5 text-h2 text-ink-900">{tCommon("relatedPosts")}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

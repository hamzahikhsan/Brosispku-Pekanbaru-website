import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAreas, getAreaBySlug, getPostById, getPosts } from "@/lib/api";
import { renderMarkdown } from "@/lib/markdown";
import Breadcrumb from "@/components/Breadcrumb";
import PostCard from "@/components/PostCard";

export function generateStaticParams() {
  return getAreas().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};
  const locale = await getLocale();
  const name = area.name_i18n?.[locale] ?? area.name;
  return {
    title: `${name} - Kawasan - BroSisPKU`,
    alternates: { canonical: `/kawasan/${area.slug}` },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const locale = await getLocale();
  const t = await getTranslations("breadcrumb");
  const tArea = await getTranslations("area");
  const name = area.name_i18n?.[locale] ?? area.name;

  const mustTry = area.must_try.map((id) => getPostById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const allPlaces = getPosts({ locations: [slug], perPage: 24 }).items;

  const otherAreas = getAreas().filter((a) => area.related_area_slugs.includes(a.slug));

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("kawasan"), href: "/peta" }, { label: name }]} />

      <div className="relative mb-6 h-56 w-full overflow-hidden sm:h-80">
        <Image src={area.hero_image} alt={name} fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <h1 className="absolute bottom-6 start-6 text-h1 text-white">{name}</h1>
      </div>

      <div className="container-page flex flex-col gap-10">
        <div className="prose-article" dangerouslySetInnerHTML={{ __html: renderMarkdown(area.intro_md) }} />

        {mustTry.length > 0 && (
          <section>
            <h2 className="mb-5 text-h2 text-ink-900">{tArea("mustTry")}</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {mustTry.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {allPlaces.length > 0 && (
          <section>
            <h2 className="mb-5 text-h2 text-ink-900">{tArea("allPlaces")}</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {allPlaces.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {otherAreas.length > 0 && (
          <section>
            <h2 className="mb-5 text-h2 text-ink-900">{tArea("otherAreas")}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherAreas.map((other) => {
                const otherName = other.name_i18n?.[locale] ?? other.name;
                return (
                  <Link
                    key={other.slug}
                    href={`/kawasan/${other.slug}`}
                    className="group relative flex h-40 items-end overflow-hidden rounded-card shadow-z1"
                  >
                    <Image src={other.hero_image} alt={otherName} fill sizes="50vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="relative z-10 p-4 text-h3 text-white">{otherName}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

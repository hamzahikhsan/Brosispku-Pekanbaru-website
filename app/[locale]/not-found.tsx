import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCategories } from "@/lib/api";
import { Compass } from "lucide-react";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const categories = getCategories().filter((c) => ["coffee-shop", "restoran", "street-food", "minuman"].includes(c.slug));

  return (
    <div className="container-page flex flex-col items-center gap-4 py-24 text-center">
      <Compass size={48} className="text-brand-500" aria-hidden="true" />
      <h1 className="text-h1 text-ink-900">{t("title")}</h1>
      <p className="max-w-md text-body text-ink-600">{t("subtitle")}</p>
      <Link href="/" className="btn-primary">
        {t("backHome")}
      </Link>
      <div className="mt-4 flex flex-col items-center gap-2">
        <p className="text-caption text-ink-500">{t("tryCategory")}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Link key={c.slug} href={`/kategori/${c.slug}`} className="chip">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

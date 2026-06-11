import { getTranslations } from "next-intl/server";
import Breadcrumb from "@/components/Breadcrumb";
import WishlistGrid from "@/components/WishlistGrid";

export async function generateMetadata() {
  const t = await getTranslations("wishlist");
  return { title: `${t("title")} - BroSisPKU`, robots: { index: false } };
}

export default async function WishlistPage() {
  const t = await getTranslations("breadcrumb");
  const tWishlist = await getTranslations("wishlist");

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("tersimpan") }]} />
      <div className="container-page">
        <h1 className="mb-6 text-h1 text-ink-900">{tWishlist("title")}</h1>
        <WishlistGrid />
      </div>
    </div>
  );
}

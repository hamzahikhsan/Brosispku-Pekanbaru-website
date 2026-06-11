import { getTranslations } from "next-intl/server";
import { Check, Users, Layers, Calendar, TrendingUp } from "lucide-react";
import { getSiteConfig } from "@/lib/api";
import { waUrl } from "@/lib/utils";
import Breadcrumb from "@/components/Breadcrumb";

export async function generateMetadata() {
  const t = await getTranslations("ad");
  return { title: `${t("heroTitle")} - BroSisPKU` };
}

export default async function AdvertisePage() {
  const t = await getTranslations("ad");
  const tCommon = await getTranslations("common");
  const site = getSiteConfig();

  const stats = [
    { icon: Calendar, label: t("since"), value: String(site.stats.since) },
    { icon: Layers, label: t("platforms"), value: String(site.stats.platforms) },
    { icon: Users, label: t("followers"), value: site.stats.followers_total },
    { icon: TrendingUp, label: t("monthlyReach"), value: site.stats.monthly_reach },
  ];

  return (
    <div className="pb-16">
      <Breadcrumb items={[{ label: t("heroTitle") }]} />

      <section className="bg-gradient-stripe">
        <div className="container-page flex flex-col items-center gap-4 py-16 text-center text-white sm:py-20">
          <h1 className="max-w-2xl text-display">{t("heroTitle")}</h1>
          <p className="max-w-xl text-body text-white/85">{t("heroSubtitle")}</p>
        </div>
      </section>

      <section className="container-page -mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="card flex flex-col items-center gap-2 p-5 text-center">
            <Icon size={24} className="text-brand-500" aria-hidden="true" />
            <span className="text-h3 text-ink-900">{value}</span>
            <span className="text-caption text-ink-500">{label}</span>
          </div>
        ))}
      </section>

      <section className="container-page mt-12">
        <h2 className="mb-6 text-h2 text-ink-900">{t("choosePackage")}</h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {site.ad_packages.map((pkg) => (
            <div key={pkg.slug} className="card flex flex-col gap-4 p-6">
              <div>
                <h3 className="text-h3-card text-ink-900">{pkg.name}</h3>
                <p className="mt-1 text-h3 text-brand-500">{pkg.price}</p>
              </div>
              <p className="text-ui text-ink-600">{pkg.description}</p>
              <ul className="flex flex-1 flex-col gap-2">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-ui text-ink-700">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={waUrl(site.whatsapp, `Halo, saya tertarik dengan paket ${pkg.name} BroSisPKU`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center"
              >
                {t("contactWa")}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-12 flex justify-center">
        <a
          href={waUrl(site.whatsapp, "Halo, saya ingin tanya soal pasang iklan di BroSisPKU")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          {tCommon("whatsapp")}: {site.whatsapp}
        </a>
      </section>
    </div>
  );
}

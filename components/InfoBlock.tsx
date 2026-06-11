"use client";

import { useTranslations } from "next-intl";
import { Phone, MessageCircle, MapPin, Clock, Wallet, Sparkles, Tag } from "lucide-react";
import type { PlaceInfo } from "@/lib/types";
import { gmapsSearchUrl, waUrl } from "@/lib/utils";

export default function InfoBlock({ place }: { place: PlaceInfo }) {
  const t = useTranslations("post");
  const tCommon = useTranslations("common");

  const rows: Array<{ icon: React.ReactNode; label: string; value: React.ReactNode }> = [];

  if (place.price_range) {
    rows.push({ icon: <Wallet size={18} aria-hidden="true" />, label: t("harga"), value: place.price_range });
  }
  if (place.hours) {
    rows.push({ icon: <Clock size={18} aria-hidden="true" />, label: t("jamBuka"), value: place.hours });
  }
  if (place.phone) {
    rows.push({
      icon: <Phone size={18} aria-hidden="true" />,
      label: t("telepon"),
      value: (
        <a href={`tel:${place.phone}`} className="text-brand-500 hover:underline">
          {place.phone}
        </a>
      ),
    });
  }
  if (place.address) {
    rows.push({
      icon: <MapPin size={18} aria-hidden="true" />,
      label: t("alamat"),
      value: (
        <a
          href={gmapsSearchUrl(`${place.name}, ${place.address}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-500 hover:underline"
        >
          {place.address}
        </a>
      ),
    });
  }
  if (place.payment?.length) {
    rows.push({ icon: <Wallet size={18} aria-hidden="true" />, label: t("pembayaran"), value: place.payment.join(", ") });
  }
  if (place.facilities?.length) {
    rows.push({ icon: <Sparkles size={18} aria-hidden="true" />, label: t("fasilitas"), value: place.facilities.join(", ") });
  }
  if (place.promo) {
    rows.push({ icon: <Tag size={18} aria-hidden="true" />, label: t("promo"), value: place.promo });
  }

  return (
    <div className="card p-5">
      <h2 className="mb-4 text-h3-card text-ink-900">{t("infoTempat")}</h2>
      <dl className="flex flex-col gap-3">
        {rows.map((row, i) => (
          <div key={i} className="flex items-start gap-3 text-ui">
            <span className="mt-0.5 shrink-0 text-brand-500">{row.icon}</span>
            <div>
              <dt className="text-caption text-ink-500">{row.label}</dt>
              <dd className="text-ink-900">{row.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {place.phone && (
          <a href={`tel:${place.phone}`} className="btn-secondary flex-1 justify-center">
            <Phone size={16} aria-hidden="true" /> {tCommon("call")}
          </a>
        )}
        {place.whatsapp && (
          <a
            href={waUrl(place.whatsapp, `Halo, saya lihat ${place.name} di BroSisPKU`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex-1 justify-center"
          >
            <MessageCircle size={16} aria-hidden="true" /> {tCommon("whatsapp")}
          </a>
        )}
        <a
          href={gmapsSearchUrl(`${place.name}, ${place.address}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-1 justify-center"
        >
          <MapPin size={16} aria-hidden="true" /> {tCommon("openMaps")}
        </a>
      </div>
    </div>
  );
}
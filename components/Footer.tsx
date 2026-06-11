"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Instagram, Facebook, Youtube, AtSign } from "lucide-react";
import { getCategories, getSiteConfig } from "@/lib/api";

const categories = getCategories();
const popularSlugs = ["coffee-shop", "restoran", "street-food", "masakan-padang", "seafood", "minuman"];

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const site = getSiteConfig();
  const popular = categories.filter((c) => popularSlugs.includes(c.slug));

  return (
    <footer className="bg-surface-dark text-white">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="mb-3 inline-flex items-center gap-2 text-h4 font-semibold">
            <span className="rounded bg-brand-500 px-2 py-1 text-white">Bro</span>
            <span>SisPKU</span>
          </Link>
          <p className="mb-4 text-ui text-white/70">{t("aboutText")}</p>
          <div className="flex gap-2">
            <SocialLink href={site.social.instagram} label="Instagram"><Instagram size={18} aria-hidden="true" /></SocialLink>
            <SocialLink href={site.social.facebook} label="Facebook"><Facebook size={18} aria-hidden="true" /></SocialLink>
            <SocialLink href={site.social.youtube} label="YouTube"><Youtube size={18} aria-hidden="true" /></SocialLink>
            <SocialLink href={site.social.tiktok} label="TikTok"><AtSign size={18} aria-hidden="true" /></SocialLink>
            <SocialLink href={site.social.threads} label="Threads"><AtSign size={18} aria-hidden="true" /></SocialLink>
            <SocialLink href={site.social.x} label="X"><AtSign size={18} aria-hidden="true" /></SocialLink>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-h4 font-semibold">{t("popularCategories")}</h2>
          <ul className="space-y-2">
            {popular.map((c) => (
              <li key={c.slug}>
                <Link href={`/kategori/${c.slug}`} className="text-ui text-white/70 hover:text-white hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-h4 font-semibold">{t("information")}</h2>
          <ul className="space-y-2">
            <li><Link href="/panduan-pekanbaru" className="text-ui text-white/70 hover:text-white hover:underline">{tNav("panduanPekanbaru")}</Link></li>
            <li><Link href="/event" className="text-ui text-white/70 hover:text-white hover:underline">{tNav("event")}</Link></li>
            <li><Link href="/peta" className="text-ui text-white/70 hover:text-white hover:underline">{tNav("peta")}</Link></li>
            <li><Link href="/pasang-iklan" className="text-ui text-white/70 hover:text-white hover:underline">{tNav("pasangIklan")}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-h4 font-semibold">{t("legal")}</h2>
          <ul className="space-y-2">
            <li><Link href="/privasi" className="text-ui text-white/70 hover:text-white hover:underline">{t("privacy")}</Link></li>
            <li><Link href="/tentang" className="text-ui text-white/70 hover:text-white hover:underline">{t("about2")}</Link></li>
            <li>
              <a href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`} className="text-ui text-white/70 hover:text-white hover:underline">
                {t("contact")}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-4 text-caption text-white/50">
          {t("copyright", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-brand-500 hover:text-white"
    >
      {children}
    </a>
  );
}

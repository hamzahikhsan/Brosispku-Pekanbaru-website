"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  const t = useTranslations("breadcrumb");

  const itemListElement = [
    { "@type": "ListItem", position: 1, name: t("home"), item: "https://brosispku.com/" },
    ...items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: item.label,
      ...(item.href ? { item: `https://brosispku.com${item.href}` } : {}),
    })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };

  return (
    <nav aria-label="Breadcrumb" className="container-page py-3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1.5 text-caption text-ink-600">
        <li className="flex items-center gap-1.5">
          <Link href="/" className="hover:text-brand-500 hover:underline">
            {t("home")}
          </Link>
          <ChevronRight size={12} aria-hidden="true" />
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {item.href && i < items.length - 1 ? (
              <>
                <Link href={item.href} className="hover:text-brand-500 hover:underline">
                  {item.label}
                </Link>
                <ChevronRight size={12} aria-hidden="true" />
              </>
            ) : (
              <span className="text-ink-900" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
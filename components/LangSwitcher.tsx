"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeNames, type Locale } from "@/i18n/routing";
import { Globe, Check } from "lucide-react";
import { cx } from "@/lib/utils";

export default function LangSwitcher({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function switchTo(next: Locale) {
    setOpen(false);
    router.replace(pathname, { locale: next });
  }

  if (variant === "mobile") {
    return (
      <div className="border-t border-line-light pt-3 mt-3">
        <p className="px-2 text-caption text-ink-400 mb-2">{t("bahasa")}</p>
        <div className="grid grid-cols-2 gap-2">
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => switchTo(l)}
              className={cx(
                "chip justify-start",
                l === locale && "chip-active"
              )}
            >
              {l === locale && <Check size={14} aria-hidden="true" />}
              {localeNames[l]}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={t("bahasa")}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 min-w-[44px] items-center gap-1.5 rounded px-2 text-ui text-white hover:bg-white/10"
      >
        <Globe size={18} aria-hidden="true" />
        <span className="hidden lg:inline">{localeNames[locale as Locale]}</span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute end-0 z-50 mt-2 w-56 rounded-nav border border-line bg-white py-2 shadow-z3"
        >
          {locales.map((l) => (
            <button
              key={l}
              role="menuitem"
              onClick={() => switchTo(l)}
              className={cx(
                "flex w-full items-center justify-between px-4 py-2 text-start text-ui text-ink-900 hover:bg-surface-alt",
                l === locale && "text-brand-500 font-medium"
              )}
            >
              {localeNames[l]}
              {l === locale && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

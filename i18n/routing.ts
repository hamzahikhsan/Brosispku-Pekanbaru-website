import { defineRouting } from "next-intl/routing";

export const locales = ["id", "en", "ms", "zh", "ja", "ar", "ko"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  id: "Bahasa Indonesia",
  en: "English",
  ms: "Bahasa Melayu",
  zh: "中文",
  ja: "日本語",
  ar: "العربية",
  ko: "한국어",
};

export const rtlLocales: Locale[] = ["ar"];

export const routing = defineRouting({
  locales,
  defaultLocale: "id",
  localePrefix: "as-needed",
});

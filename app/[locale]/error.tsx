"use client";

import { useTranslations } from "next-intl";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");

  return (
    <div className="container-page flex flex-col items-center gap-4 py-24 text-center">
      <AlertTriangle size={48} className="text-accent" aria-hidden="true" />
      <h1 className="text-h1 text-ink-900">{t("title")}</h1>
      <p className="max-w-md text-body text-ink-600">{t("subtitle")}</p>
      <button type="button" onClick={() => reset()} className="btn-primary">
        {t("retry")}
      </button>
    </div>
  );
}

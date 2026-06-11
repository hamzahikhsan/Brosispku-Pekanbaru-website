"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(false);
  const t = useTranslations("common");

  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;

    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 2);
      setIdle(false);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setIdle(true), 2000);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(idleTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={t("backToTop")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 end-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-z3 transition-opacity hover:bg-brand-600 ${
        idle ? "opacity-40" : "opacity-100"
      }`}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}

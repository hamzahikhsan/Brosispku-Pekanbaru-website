"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Share2, Link as LinkIcon, Check, Facebook, MessageCircle } from "lucide-react";

export default function ShareButton({ title, url }: { title: string; url: string }) {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  async function handleClick() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled
      }
      return;
    }
    setOpen((prev) => !prev);
  }

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={handleClick} className="btn-secondary">
        <Share2 size={16} aria-hidden="true" /> {t("share")}
      </button>
      {open && (
        <div className="absolute end-0 top-full z-20 mt-2 w-56 rounded-card border border-line bg-white p-2 shadow-z3">
          <button
            type="button"
            onClick={copyLink}
            className="flex w-full items-center gap-2 rounded px-3 py-2 text-start text-ui text-ink-700 hover:bg-surface"
          >
            {copied ? <Check size={16} aria-hidden="true" className="text-green-600" /> : <LinkIcon size={16} aria-hidden="true" />}
            {copied ? t("linkCopied") : t("copyLink")}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center gap-2 rounded px-3 py-2 text-start text-ui text-ink-700 hover:bg-surface"
          >
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center gap-2 rounded px-3 py-2 text-start text-ui text-ink-700 hover:bg-surface"
          >
            <Facebook size={16} aria-hidden="true" /> Facebook
          </a>
        </div>
      )}
    </div>
  );
}

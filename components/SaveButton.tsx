"use client";

import { Bookmark } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWishlist } from "@/lib/useWishlist";
import { cx } from "@/lib/utils";

export default function SaveButton({ postId, size = "md" }: { postId: string; size?: "sm" | "md" }) {
  const { isSaved, toggle } = useWishlist();
  const t = useTranslations("common");
  const saved = isSaved(postId);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? t("saved") : t("save")}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(postId);
      }}
      className={cx(
        "flex items-center justify-center rounded-full bg-white/90 text-ink-700 shadow-z1 backdrop-blur transition-colors hover:text-brand-500",
        size === "md" ? "h-11 w-11" : "h-9 w-9"
      )}
    >
      <Bookmark size={18} aria-hidden="true" className={saved ? "fill-brand-500 text-brand-500" : ""} />
    </button>
  );
}

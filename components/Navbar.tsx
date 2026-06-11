"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X, Search, ChevronDown, Bookmark, ArrowRight } from "lucide-react";
import { getCategories, getAreas } from "@/lib/api";
import { cx } from "@/lib/utils";
import LangSwitcher from "./LangSwitcher";
import { useWishlist } from "@/lib/useWishlist";

const categories = getCategories();
const areas = getAreas();

const kulinerCats = categories.filter((c) => c.group === "kuliner");
const mealtimeCats = categories.filter((c) => c.group === "mealtime");
const bisnisCats = categories.filter((c) => c.group === "bisnis");
const infoCats = categories.filter((c) => c.group === "info");

export default function Navbar() {
  const t = useTranslations("nav");
  const tFilter = useTranslations("filter");
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { ids } = useWishlist();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function toggleMenu(name: string) {
    setOpenMenu((cur) => (cur === name ? null : name));
  }

  return (
    <header className="sticky top-0 z-50 bg-surface-dark text-white">
      <nav ref={navRef} className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-h4 font-semibold tracking-tight">
          <span className="rounded bg-brand-500 px-2 py-1 text-white">Bro</span>
          <span>SisPKU</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden flex-1 items-center gap-1 lg:flex">
          <NavDropdown
            label={t("kuliner")}
            isOpen={openMenu === "kuliner"}
            onToggle={() => toggleMenu("kuliner")}
          >
            <div className="grid w-[560px] grid-cols-2 gap-6 p-5">
              <MenuColumn title={t("groupKuliner")} items={kulinerCats} />
              <div>
                <MenuColumn title="" items={mealtimeCats} titleOverride={tFilter("mealtime")} />
                <Link href="/" className="mt-3 inline-flex items-center gap-1 text-ui font-medium text-brand-500 hover:text-brand-600">
                  {t("lihatSemua")} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </NavDropdown>

          <NavDropdown
            label={t("tempatLayanan")}
            isOpen={openMenu === "bisnis"}
            onToggle={() => toggleMenu("bisnis")}
          >
            <div className="grid w-[680px] grid-cols-3 gap-6 p-5">
              <MenuColumn title={t("groupGayaHidup")} items={bisnisCats.filter((c) => c.subgroup === "gaya-hidup")} />
              <MenuColumn title={t("groupLayanan")} items={bisnisCats.filter((c) => c.subgroup === "layanan")} />
              <MenuColumn title={t("groupBelanja")} items={bisnisCats.filter((c) => c.subgroup === "belanja")} />
            </div>
          </NavDropdown>

          <NavDropdown
            label={t("infoKota")}
            isOpen={openMenu === "info"}
            onToggle={() => toggleMenu("info")}
          >
            <div className="grid w-[280px] gap-1 p-3">
              {infoCats.map((c) => (
                <Link
                  key={c.slug}
                  href={`/kategori/${c.slug}`}
                  className="rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt hover:text-brand-500"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </NavDropdown>

          <Link
            href="/event"
            className="rounded px-3 py-2 text-ui font-normal text-white/90 hover:bg-white/10 hover:text-white"
          >
            {t("event")}
          </Link>
          <Link
            href="/peta"
            className="rounded px-3 py-2 text-ui font-normal text-white/90 hover:bg-white/10 hover:text-white"
          >
            {t("peta")}
          </Link>

          <NavDropdown
            label={t("panduan")}
            isOpen={openMenu === "panduan"}
            onToggle={() => toggleMenu("panduan")}
          >
            <div className="grid w-[260px] gap-1 p-3">
              <Link href="/panduan-pekanbaru" className="rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt hover:text-brand-500">
                {t("panduanPekanbaru")}
              </Link>
              <div className="my-1 border-t border-line-light" />
              {areas.map((a) => (
                <Link key={a.slug} href={`/kawasan/${a.slug}`} className="rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt hover:text-brand-500">
                  {a.name}
                </Link>
              ))}
            </div>
          </NavDropdown>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <Link
            href="/cari"
            aria-label={tFilter("searchPlaceholder")}
            className="flex h-11 w-11 items-center justify-center rounded text-white hover:bg-white/10"
          >
            <Search size={20} aria-hidden="true" />
          </Link>
          <Link
            href="/tersimpan"
            aria-label={t("tersimpan")}
            className="relative hidden h-11 w-11 items-center justify-center rounded text-white hover:bg-white/10 sm:flex"
          >
            <Bookmark size={20} aria-hidden="true" />
            {ids.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
                {ids.length}
              </span>
            )}
          </Link>
          <div className="hidden lg:block">
            <LangSwitcher />
          </div>
          <Link href="/pasang-iklan" className="ms-1 hidden rounded bg-brand-500 px-4 py-2.5 text-ui font-normal text-white hover:bg-brand-600 lg:inline-flex">
            {t("pasangIklan")} <ArrowRight size={14} className="ms-1.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={t("menu")}
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded text-white hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && <MobileDrawer onClose={() => setMobileOpen(false)} />}
    </header>
  );
}

function NavDropdown({
  label,
  isOpen,
  onToggle,
  children,
}: {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex items-center gap-1 rounded px-3 py-2 text-ui font-normal text-white/90 hover:bg-white/10 hover:text-white"
      >
        {label}
        <ChevronDown size={14} className={cx("transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="absolute start-0 top-full z-50 mt-1 rounded-nav border border-line bg-white text-ink-900 shadow-z3">
          {children}
        </div>
      )}
    </div>
  );
}

function MenuColumn({ title, items, titleOverride }: { title: string; items: { slug: string; name: string }[]; titleOverride?: string }) {
  return (
    <div>
      <p className="mb-2 text-caption font-semibold uppercase tracking-wide text-ink-400">{titleOverride ?? title}</p>
      <div className="grid gap-0.5">
        {items.map((c) => (
          <Link key={c.slug} href={`/kategori/${c.slug}`} className="rounded px-2 py-1.5 text-ui text-ink-700 hover:bg-surface-alt hover:text-brand-500">
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const t = useTranslations("nav");
  const tFilter = useTranslations("filter");
  const [openSection, setOpenSection] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const focusable = drawerRef.current?.querySelector<HTMLElement>("a, button, input");
    focusable?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function toggle(name: string) {
    setOpenSection((cur) => (cur === name ? null : name));
  }

  return (
    <div
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 top-16 z-50 overflow-y-auto bg-white text-ink-900 lg:hidden"
    >
      <div className="container-page py-4">
        <Link href="/cari" className="input-field mb-4 flex items-center gap-2 text-ink-400">
          <Search size={16} aria-hidden="true" /> {tFilter("searchPlaceholder")}
        </Link>

        <Accordion title={t("kuliner")} open={openSection === "kuliner"} onToggle={() => toggle("kuliner")}>
          {[...kulinerCats, ...mealtimeCats].map((c) => (
            <Link key={c.slug} href={`/kategori/${c.slug}`} className="block rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt min-h-[44px]">
              {c.name}
            </Link>
          ))}
        </Accordion>

        <Accordion title={t("tempatLayanan")} open={openSection === "bisnis"} onToggle={() => toggle("bisnis")}>
          {bisnisCats.map((c) => (
            <Link key={c.slug} href={`/kategori/${c.slug}`} className="block rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt min-h-[44px]">
              {c.name}
            </Link>
          ))}
        </Accordion>

        <Accordion title={t("infoKota")} open={openSection === "info"} onToggle={() => toggle("info")}>
          {infoCats.map((c) => (
            <Link key={c.slug} href={`/kategori/${c.slug}`} className="block rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt min-h-[44px]">
              {c.name}
            </Link>
          ))}
        </Accordion>

        <Link href="/event" className="block rounded px-3 py-3 text-ui font-medium text-ink-900 hover:bg-surface-alt min-h-[44px]">
          {t("event")}
        </Link>
        <Link href="/peta" className="block rounded px-3 py-3 text-ui font-medium text-ink-900 hover:bg-surface-alt min-h-[44px]">
          {t("peta")}
        </Link>
        <Link href="/tersimpan" className="block rounded px-3 py-3 text-ui font-medium text-ink-900 hover:bg-surface-alt min-h-[44px]">
          {t("tersimpan")}
        </Link>

        <Accordion title={t("panduan")} open={openSection === "panduan"} onToggle={() => toggle("panduan")}>
          <Link href="/panduan-pekanbaru" className="block rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt min-h-[44px]">
            {t("panduanPekanbaru")}
          </Link>
          {areas.map((a) => (
            <Link key={a.slug} href={`/kawasan/${a.slug}`} className="block rounded px-3 py-2.5 text-ui text-ink-700 hover:bg-surface-alt min-h-[44px]">
              {a.name}
            </Link>
          ))}
        </Accordion>

        <Link href="/pasang-iklan" className="btn-primary mt-4 w-full">
          {t("pasangIklan")} <ArrowRight size={14} aria-hidden="true" />
        </Link>

        <LangSwitcher variant="mobile" />
      </div>
    </div>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line-light">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex min-h-[44px] w-full items-center justify-between py-3 text-start text-ui font-medium text-ink-900"
      >
        {title}
        <ChevronDown size={16} className={cx("transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && <div className="grid gap-0.5 pb-2">{children}</div>}
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Newspaper, CalendarDays, Tags, LogOut, ExternalLink } from "lucide-react";
import { useAdminAuth } from "@/lib/useAdminAuth";
import { cx } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/konten", label: "Konten", icon: Newspaper },
  { href: "/admin/event", label: "Event", icon: CalendarDays },
  { href: "/admin/kategori", label: "Kategori", icon: Tags },
];

export default function AdminNav() {
  const pathname = usePathname();
  const { logout } = useAdminAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <span className="text-h3-card text-ink-900">Admin BroSisPKU</span>
        <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "flex items-center gap-1.5 whitespace-nowrap rounded-nav px-3 py-2 text-ui font-medium transition-colors",
                  active ? "bg-brand-50 text-brand-600" : "text-ink-600 hover:bg-surface"
                )}
              >
                <Icon size={16} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/" target="_blank" className="btn-ghost">
            <ExternalLink size={16} aria-hidden="true" /> Lihat Situs
          </Link>
          <button type="button" onClick={logout} className="btn-ghost">
            <LogOut size={16} aria-hidden="true" /> Keluar
          </button>
        </div>
      </div>
    </header>
  );
}

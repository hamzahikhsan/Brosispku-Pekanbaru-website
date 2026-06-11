"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Newspaper, CalendarDays, Tags, MapPin, Plus } from "lucide-react";
import { getAllPosts, getAllEvents, getCategories, getLocations } from "@/lib/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ posts: 0, events: 0, categories: 0, locations: 0 });

  useEffect(() => {
    setStats({
      posts: getAllPosts().length,
      events: getAllEvents().length,
      categories: getCategories().length,
      locations: getLocations().length,
    });
  }, []);

  const cards = [
    { label: "Total Konten", value: stats.posts, icon: Newspaper, href: "/admin/konten" },
    { label: "Total Event", value: stats.events, icon: CalendarDays, href: "/admin/event" },
    { label: "Kategori", value: stats.categories, icon: Tags, href: "/admin/kategori" },
    { label: "Lokasi", value: stats.locations, icon: MapPin, href: "/peta" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-h1 text-ink-900">Dashboard</h1>
        <p className="mt-1 text-ui text-ink-600">Ringkasan data BroSisPKU (prototype, tersimpan di localStorage browser).</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="card flex flex-col gap-2 p-5 hover:shadow-z2">
            <Icon size={22} className="text-brand-500" aria-hidden="true" />
            <span className="text-h2 text-ink-900">{value}</span>
            <span className="text-caption text-ink-500">{label}</span>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/admin/konten/baru" className="btn-primary">
          <Plus size={16} aria-hidden="true" /> Tambah Konten
        </Link>
        <Link href="/admin/event/baru" className="btn-secondary">
          <Plus size={16} aria-hidden="true" /> Tambah Event
        </Link>
      </div>
    </div>
  );
}

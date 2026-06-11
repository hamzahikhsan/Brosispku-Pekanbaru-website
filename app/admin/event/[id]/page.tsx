"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import { getEventById, getCategories, getLocations } from "@/lib/api";
import { getLocalEvents, upsertLocalEvent, deleteLocalEvent, generateId, slugify } from "@/lib/adminStore";
import { cx } from "@/lib/utils";
import type { EventItem } from "@/lib/types";

function emptyEvent(): EventItem {
  const now = new Date();
  return {
    id: generateId("local-event"),
    slug: "",
    title: "",
    category: "",
    date_start: now.toISOString(),
    date_end: now.toISOString(),
    time: "",
    venue: "",
    address: "",
    lat: 0.5071,
    lng: 101.4478,
    price: "",
    is_free: true,
    organizer: "",
    description_md: "",
    thumbnail: "/images/events/20001.svg",
    instagram_url: "https://instagram.com/brosispku",
    locations: [],
  };
}

function toLocalInput(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function AdminEventFormPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const isNew = params.id === "baru";

  const [event, setEvent] = useState<EventItem>(emptyEvent());
  const categories = getCategories();
  const locations = getLocations();

  useEffect(() => {
    if (isNew) return;
    const local = getLocalEvents().find((e) => e.id === params.id);
    if (local) {
      setEvent(local);
      return;
    }
    const existing = getEventById(params.id);
    if (existing) setEvent(existing);
  }, [isNew, params.id]);

  function update<K extends keyof EventItem>(key: K, value: EventItem[K]) {
    setEvent((prev) => ({ ...prev, [key]: value }));
  }

  function toggleLocation(slug: string) {
    setEvent((prev) => ({
      ...prev,
      locations: prev.locations.includes(slug) ? prev.locations.filter((l) => l !== slug) : [...prev.locations, slug],
    }));
  }

  function handleSave() {
    const slug = event.slug || slugify(event.title);
    const id = isNew ? generateId("local-event") : event.id;
    upsertLocalEvent({ ...event, id, slug });
    router.push("/admin/event");
  }

  function handleDelete() {
    if (!confirm("Hapus event ini?")) return;
    deleteLocalEvent(event.id);
    router.push("/admin/event");
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-h1 text-ink-900">{isNew ? "Tambah Event" : "Edit Event"}</h1>

      <div className="card flex flex-col gap-4 p-5">
        <Field label="Judul Event">
          <input className="input-field" value={event.title} onChange={(e) => update("title", e.target.value)} />
        </Field>
        <Field label="Slug (opsional, auto dari judul)">
          <input className="input-field" value={event.slug} onChange={(e) => update("slug", slugify(e.target.value))} placeholder={slugify(event.title)} />
        </Field>
        <Field label="Deskripsi (Markdown)">
          <textarea className="input-field min-h-32 font-mono text-caption" value={event.description_md} onChange={(e) => update("description_md", e.target.value)} />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Mulai">
            <input type="datetime-local" className="input-field" value={toLocalInput(event.date_start)} onChange={(e) => update("date_start", new Date(e.target.value).toISOString())} />
          </Field>
          <Field label="Selesai">
            <input type="datetime-local" className="input-field" value={toLocalInput(event.date_end)} onChange={(e) => update("date_end", new Date(e.target.value).toISOString())} />
          </Field>
        </div>

        <Field label="Waktu (teks bebas, contoh: 09:00 - 17:00)">
          <input className="input-field" value={event.time} onChange={(e) => update("time", e.target.value)} />
        </Field>

        <Field label="Kategori Event">
          <select className="input-field" value={event.category} onChange={(e) => update("category", e.target.value)}>
            <option value="">Pilih kategori</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Lokasi/Venue">
          <input className="input-field" value={event.venue} onChange={(e) => update("venue", e.target.value)} />
        </Field>
        <Field label="Alamat">
          <input className="input-field" value={event.address} onChange={(e) => update("address", e.target.value)} />
        </Field>

        <div>
          <p className="mb-2 text-ui font-medium text-ink-900">Kawasan</p>
          <div className="flex flex-wrap gap-2">
            {locations.map((loc) => (
              <button
                key={loc.slug}
                type="button"
                onClick={() => toggleLocation(loc.slug)}
                className={cx("chip", event.locations.includes(loc.slug) && "chip-active")}
                aria-pressed={event.locations.includes(loc.slug)}
              >
                {loc.name}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2 text-ui font-medium text-ink-900">
          <input type="checkbox" checked={event.is_free} onChange={(e) => update("is_free", e.target.checked)} className="h-5 w-5" />
          Gratis
        </label>

        {!event.is_free && (
          <Field label="Harga">
            <input className="input-field" value={event.price} onChange={(e) => update("price", e.target.value)} placeholder="Rp50.000" />
          </Field>
        )}

        <Field label="Penyelenggara">
          <input className="input-field" value={event.organizer} onChange={(e) => update("organizer", e.target.value)} />
        </Field>
        <Field label="Link Instagram">
          <input className="input-field" value={event.instagram_url} onChange={(e) => update("instagram_url", e.target.value)} />
        </Field>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={handleSave} className="btn-primary">
          <Save size={16} aria-hidden="true" /> Simpan
        </button>
        {!isNew && (
          <button type="button" onClick={handleDelete} className="btn-ghost text-red-600">
            <Trash2 size={16} aria-hidden="true" /> Hapus
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-ui">
      <span className="font-medium text-ink-900">{label}</span>
      {children}
    </label>
  );
}

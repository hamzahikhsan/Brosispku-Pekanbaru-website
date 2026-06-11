"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import { getPostById, getCategories, getLocations } from "@/lib/api";
import { getLocalPosts, upsertLocalPost, deleteLocalPost, generateId, slugify, type AdminPost } from "@/lib/adminStore";
import { cx, badgeClassForCategory } from "@/lib/utils";
import type { PostType, PlaceInfo } from "@/lib/types";
import PreviewCard from "@/components/admin/PreviewCard";

const EMPTY_PLACE: PlaceInfo = {
  name: "",
  phone: "",
  whatsapp: "",
  instagram: "",
  address: "",
  lat: 0.5071,
  lng: 101.4478,
  hours: "",
  price_range: "",
  promo: null,
  payment: [],
  facilities: [],
  branches: [],
};

function emptyPost(): AdminPost {
  return {
    id: generateId("local"),
    slug: "",
    type: "place_review",
    title: "",
    excerpt: "",
    body_md: "",
    thumbnail: "/images/posts/11001.svg",
    thumbnail_alt: "",
    categories: [],
    mealtimes: [],
    locations: [],
    published_at: new Date().toISOString(),
    instagram_url: "https://instagram.com/brosispku",
    stats: { likes: 0, comments: 0, saves: 0, shares: 0 },
    place: null,
    status: "draft",
  };
}

export default function AdminKontenFormPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const isNew = params.id === "baru";

  const [post, setPost] = useState<AdminPost>(emptyPost());
  const [hasPlace, setHasPlace] = useState(false);
  const categories = getCategories();
  const locations = getLocations();

  useEffect(() => {
    if (isNew) return;
    const local = getLocalPosts().find((p) => p.id === params.id);
    if (local) {
      setPost(local);
      setHasPlace(Boolean(local.place));
      return;
    }
    const existing = getPostById(params.id);
    if (existing) {
      setPost({ ...existing, status: "published" });
      setHasPlace(Boolean(existing.place));
    }
  }, [isNew, params.id]);

  function update<K extends keyof AdminPost>(key: K, value: AdminPost[K]) {
    setPost((prev) => ({ ...prev, [key]: value }));
  }

  function toggleArrayValue(key: "categories" | "mealtimes" | "locations", value: string) {
    setPost((prev) => {
      const arr = prev[key];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next };
    });
  }

  function updatePlace<K extends keyof PlaceInfo>(key: K, value: PlaceInfo[K]) {
    setPost((prev) => ({ ...prev, place: { ...(prev.place ?? EMPTY_PLACE), [key]: value } }));
  }

  function handleSave() {
    const slug = post.slug || slugify(post.title);
    const id = isNew ? generateId("local") : post.id;
    const finalPost: AdminPost = {
      ...post,
      id,
      slug,
      thumbnail_alt: post.thumbnail_alt || post.title,
      place: hasPlace ? post.place ?? EMPTY_PLACE : null,
    };
    upsertLocalPost(finalPost);
    router.push("/admin/konten");
  }

  function handleDelete() {
    if (!confirm("Hapus konten ini?")) return;
    deleteLocalPost(post.id);
    router.push("/admin/konten");
  }

  const mealtimeCategories = categories.filter((c) => c.group === "mealtime");
  const contentCategories = categories.filter((c) => c.group !== "mealtime");

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-h1 text-ink-900">{isNew ? "Tambah Konten" : "Edit Konten"}</h1>
        </div>

        <div className="card flex flex-col gap-4 p-5">
          <Field label="Judul">
            <input className="input-field" value={post.title} onChange={(e) => update("title", e.target.value)} />
          </Field>
          <Field label="Slug (opsional, auto dari judul)">
            <input className="input-field" value={post.slug} onChange={(e) => update("slug", slugify(e.target.value))} placeholder={slugify(post.title)} />
          </Field>
          <Field label="Ringkasan (excerpt)">
            <textarea className="input-field min-h-20" value={post.excerpt} onChange={(e) => update("excerpt", e.target.value)} />
          </Field>
          <Field label="Konten (Markdown)">
            <textarea className="input-field min-h-48 font-mono text-caption" value={post.body_md} onChange={(e) => update("body_md", e.target.value)} />
          </Field>
          <Field label="Tipe Konten">
            <select className="input-field" value={post.type} onChange={(e) => update("type", e.target.value as PostType)}>
              <option value="place_review">Review Tempat</option>
              <option value="news">Berita</option>
              <option value="story">Cerita Warga</option>
              <option value="activity">Kegiatan</option>
            </select>
          </Field>
          <Field label="Status">
            <select className="input-field" value={post.status} onChange={(e) => update("status", e.target.value as AdminPost["status"])}>
              <option value="draft">Draft</option>
              <option value="published">Publish</option>
            </select>
          </Field>
          <Field label="Link Instagram">
            <input className="input-field" value={post.instagram_url} onChange={(e) => update("instagram_url", e.target.value)} />
          </Field>
        </div>

        <div className="card flex flex-col gap-4 p-5">
          <h2 className="text-h3-card text-ink-900">Kategori & Lokasi</h2>
          <ChipGroup label="Waktu Makan" items={mealtimeCategories} active={post.mealtimes} onToggle={(slug) => toggleArrayValue("mealtimes", slug)} />
          <ChipGroup label="Kategori" items={contentCategories} active={post.categories} onToggle={(slug) => toggleArrayValue("categories", slug)} />
          <ChipGroup label="Lokasi" items={locations.map((l) => ({ slug: l.slug, name: l.name }))} active={post.locations} onToggle={(slug) => toggleArrayValue("locations", slug)} />
        </div>

        <div className="card flex flex-col gap-4 p-5">
          <label className="flex items-center gap-2 text-ui font-medium text-ink-900">
            <input type="checkbox" checked={hasPlace} onChange={(e) => setHasPlace(e.target.checked)} className="h-5 w-5" />
            Ini adalah tempat usaha (tampilkan Info Tempat)
          </label>

          {hasPlace && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Nama Tempat">
                <input className="input-field" value={post.place?.name ?? ""} onChange={(e) => updatePlace("name", e.target.value)} />
              </Field>
              <Field label="Harga">
                <input className="input-field" value={post.place?.price_range ?? ""} onChange={(e) => updatePlace("price_range", e.target.value)} placeholder="Rp15.000 - Rp50.000" />
              </Field>
              <Field label="Jam Buka">
                <input className="input-field" value={post.place?.hours ?? ""} onChange={(e) => updatePlace("hours", e.target.value)} placeholder="08:00 - 22:00" />
              </Field>
              <Field label="Telepon">
                <input className="input-field" value={post.place?.phone ?? ""} onChange={(e) => updatePlace("phone", e.target.value)} />
              </Field>
              <Field label="WhatsApp">
                <input className="input-field" value={post.place?.whatsapp ?? ""} onChange={(e) => updatePlace("whatsapp", e.target.value)} />
              </Field>
              <Field label="Instagram">
                <input className="input-field" value={post.place?.instagram ?? ""} onChange={(e) => updatePlace("instagram", e.target.value)} />
              </Field>
              <Field label="Alamat" className="sm:col-span-2">
                <input className="input-field" value={post.place?.address ?? ""} onChange={(e) => updatePlace("address", e.target.value)} />
              </Field>
              <Field label="Pembayaran (pisahkan koma)" className="sm:col-span-2">
                <input
                  className="input-field"
                  value={post.place?.payment?.join(", ") ?? ""}
                  onChange={(e) => updatePlace("payment", e.target.value.split(",").map((v) => v.trim()).filter(Boolean))}
                />
              </Field>
              <Field label="Fasilitas (pisahkan koma)" className="sm:col-span-2">
                <input
                  className="input-field"
                  value={post.place?.facilities?.join(", ") ?? ""}
                  onChange={(e) => updatePlace("facilities", e.target.value.split(",").map((v) => v.trim()).filter(Boolean))}
                />
              </Field>
              <Field label="Promo" className="sm:col-span-2">
                <input className="input-field" value={post.place?.promo ?? ""} onChange={(e) => updatePlace("promo", e.target.value)} />
              </Field>
            </div>
          )}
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

      <div className="lg:sticky lg:top-24 lg:self-start">
        <h2 className="mb-3 text-h3-card text-ink-900">Pratinjau</h2>
        <div className="max-w-xs">
          <PreviewCard post={post} />
        </div>
        {post.categories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {post.categories.map((slug) => {
              const cat = categories.find((c) => c.slug === slug);
              if (!cat) return null;
              return (
                <span key={slug} className={cx("badge", badgeClassForCategory(slug, categories))}>
                  {cat.name}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cx("flex flex-col gap-1.5 text-ui", className)}>
      <span className="font-medium text-ink-900">{label}</span>
      {children}
    </label>
  );
}

function ChipGroup({
  label,
  items,
  active,
  onToggle,
}: {
  label: string;
  items: Array<{ slug: string; name: string }>;
  active: string[];
  onToggle: (slug: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="mb-2 text-ui font-medium text-ink-900">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => onToggle(item.slug)}
            className={cx("chip", active.includes(item.slug) && "chip-active")}
            aria-pressed={active.includes(item.slug)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}

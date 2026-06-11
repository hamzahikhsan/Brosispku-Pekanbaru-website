"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getAllPosts, getCategoryBySlug } from "@/lib/api";
import { getLocalPosts, deleteLocalPost } from "@/lib/adminStore";
import { formatDate, cx } from "@/lib/utils";
import type { Post } from "@/lib/types";

export default function AdminKontenPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [localIds, setLocalIds] = useState<Set<string>>(new Set());

  function refresh() {
    setPosts(getAllPosts());
    setLocalIds(new Set(getLocalPosts().map((p) => p.id)));
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleDelete(id: string) {
    if (!confirm("Hapus konten ini?")) return;
    deleteLocalPost(id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-ink-900">Konten</h1>
          <p className="mt-1 text-ui text-ink-600">{posts.length} konten total</p>
        </div>
        <Link href="/admin/konten/baru" className="btn-primary">
          <Plus size={16} aria-hidden="true" /> Tambah Konten
        </Link>
      </div>

      <div className="overflow-x-auto rounded-card border border-line bg-white">
        <table className="w-full text-start text-ui">
          <thead className="border-b border-line bg-surface text-caption uppercase text-ink-500">
            <tr>
              <th className="px-4 py-3 text-start">Judul</th>
              <th className="px-4 py-3 text-start">Kategori</th>
              <th className="px-4 py-3 text-start">Tanggal</th>
              <th className="px-4 py-3 text-start">Status</th>
              <th className="px-4 py-3 text-end">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => {
              const isLocal = localIds.has(post.id);
              const cat = getCategoryBySlug(post.categories[0]);
              return (
                <tr key={post.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium text-ink-900">
                    <span className="line-clamp-1 max-w-xs">{post.title}</span>
                  </td>
                  <td className="px-4 py-3 text-ink-600">{cat?.name ?? "-"}</td>
                  <td className="px-4 py-3 text-ink-600">{formatDate(post.published_at)}</td>
                  <td className="px-4 py-3">
                    <span className={cx("badge", isLocal ? "bg-accent" : "bg-badge-info")}>{isLocal ? "Draft Lokal" : "Bawaan"}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/konten/${post.id}`} className="rounded-nav p-2 text-ink-500 hover:bg-surface hover:text-brand-500" aria-label="Edit">
                        <Pencil size={16} aria-hidden="true" />
                      </Link>
                      {isLocal && (
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          className="rounded-nav p-2 text-ink-500 hover:bg-surface hover:text-red-600"
                          aria-label="Hapus"
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

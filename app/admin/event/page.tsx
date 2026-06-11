"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getAllEvents } from "@/lib/api";
import { getLocalEvents, deleteLocalEvent } from "@/lib/adminStore";
import { formatDate, cx } from "@/lib/utils";
import type { EventItem } from "@/lib/types";

export default function AdminEventPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [localIds, setLocalIds] = useState<Set<string>>(new Set());

  function refresh() {
    setEvents(getAllEvents());
    setLocalIds(new Set(getLocalEvents().map((e) => e.id)));
  }

  useEffect(() => {
    refresh();
  }, []);

  function handleDelete(id: string) {
    if (!confirm("Hapus event ini?")) return;
    deleteLocalEvent(id);
    refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-ink-900">Event</h1>
          <p className="mt-1 text-ui text-ink-600">{events.length} event total</p>
        </div>
        <Link href="/admin/event/baru" className="btn-primary">
          <Plus size={16} aria-hidden="true" /> Tambah Event
        </Link>
      </div>

      <div className="overflow-x-auto rounded-card border border-line bg-white">
        <table className="w-full text-start text-ui">
          <thead className="border-b border-line bg-surface text-caption uppercase text-ink-500">
            <tr>
              <th className="px-4 py-3 text-start">Judul</th>
              <th className="px-4 py-3 text-start">Tanggal</th>
              <th className="px-4 py-3 text-start">Lokasi</th>
              <th className="px-4 py-3 text-start">Sumber</th>
              <th className="px-4 py-3 text-end">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isLocal = localIds.has(event.id);
              return (
                <tr key={event.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium text-ink-900">
                    <span className="line-clamp-1 max-w-xs">{event.title}</span>
                  </td>
                  <td className="px-4 py-3 text-ink-600">{formatDate(event.date_start)}</td>
                  <td className="px-4 py-3 text-ink-600">{event.venue}</td>
                  <td className="px-4 py-3">
                    <span className={cx("badge", isLocal ? "bg-accent" : "bg-badge-info")}>{isLocal ? "Lokal" : "Bawaan"}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/event/${event.id}`} className="rounded-nav p-2 text-ink-500 hover:bg-surface hover:text-brand-500" aria-label="Edit">
                        <Pencil size={16} aria-hidden="true" />
                      </Link>
                      {isLocal && (
                        <button
                          type="button"
                          onClick={() => handleDelete(event.id)}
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

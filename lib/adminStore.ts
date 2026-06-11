import type { Post, EventItem } from "./types";

const POSTS_KEY = "brosispku_admin_posts";
const EVENTS_KEY = "brosispku_admin_events";

export type AdminPost = Post & { status: "published" | "draft" };

export function getLocalPosts(): AdminPost[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(POSTS_KEY);
    return raw ? (JSON.parse(raw) as AdminPost[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalPosts(posts: AdminPost[]) {
  window.localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

export function upsertLocalPost(post: AdminPost) {
  const posts = getLocalPosts();
  const index = posts.findIndex((p) => p.id === post.id);
  if (index >= 0) posts[index] = post;
  else posts.push(post);
  saveLocalPosts(posts);
}

export function deleteLocalPost(id: string) {
  saveLocalPosts(getLocalPosts().filter((p) => p.id !== id));
}

export function getLocalEvents(): EventItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(EVENTS_KEY);
    return raw ? (JSON.parse(raw) as EventItem[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalEvents(events: EventItem[]) {
  window.localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
}

export function upsertLocalEvent(event: EventItem) {
  const events = getLocalEvents();
  const index = events.findIndex((e) => e.id === event.id);
  if (index >= 0) events[index] = event;
  else events.push(event);
  saveLocalEvents(events);
}

export function deleteLocalEvent(id: string) {
  saveLocalEvents(getLocalEvents().filter((e) => e.id !== id));
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

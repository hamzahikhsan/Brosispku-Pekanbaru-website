export type CategoryGroup = "kuliner" | "mealtime" | "bisnis" | "info";

export interface Category {
  slug: string;
  group: CategoryGroup;
  subgroup?: string;
  name: string;
  name_i18n?: Record<string, string>;
  description: string;
  icon: string;
}

export interface Location {
  slug: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
}

export interface PlaceInfo {
  name: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  address: string;
  lat: number;
  lng: number;
  hours: string;
  price_range: string;
  promo: string | null;
  payment: string[];
  facilities: string[];
  branches: string[];
}

export type PostType = "place_review" | "news" | "story" | "activity";

export interface PostStats {
  likes: number;
  comments: number;
  saves: number;
  shares: number;
}

export interface PostI18n {
  title?: string;
  excerpt?: string;
  body_md?: string;
  description_md?: string;
}

export interface Post {
  id: string;
  slug: string;
  type: PostType;
  title: string;
  excerpt: string;
  body_md: string;
  thumbnail: string;
  thumbnail_alt: string;
  categories: string[];
  mealtimes: string[];
  locations: string[];
  published_at: string;
  instagram_url: string;
  stats: PostStats;
  place: PlaceInfo | null;
  i18n?: Record<string, PostI18n>;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date_start: string;
  date_end: string;
  time: string;
  venue: string;
  address: string;
  lat: number;
  lng: number;
  price: string;
  is_free: boolean;
  organizer: string;
  description_md: string;
  thumbnail: string;
  instagram_url: string;
  locations: string[];
  i18n?: Record<string, PostI18n>;
}

export interface Area {
  slug: string;
  name: string;
  name_i18n?: Record<string, string>;
  intro_md: string;
  hero_image: string;
  must_try: string[];
  related_area_slugs: string[];
}

export interface AdPackage {
  slug: string;
  name: string;
  price: string;
  description: string;
  features: string[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  founded_year: number;
  whatsapp: string;
  social: Record<string, string>;
  stats: {
    followers_total: string;
    platforms: number;
    since: number;
    monthly_reach: string;
  };
  ad_packages: AdPackage[];
}

export interface GetPostsParams {
  categories?: string[];
  mealtimes?: string[];
  locations?: string[];
  type?: PostType;
  q?: string;
  sort?: "terbaru" | "populer";
  page?: number;
  perPage?: number;
}

export interface GetPostsResult {
  items: Post[];
  total: number;
  hasMore: boolean;
}

export interface GetEventsParams {
  range?: "minggu-ini" | "bulan-ini" | "semua" | "lewat";
  category?: string;
}

export interface SearchResult {
  posts: Post[];
  news: Post[];
  events: EventItem[];
}

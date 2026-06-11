# PRD — BroSisPKU v2 (Redesign Frontend)
## Product Requirements Document untuk Re-generate Website di Claude Code

**Versi:** 1.0 · **Tanggal:** 11 Juni 2026 · **Pemilik:** Hamzah
**Basis:** `ANALISIS-UX-UI-BROSISPKU.md` (audit UX/UI, WCAG 2.1 AA & analisis 5 kompetitor, 11 Juni 2026)
**Output yang diminta:** **Frontend + preview saja** (Next.js + Tailwind, data mock JSON). Backend menyusul di fase berikutnya.

---

## 0. Cara Memakai Dokumen Ini di Claude Code

Dokumen ini dirancang agar bisa langsung dieksekusi oleh Claude Code secara end-to-end:

1. Letakkan file ini di root repo sebagai `PRD.md`.
2. Mulai sesi Claude Code dengan prompt: *"Baca PRD.md, lalu bangun proyek sesuai §13 (Struktur Proyek) dan kerjakan berdasarkan urutan milestone di §12. Setiap selesai satu milestone, jalankan checklist acceptance criteria terkait."*
3. Semua keputusan desain (warna, tipografi, komponen) sudah final di §6 — Claude Code tidak perlu berimprovisasi pada token desain.
4. Semua data memakai mock JSON (§8). **Seluruh akses data WAJIB lewat lapisan `lib/api.ts`** agar penggantian ke backend asli nanti hanya mengubah satu file.

**Definisi "selesai" untuk keseluruhan proyek (Definition of Done):** semua acceptance criteria §11 lulus + checklist QA §14 lulus + `npm run build` sukses tanpa error + preview bisa dijalankan dengan `npm run dev`.

---

## 1. Latar Belakang & Problem Statement

BroSisPKU.com adalah media + direktori hyperlocal Pekanbaru (sejak 2014, 700 ribu followers lintas platform) dengan konten yang lebih segar dan lebih *actionable* daripada seluruh kompetitor portal pariwisata pemerintah. Namun audit 11 Juni 2026 menemukan masalah struktural pada situs saat ini:

- **Konten tidak bisa diakses dengan benar**: kartu konten bukan link `<a>`, state filter tidak tersimpan di URL, infinite scroll tanpa fallback — merugikan SEO, keyboard user, dan kemampuan berbagi.
- **Kegagalan aksesibilitas sistemik**: focus indicator dihapus, kontras state aktif gagal AA, touch target 33px, input tanpa label.
- **Kebocoran kepercayaan**: footer kosong, link admin tersembunyi `/www95/`, tanpa halaman legal.
- **Gap fitur vs kompetitor**: tidak ada kalender event, peta, dan halaman kawasan evergreen.

Biaya jika tidak diselesaikan: kehilangan traffic organik (konten tak terindeks optimal), pengalaman buruk untuk ±10–15% pengguna dengan kebutuhan aksesibilitas, dan risiko kredibilitas saat diserahkan ke klien.

**Solusi:** membangun ulang frontend dari nol dengan Next.js + Tailwind — mempertahankan semua kekuatan situs lama (konten, brand, kedalaman info) sambil menyelesaikan seluruh temuan audit P0+P1 dan menambahkan fitur P2 (event, peta, kawasan) serta prototype admin.

---

## 2. Goals & Non-Goals

### Goals (terukur)

| # | Goal | Ukuran keberhasilan |
|---|---|---|
| G1 | Semua konten dapat diakses, dibagikan & diindeks | 100% kartu = link `<a>` asli; semua kombinasi filter punya URL; Lighthouse SEO ≥ 95 |
| G2 | Lolos aksesibilitas WCAG 2.1 AA pada semua temuan audit | Lighthouse Accessibility ≥ 95; 0 temuan kritis pada re-audit (fokus, kontras, label, keyboard, target size) |
| G3 | Halaman terasa cepat & stabil | LCP < 2,5 dtk; CLS < 0,1; skeleton state di semua loading |
| G4 | Menutup gap kompetitor | Halaman Event, Peta, dan ≥ 2 halaman Kawasan berfungsi penuh dengan data mock |
| G5 | Siap multibahasa penuh | 7 locale berfungsi dengan routing `/[lang]/`, RTL Arab tidak pecah, hreflang otomatis |
| G6 | Siap integrasi backend tanpa rombak | Seluruh data via `lib/api.ts`; mengganti mock → API = mengubah 1 file |

### Non-Goals (eksplisit di luar cakupan v1)

| # | Non-goal | Alasan |
|---|---|---|
| N1 | Backend, database, autentikasi asli | Permintaan eksplisit: frontend + preview dulu. Admin = prototype UI |
| N2 | Migrasi konten asli dari situs lama | Butuh akses CMS lama; v1 pakai mock realistis yang meniru konten asli |
| N3 | Booking/tiket/transaksi (model Banyuwangi/Surabaya) | Roadmap jangka panjang, butuh backend |
| N4 | Aplikasi mobile / PWA penuh | Fase berikutnya; v1 cukup responsive + meta PWA dasar |
| N5 | Komentar & user-generated content fungsional | Butuh backend & moderasi; v1 menampilkan counter + link ke Instagram |
| N6 | Terjemahan konten editorial sungguhan 7 bahasa | v1: UI string 7 bahasa penuh + konten sample per bahasa; terjemahan editorial penuh = pipeline konten terpisah |

---

## 3. Persona & User Stories

### Persona

1. **Warga Pekanbaru (utama, ±70% traffic)** — "Rina, 27, karyawan": cari tempat makan/nongkrong baru, layanan (laundry, klinik), dan info kota. Akses dominan mobile, sering datang dari Instagram/Google.
2. **Wisatawan domestik & asing (±20%)** — "Daniel, 35, dari Singapura": transit/berkunjung, butuh panduan cepat: makan apa, di mana, bagaimana ke sana. Bahasa Inggris/Mandarin/Melayu.
3. **Pemilik bisnis lokal / pengiklan (±5%)** — "Koh Andi, pemilik resto": ingin tahu cara beriklan, melihat bukti jangkauan.
4. **Tim konten BroSisPKU (internal)** — "Admin": input review tempat baru setiap hari dari konten Instagram, kelola kategori & event.

### User Stories (diurut prioritas)

**Pembaca lokal**
- US-01: Sebagai warga Pekanbaru, saya ingin memfilter tempat berdasarkan kategori + lokasi sekaligus (mis. "Coffee Shop di Panam") agar cepat menemukan yang relevan dengan posisi saya.
- US-02: Sebagai warga, saya ingin membagikan hasil filter atau artikel ke teman via link agar mereka melihat persis yang saya lihat.
- US-03: Sebagai warga, saya ingin menelepon tempat atau membuka alamatnya di Google Maps dengan satu ketukan dari halaman detail.
- US-04: Sebagai warga, saya ingin tahu event apa yang berlangsung minggu ini di Pekanbaru agar bisa merencanakan akhir pekan.
- US-05: Sebagai warga, saya ingin menyimpan tempat yang ingin saya coba (wishlist lokal) agar mudah ditemukan kembali.

**Wisatawan**
- US-06: Sebagai wisatawan, saya ingin membaca situs dalam bahasa saya (EN/MS/ZH/JA/AR/KO) agar paham tanpa menerjemahkan manual.
- US-07: Sebagai wisatawan, saya ingin melihat panduan kawasan ("kuliner di Pusat Kota") dan peta tempat-tempat yang direview agar bisa menjelajah tanpa pengetahuan lokal.
- US-08: Sebagai wisatawan yang datang dari Google, saya ingin langsung membaca isi artikel tanpa harus melewati hero besar agar tidak membuang waktu.

**Pengguna dengan kebutuhan aksesibilitas**
- US-09: Sebagai pengguna keyboard/screen reader, saya ingin menavigasi filter, kartu, dan artikel sepenuhnya tanpa mouse, dengan fokus yang selalu terlihat.

**Pengiklan**
- US-10: Sebagai pemilik bisnis, saya ingin memahami paket iklan dan langsung menghubungi via WhatsApp agar proses cepat.

**Tim konten (admin prototype)**
- US-11: Sebagai tim konten, saya ingin form input tempat/artikel yang terstruktur (harga, jam, kontak, lokasi sebagai field terpisah) agar tampilan publik konsisten dan data siap untuk schema.org.
- US-12: Sebagai tim konten, saya ingin preview kartu & halaman detail sebelum "publish" agar yakin hasilnya benar.

---

## 4. Arsitektur Informasi & Routing

### Sitemap (URL final — bahasa default `id` tanpa prefix, bahasa lain berprefix)

```
/                               Beranda (feed + filter)
/cari?q=...                     Hasil pencarian
/kategori/[slug]                Landing kategori (mis. /kategori/coffee-shop)
/lokasi/[slug]                  Landing lokasi (mis. /lokasi/panam)
/post/[id]/[slug]               Detail konten/review tempat
/event                          Kalender event Pekanbaru
/event/[id]/[slug]              Detail event
/peta                           Peta interaktif tempat
/kawasan/[slug]                 Panduan kawasan evergreen (mis. /kawasan/pusat-kota)
/panduan-pekanbaru              City guide untuk pendatang (konten lama, ditingkatkan)
/pasang-iklan                   Info iklan (ex advertise-with-us)
/tentang                        Tentang BroSisPKU
/privasi                        Kebijakan privasi
/404                            Halaman tidak ditemukan (dirancang)
/admin/*                        Prototype CMS (lihat §9) — noindex
/en/... /ms/... /zh/... /ja/... /ar/... /ko/...   Mirror semua route di atas
```

**Aturan routing:**
- Filter & sorting di beranda/kategori/lokasi disinkronkan ke query string: `/?kategori=coffee-shop,kopitiam&lokasi=panam&waktu=sarapan&sort=populer` (shallow routing, tanpa reload).
- Kombinasi 1 kategori atau 1 lokasi → canonical mengarah ke landing page-nya (`/kategori/coffee-shop`), supaya SEO terpusat.
- Redirect path lama: `/home → /`, `/pekanbaru-guide → /panduan-pekanbaru`, `/advertise-with-us → /pasang-iklan`, `/id/[id]/[slug] → /post/[id]/[slug]` (konfigurasi `next.config.js`).
- **Tidak ada** route `/www95/` atau link admin apa pun di HTML publik.

### Hierarki navigasi

```
Navbar (semua halaman):
  [Logo] | Kuliner ▾ | Tempat & Layanan ▾ | Info Kota ▾ | Event | Peta | Panduan ▾ | [🔍] [🌐 Bahasa] [Pasang Iklan →]

  Kuliner ▾        → 19 kategori kuliner + 5 waktu makan (mega-dropdown 2 kolom + link "Lihat semua")
  Tempat & Layanan ▾ → 29 kategori bisnis (mega-dropdown 3 kolom, dikelompokkan: Gaya Hidup / Layanan / Belanja)
  Info Kota ▾      → Seputar Kota, Berita, Cerita Warga, Kegiatan, Pelayanan Publik, Survei
  Panduan ▾        → Panduan Pekanbaru, semua halaman Kawasan
  Mobile: hamburger → drawer fullscreen dengan accordion per grup; search selalu terlihat di drawer.
```

**Breadcrumb** di semua halaman selain beranda: `Beranda › Kuliner › Restoran › [Judul]` + schema `BreadcrumbList`.

---

## 5. Flow End-to-End (wajib berfungsi di preview)

### Flow A — Menemukan tempat makan (happy path utama)
1. Buka `/` → hero ringkas + search menonjol + baris kategori populer + feed kartu terlihat **tanpa scroll panjang**.
2. Klik "Kuliner ▾" → pilih "Coffee Shop" → mendarat di `/kategori/coffee-shop` (judul, deskripsi singkat, jumlah hasil).
3. Tambah filter lokasi "Panam" via FilterBar → URL berubah `?lokasi=panam`, chip aktif tampil dengan tombol ×, hasil & jumlah ter-update tanpa reload, tombol back browser mengembalikan state.
4. Klik kartu (link asli; klik tengah membuka tab baru) → `/post/[id]/[slug]`.
5. Di detail: baca info terstruktur → ketuk telepon (`tel:`) / "Buka di Maps" / WhatsApp → selesai.
6. Alternatif: klik "Simpan" → tersimpan di wishlist (localStorage) → badge counter di navbar.

### Flow B — Datang dari Google/share link
1. Mendarat langsung di `/post/...` → **judul artikel terlihat tanpa scroll** (header compact, bukan hero penuh).
2. Breadcrumb menunjukkan posisi; terkait "Postingan Serupa" (kategori/lokasi sama) di bawah.
3. Share ulang via tombol share (Web Share API, fallback copy link).

### Flow C — Mencari event akhir pekan
1. Navbar → "Event" → `/event`: toggle "Minggu Ini / Bulan Ini / Semua" + filter kategori event.
2. Kartu event: tanggal jelas (badge tanggal), lokasi, harga/gratis → detail event → tombol "Tambah ke Google Calendar" (URL template) + lokasi ke Maps.

### Flow D — Wisatawan asing
1. Buka situs → pilih 中文 di language switcher → seluruh UI berganti, URL `/zh/...`, konten sample tampil dalam bahasa tsb (fallback ID bila terjemahan konten belum ada + banner kecil "Konten ini belum tersedia dalam bahasa Anda").
2. Buka `/zh/kawasan/pusat-kota` → panduan kawasan + peta inline + daftar tempat.
3. Locale `ar`: seluruh layout RTL benar (`dir="rtl"`).

### Flow E — Tim konten (admin prototype)
1. `/admin` → dashboard ringkas (jumlah konten per status — data mock).
2. "Tambah Konten" → form terstruktur (§9) → "Preview" menampilkan kartu + halaman detail persis seperti publik → "Publish" menyimpan ke state lokal (localStorage) dan konten muncul di feed preview sesi tersebut.
3. Kelola Event & Kategori dengan pola yang sama.

### Flow F — Calon pengiklan
1. Footer/navbar → "Pasang Iklan" → `/pasang-iklan`: keunggulan, statistik jangkauan, 3 paket (Paid Promote / Paid Review / Press Release) sebagai kartu pembanding → CTA WhatsApp prefilled.

---

## 6. Design System (FINAL — jangan improvisasi)

### 6.1 Design Tokens

```css
/* tailwind.config — extend */
brand:  { 50:'#FDECEA', 100:'#FAD5D0', 500:'#E74C3C', 600:'#C0392B', 700:'#A93226', 900:'#641E16' }
/* #C0392B = warna aksi utama (kontras dgn putih ≈5,4:1 — AA). 
   #E74C3C hanya untuk aksen non-teks (ikon dekoratif, garis). */
ink:    gray-900 (teks utama) / gray-600 (sekunder) / gray-400 (tersier — hanya utk teks ≥18px atau non-teks)
surface: white / gray-50 (latar halaman) / gray-900 (footer & navbar)
Kategori grup (badge): kuliner=brand-600, bisnis=blue-700, info=gray-700, event=violet-700
/* HANYA 4 warna badge. Teks badge selalu putih di atas shade-700 (AA-safe). */
```

**Aturan emas:** satu warna aksi (`brand-600`) untuk semua state aktif, tombol primer, link hover, chip terpilih. Tidak ada hijau untuk "aktif", tidak ada gradien ungu. CTA sekunder = outline `brand-600`.

### 6.2 Tipografi

```
Font: Work Sans (variable, next/font, subset latin — fallback system-ui)
H1 (judul halaman/artikel): 32px/700 mobile 26px — SATU h1 per halaman
H2 seksi: 24px/600 · H3 judul kartu: 16px/600 (2 baris max, line-clamp)
Body artikel: 17px/400, line-height 1.75, max-width 68ch
Meta/caption: 14px/400 gray-600
Tidak ada teks < 12px. Brand title di hero beranda = elemen styled, BUKAN h1 (h1 beranda = tagline).
```

### 6.3 Komponen Inti (semua wajib punya focus state `outline 3px brand-600 offset 2px` via `:focus-visible`)

| Komponen | Spesifikasi kunci |
|---|---|
| `PostCard` | **`<a>` membungkus seluruh kartu**. Thumbnail 4:5 `next/image` (width/height eksplisit, lazy, `sizes` responsif), badge grup warna sistem, H3 judul line-clamp-2, meta: 📍 lokasi · 🕐 waktu relatif. Hover: lift ringan + judul brand-600. Min-height area sentuh metadata 44px |
| `FilterBar` | Default tampil: search + 1 baris chip per grup + tombol "Semua Filter" (buka panel/drawer). Chip aktif: bg brand-50 + teks brand-700 + border brand-600 + ikon × (bukan putih-di-merah → kontras aman). Tinggi chip ≥ 44px. Selalu render "Menampilkan **N** hasil" + "Hapus semua filter" |
| `SearchBar` | `role="search"`, `aria-label`, autocomplete dropdown (judul + kategori match, keyboard navigable ↑↓ Enter Esc), debounce 200ms, empty state dengan saran kategori |
| `Navbar` | Sticky, bg gray-900. Dropdown = disclosure pattern (`aria-expanded`, Esc menutup, klik luar menutup). Mobile: drawer + focus trap |
| `Breadcrumb` | `<nav aria-label="Breadcrumb">` + JSON-LD |
| `InfoBlock` | Panel "Info Tempat" di detail: baris ikon+label+nilai utk Harga, Jam Buka, Telepon (`tel:` link), WhatsApp (wa.me), Alamat (link Google Maps `https://www.google.com/maps/search/?api=1&query=`), Pembayaran, Fasilitas. Render dari data terstruktur, bukan teks bebas |
| `EngagementStats` | Suka/Disimpan/Dibagikan + "💬 N komentar di Instagram →" (link jujur ke post IG) |
| `SkeletonCard` | Shimmer halus, dimensi = PostCard (anti-CLS); tampil saat loading & saat "Muat Lebih Banyak" |
| `LoadMore` | Pola hybrid: auto-load 2 batch pertama via IntersectionObserver → setelah itu tombol "Muat Lebih Banyak (N tersisa)". SSR render batch 1. Fallback `?page=N` untuk crawler (link rel next/prev di head) |
| `EventCard` | Badge tanggal (blok tgl besar + bulan), judul, lokasi, harga/Gratis, status "Hari ini/Besok" |
| `MapView` | Leaflet + OpenStreetMap (gratis, tanpa API key). Marker per tempat dgn warna grup, cluster, popup = mini PostCard. Dynamic import `ssr:false` + skeleton. Fokus keyboard: daftar tempat di samping peta sebagai alternatif setara |
| `LangSwitcher` | Dropdown nama bahasa (endonim: "Bahasa Indonesia, English, Bahasa Melayu, 中文, 日本語, العربية, 한국어"), bendera hanya dekorasi `aria-hidden`. Mengarah ke path locale yang sama |
| `Footer` | 4 kolom: Tentang+sosmed (IG/FB/TikTok/YT/Threads/X), Kategori populer, Info (Panduan, Event, Peta, Pasang Iklan), Legal (Privasi, Tentang, Kontak WA). Copyright. **Tanpa link tersembunyi** |
| `EmptyState` | Ilustrasi ringan + judul + saran aksi ("Coba hapus filter" / kategori populer) |
| `BackToTop` | Muncul setelah 2 viewport, posisi tidak menutupi konten (offset dari grid), auto-hide saat idle |
| `SaveButton` | Toggle wishlist → localStorage; halaman `/tersimpan` menampilkan koleksi |
| `ShareButton` | Web Share API → fallback popover copy-link + WA/FB/X |

### 6.4 Aturan Aksesibilitas Global (dari audit — WAJIB)

1. Skip link "Lewati ke konten utama" sebagai elemen fokusable pertama.
2. `:focus-visible` di SEMUA elemen interaktif — dilarang `outline:none` tanpa pengganti.
3. Kontras teks ≥ 4,5:1 (normal) / 3:1 (besar & komponen UI). Putih hanya di atas shade ≥ 600/700 yang lolos.
4. Target sentuh ≥ 44×44px (boleh visual ramping + padding hit-area).
5. Semua input ber-label (`<label>` atau `aria-label`); semua tombol ikon ber-`aria-label`; dropdown ber-`aria-expanded`.
6. Satu `h1` per halaman; hierarki heading berurutan.
7. `lang` per locale di `<html>`, `dir="rtl"` untuk `ar`.
8. Thumbnail: `alt` deskriptif dari field data (bukan judul duplikat); dilarang menyematkan info penting hanya di dalam gambar.
9. Animasi hormati `prefers-reduced-motion`.
10. Live region (`aria-live="polite"`) untuk update jumlah hasil filter.

---

## 7. Spesifikasi Per Halaman

### 7.1 Beranda `/`
- **Hero ringkas** (±55vh desktop / 45vh mobile, HANYA di beranda): foto kota malam (aset lokal teroptimasi, `priority`), logo, h1 tagline "Cerita, Info, Kuliner Pekanbaru", **SearchBar besar di dalam hero** dengan placeholder "Mau makan apa hari ini?".
- Di bawah hero: baris **kategori populer** (8 chip pintasan + "Semua Kategori").
- **FilterBar** (progressive disclosure §6.3) + jumlah hasil.
- **Feed kartu** grid responsif: 1 kolom (<640), 2 (≥640), 3 (≥1024), 4 (≥1280). SSR batch pertama (12 kartu).
- Seksi selingan setiap ±2 batch (ritme ala banyuwangitourism): "Event Minggu Ini" (3 EventCard + link), "Jelajahi Kawasan" (kartu kawasan).
- LoadMore hybrid. Footer lengkap.

### 7.2 Landing Kategori `/kategori/[slug]` & Lokasi `/lokasi/[slug]`
- Header compact + breadcrumb + h1 ("Coffee Shop di Pekanbaru" / "Tempat & Kuliner di Panam") + deskripsi 1–2 kalimat (dari data kategori — bernilai SEO).
- FilterBar dengan kategori/lokasi tsb terkunci sebagai chip aktif; filter lain bisa ditambah (sinkron query string).
- Feed + jumlah hasil + EmptyState bila kosong. Metadata & canonical khas halaman; `generateStaticParams` untuk semua kategori & lokasi.

### 7.3 Detail Konten `/post/[id]/[slug]`
- **Header compact** (bukan hero penuh) + breadcrumb.
- Layout 2 kolom ≥1024px: kiri sticky (media 4:5 + EngagementStats + tombol "Tonton di Instagram" outline brand + SaveButton + ShareButton); kanan artikel (h1 judul, tanggal, isi max-width 68ch, **InfoBlock terstruktur**, chip kategori terkait → link landing).
- Mobile: satu kolom — judul → media → InfoBlock → isi → engagement.
- "Postingan Serupa": 4 kartu prioritas kategori+lokasi sama.
- JSON-LD: `Article` + `LocalBusiness`/`Restaurant` (dari InfoBlock) + `BreadcrumbList`. OG image = thumbnail konten.

### 7.4 Event `/event` & `/event/[id]/[slug]`
- Toggle rentang (Minggu Ini / Bulan Ini / Semua — default Minggu Ini) + filter kategori event (Musik, Bazar, Olahraga, Komunitas, Keagamaan).
- Daftar EventCard urut tanggal; pemisah "Hari Ini", "Besok", tanggal. Event lewat → seksi "Sudah Berlalu" terlipat.
- Detail: tanggal-jam, lokasi (link Maps), harga/Gratis, deskripsi, penyelenggara, "Tambah ke Google Calendar", JSON-LD `Event`.

### 7.5 Peta `/peta`
- Split view desktop (daftar kiri 1/3, peta kanan); mobile: peta atas + bottom-sheet daftar.
- Filter kategori & lokasi (query string juga). Klik marker ⇄ highlight kartu (dua arah). Tombol "Lihat semua di area ini" saat pan.
- Center default Pekanbaru `0.5071, 101.4478`, zoom 12.

### 7.6 Kawasan `/kawasan/[slug]` (v1: minimal `pusat-kota` & `panam`)
- Template editorial: hero kecil foto kawasan, intro 2–3 paragraf, "Wajib Coba" (kurasi 5 tempat), peta inline tempat di kawasan itu, daftar lengkap per kategori, link kawasan lain.

### 7.7 Panduan Pekanbaru `/panduan-pekanbaru`
- Konten lama dipertahankan & dirapikan: seksi ber-anchor (Tentang Kota, Iklim, Transportasi, Pembayaran, Bandara, Tentang BroSisPKU) + daftar isi sticky + perbaiki paragraf duplikat yang ada di situs lama.

### 7.8 Pasang Iklan `/pasang-iklan`
- Hero nilai ("Dilihat 700.000+ warga Pekanbaru"), statistik (followers, sejak 2014, 6 platform), 3 kartu paket sejajar dengan daftar fitur, FAQ singkat, CTA WhatsApp prefilled per paket. Logo/nama partner (placeholder mock).

### 7.9 Pencarian `/cari?q=`
- Hasil dikelompokkan: Tempat & Kuliner / Info & Berita / Event. Highlight kata kunci. EmptyState dengan saran.

### 7.10 Tersimpan `/tersimpan`
- Grid kartu dari wishlist localStorage + EmptyState ("Belum ada — mulai jelajah").

### 7.11 404 & Error
- 404: ilustrasi ringan, search bar, link kategori populer. `error.tsx` global dengan tombol coba lagi.

---

## 8. Model Data Mock (`/data/*.json` — bahasa konten: `id`, field `i18n` opsional per bahasa)

```jsonc
// data/posts.json — ≥ 36 entri realistis meniru konten asli (kuliner, bisnis, berita, kost, dll.)
{
  "id": "11004",
  "slug": "mie-gumik-pekanbaru-mangkok-bisa-dimakan",
  "type": "place_review",            // place_review | news | story | activity
  "title": "Mie Gumik Pekanbaru Mangkok Bisa Dimakan",
  "excerpt": "Mangkok edible pada mie pangsit ayam, kini buka cabang di Marpoyan...",
  "body_md": "…markdown…",
  "thumbnail": "/images/posts/11004.jpg",   // aset placeholder lokal 4:5, BERSIH tanpa teks tertanam
  "thumbnail_alt": "Semangkuk mie pangsit ayam dengan mangkok edible di Mie Gumik",
  "categories": ["restoran","masakan-nusantara"],
  "mealtimes": ["sarapan","makan-siang","makan-malam"],
  "locations": ["marpoyan","simpang-tiga"],
  "published_at": "2026-06-05T16:00:00+07:00",
  "instagram_url": "https://instagram.com/p/xxxx",
  "stats": { "likes":139, "comments":5, "saves":0, "shares":92 },
  "place": {                          // null utk type news/story
    "name": "Mie Pangsit Ayam Gumik",
    "phone": "+628117606655", "whatsapp": "+628117606655",
    "instagram": "@mie_pangsit_ayam_gumik",
    "address": "Jalan Kaharuddin Nasution, Simpang Tiga (Seberang Fore Marpoyan)",
    "lat": 0.4438, "lng": 101.4501,
    "hours": "Setiap hari 07.00–21.00 WIB",
    "price_range": "Rp20.000–Rp40.000",
    "promo": "2 Mie Ayam + 2 Es Teh Rp40.000 (s.d. 7 Juni 2026)",
    "payment": ["cash","qris"],
    "facilities": ["indoor","kipas-angin","cocok-ramean"],
    "branches": ["Jalan Sumatera, Pekanbaru"]
  },
  "i18n": { "en": { "title": "...", "excerpt": "..." } }   // opsional; fallback id
}

// data/categories.json — 3 grup (kuliner 19+5 waktu makan, bisnis 29, info 6); 
//   { slug, group, name, name_i18n, description, icon }
// data/locations.json — 15 area; { slug, name, description, lat, lng }
// data/events.json — ≥ 12 event (sebagian minggu ini, bulan ini, sudah lewat);
//   { id, slug, title, category, date_start, date_end, time, venue, address, lat, lng,
//     price, is_free, organizer, description_md, thumbnail, instagram_url }
// data/areas.json — kawasan; { slug, name, intro_md, hero_image, must_try: [post_id...], related_area_slugs }
// data/site.json — kontak WA, sosmed (6 platform), statistik utk /pasang-iklan, paket iklan
```

**Lapisan akses data — `lib/api.ts` (kontrak):**

```ts
getPosts({categories?, mealtimes?, locations?, type?, q?, sort?, page?, perPage?}): {items, total, hasMore}
getPostById(id) · getCategories() · getLocations()
getEvents({range?, category?}) · getEventById(id)
getAreas() · getAreaBySlug(slug) · getSiteConfig()
searchAll(q): {posts, news, events}
```
Implementasi v1 membaca JSON statis (server-side). Komentar di file: "GANTI implementasi fungsi-fungsi ini dengan fetch API/DB pada fase backend — signature tidak boleh berubah."

---

## 9. Admin / CMS — Prototype UI (v1: TANPA backend)

> **Status jujur untuk klien:** Admin v1 adalah *prototype fungsional di sisi browser*: semua tulis/edit tersimpan ke `localStorage` (merge dengan mock saat render), untuk memvalidasi alur kerja tim konten sebelum backend dibangun. Tanpa autentikasi asli — hanya gerbang PIN statis demo. Route `/admin` diberi `noindex` dan tidak ditautkan dari halaman publik.

| Halaman | Isi |
|---|---|
| `/admin` | Dashboard: total konten, draft vs publish, event mendatang (dari data) |
| `/admin/konten` | Tabel konten: cari, filter status/kategori, aksi edit/hapus/duplikat |
| `/admin/konten/baru` | **Form terstruktur** (inti US-11): judul, tipe, excerpt, body (markdown editor sederhana), upload thumbnail (preview lokal), multi-select kategori/waktu/lokasi, **fieldset Info Tempat** (semua field `place` §8 — telepon dgn validasi format, lat/lng dgn mini-map picker), URL Instagram, jadwal publish. Validasi inline; tombol **Preview** (render PostCard + halaman detail dalam modal/route preview) → **Simpan Draft / Publish** |
| `/admin/event` | CRUD event dengan pola sama + date-time picker |
| `/admin/kategori` | Kelola daftar kategori (nama, grup, deskripsi, ikon) |

Acceptance khusus admin: konten yang di-"publish" dari admin langsung muncul di feed `/` pada sesi yang sama (bukti arsitektur data layer benar).

---

## 10. i18n — 7 Bahasa

- Library: `next-intl` (App Router), locale: `id` (default, tanpa prefix), `en`, `ms`, `zh`, `ja`, `ar`, `ko`.
- **Seluruh string UI** (nav, tombol, label, empty state, footer, form admin) tersedia di 7 file `messages/[locale].json` — terjemahan lengkap, bukan placeholder.
- Konten editorial: render `i18n[locale]` bila ada; fallback `id` + banner kecil "Konten ini belum tersedia dalam {bahasa} — menampilkan Bahasa Indonesia." (banner juga diterjemahkan). Sediakan ≥ 6 post & 3 event dengan terjemahan `en` sebagai bukti konsep.
- `ar`: `dir="rtl"` di `<html>`, layout diuji (navbar, kartu, breadcrumb, form). Gunakan logical properties (`ms-`, `me-`, `ps-`, `pe-`) di Tailwind — dilarang `ml-/mr-` hardcoded pada komponen layout utama.
- `hreflang` otomatis utk semua locale + `x-default` di setiap halaman; format tanggal & waktu relatif via `Intl` per locale.
- LangSwitcher mempertahankan path halaman saat ganti bahasa.

---

## 11. Requirements & Acceptance Criteria (ringkasan prioritas)

### P0 — Must Have (tanpa ini, tidak rilis)
| ID | Requirement | Acceptance (Given/When/Then inti) |
|---|---|---|
| R1 | Kartu = link asli | Given beranda termuat, When kartu di-klik-tengah, Then artikel terbuka di tab baru; When Tab ditekan, Then kartu menerima fokus terlihat & Enter membukanya |
| R2 | Filter ⇄ URL | Given filter "coffee-shop+panam" aktif, When URL disalin & dibuka di tab baru, Then hasil identik; When back ditekan, Then state filter sebelumnya kembali |
| R3 | Header compact non-home | Given buka `/post/...` viewport 360×640, Then h1 judul terlihat tanpa scroll |
| R4 | InfoBlock actionable | When "Telepon" diketuk di mobile, Then dialer terbuka; When alamat diketuk, Then Google Maps terbuka dgn query benar |
| R5 | A11y inti | Semua aturan §6.4 terpenuhi; axe-core/Lighthouse: 0 error kritis; navigasi keyboard penuh Flow A tanpa mouse |
| R6 | Footer lengkap & bersih | Footer memuat 4 kolom §6.3; 0 link tersembunyi; semua link berfungsi |
| R7 | SEO teknis | Tiap halaman: title & description unik, canonical, hreflang, OG; JSON-LD valid (Rich Results Test); sitemap.xml & robots.txt; `/admin` noindex |
| R8 | Loading & empty states | Setiap fetch/filter menampilkan skeleton; hasil 0 menampilkan EmptyState; tidak ada layar kosong tanpa penjelasan |
| R9 | Landing kategori & lokasi | Semua kategori (±54) & lokasi (15) ter-generate statis dengan konten |
| R10 | Redirect path lama | 4 redirect §4 mengembalikan 301 |

### P1 — Should Have
R11 Event end-to-end (§7.4) · R12 Peta (§7.5) · R13 Kawasan ≥2 (§7.6) · R14 Pencarian + autocomplete (§7.9) · R15 i18n 7 bahasa penuh (§10) · R16 Admin prototype (§9) · R17 Wishlist + Share (§6.3) · R18 Performa: LCP<2,5s, CLS<0,1, gambar `next/image` semua, JS first-load < 200KB per route

### P2 — Future (jangan dibangun, jangan dihalangi arsitektur)
Backend & auth asli (data layer sudah siap) · komentar native · booking/voucher partner · PWA offline · personalisasi feed · terjemahan editorial otomatis (LLM pipeline)

---

## 12. Milestones (urutan eksekusi di Claude Code)

| M | Cakupan | Bukti selesai |
|---|---|---|
| M1 | Scaffold: Next.js 14+ App Router, TS, Tailwind + tokens §6.1, next-intl, layout (Navbar/Footer/skip-link), mock data §8 + `lib/api.ts`, generator gambar placeholder | `npm run dev` jalan; navbar+footer di semua route; lint pass |
| M2 | Beranda: hero, FilterBar+URL sync, feed, PostCard, skeleton, LoadMore, EmptyState | Flow A langkah 1–3 + R1, R2, R8 |
| M3 | Landing kategori/lokasi + detail post (InfoBlock, related, JSON-LD) + redirect | Flow A & B penuh + R3, R4, R9, R10 |
| M4 | Event (list+detail) + Peta + Kawasan ×2 + Panduan + Pasang Iklan + Cari + 404 | Flow C & F + R11–R14 |
| M5 | i18n 7 bahasa + RTL + hreflang | Flow D + R15 |
| M6 | Wishlist, Share, BackToTop + Admin prototype | Flow E + R16, R17 |
| M7 | Hardening: a11y pass (axe), Lighthouse ≥95/95 (a11y/SEO), performa R18, checklist §14 | Semua AC hijau; `npm run build` sukses |

---

## 13. Struktur Proyek (target)

```
brosispku-v2/
├── PRD.md (dokumen ini)
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx            (html lang/dir, navbar, footer, skip-link)
│   │   ├── page.tsx              (beranda)
│   │   ├── kategori/[slug]/page.tsx
│   │   ├── lokasi/[slug]/page.tsx
│   │   ├── post/[id]/[slug]/page.tsx
│   │   ├── event/page.tsx · event/[id]/[slug]/page.tsx
│   │   ├── peta/page.tsx · kawasan/[slug]/page.tsx
│   │   ├── panduan-pekanbaru/ · pasang-iklan/ · cari/ · tersimpan/
│   │   ├── tentang/ · privasi/ · not-found.tsx · error.tsx
│   │   └── admin/ (layout terpisah + halaman §9)
│   ├── sitemap.ts · robots.ts
├── components/ (semua komponen §6.3, satu file per komponen)
├── lib/ (api.ts, i18n.ts, schema.ts/JSON-LD builders, utils.ts)
├── data/ (posts.json, categories.json, locations.json, events.json, areas.json, site.json)
├── messages/ (id.json en.json ms.json zh.json ja.json ar.json ko.json)
├── public/images/ (placeholder lokal — hasilkan SVG/gambar dummy konsisten 4:5)
├── middleware.ts (next-intl locale routing)
└── tailwind.config.ts · next.config.js (redirects §4)
```

---

## 14. Checklist QA Final (sebelum preview diserahkan)

- [ ] `npm run build` tanpa error/warning TS
- [ ] Keyboard-only: Flow A end-to-end; fokus selalu terlihat; skip link bekerja
- [ ] Klik tengah kartu → tab baru; copy URL filter → hasil sama
- [ ] Lighthouse (mobile): Accessibility ≥ 95, SEO ≥ 95, Performance ≥ 85
- [ ] axe DevTools: 0 critical/serious di beranda, kategori, detail, event, admin
- [ ] Viewport 360px: tidak ada overflow-x; semua target ≥ 44px; h1 detail terlihat tanpa scroll
- [ ] `ar` RTL: navbar, kartu, breadcrumb, form admin tidak pecah
- [ ] 7 locale: tidak ada string "missing translation"; hreflang valid
- [ ] JSON-LD lolos Rich Results Test (Article, LocalBusiness, Event, Breadcrumb)
- [ ] Redirect lama → 301; `/admin` noindex; tidak ada link tersembunyi di footer
- [ ] Publish dari admin muncul di feed sesi yang sama
- [ ] Empty state: pencarian tanpa hasil, filter tanpa hasil, wishlist kosong, event kosong
- [ ] `prefers-reduced-motion` menonaktifkan animasi

---

## 15. Open Questions

| # | Pertanyaan | Pemilik | Blocking? |
|---|---|---|---|
| Q1 | Aset asli (logo, foto hero, foto konten) — apakah tersedia untuk dipakai di v1, atau preview cukup placeholder? | Hamzah/klien | Tidak (mulai dgn placeholder) |
| Q2 | Backend fase 2: Supabase, Laravel API lama, atau headless CMS? (menentukan bentuk migrasi `lib/api.ts`) | Hamzah/klien | Tidak |
| Q3 | Apakah counter engagement (likes/share) akan ditarik dari API Instagram atau diinput manual oleh tim? | Klien | Tidak |
| Q4 | Domain/hosting preview: Vercel? (rekomendasi: ya, gratis utk preview) | Hamzah | Tidak |
| Q5 | Kebijakan privasi: perlu draft legal asli sebelum produksi (v1 boleh template) | Klien | Tidak utk preview |

---

## 16. Metrik Keberhasilan Pasca-Launch (untuk fase produksi nanti)

**Leading (2–4 minggu):** CTR dari SERP naik (impresi halaman kategori baru), bounce rate halaman detail turun ≥ 20% (efek header compact + info actionable), klik `tel:`/Maps/WA terukur (pasang event analytics), pengguna yang memakai filter ≥ 40% sesi.
**Lagging (1–3 bulan):** traffic organik non-brand +30% (landing kategori/lokasi), halaman/sesi naik, pengiklan inbound via halaman Pasang Iklan, retensi pengunjung kembali.

---

*PRD ini diturunkan langsung dari `ANALISIS-UX-UI-BROSISPKU.md`. Jika ada konflik antara keduanya, PRD ini yang berlaku untuk pembangunan v2.*


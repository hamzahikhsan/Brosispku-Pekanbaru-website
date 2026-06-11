# Analisis UX/UI Website BroSisPKU.com
## Audit Desain, Aksesibilitas (WCAG 2.1 AA) & Analisis Kompetitor

**Disusun untuk:** Hamzah — persiapan handoff ke klien
**Tanggal audit:** 11 Juni 2026
**Metode:** Live rendering & inspeksi DOM via browser (desktop 1440px), audit heuristik Nielsen, framework design critique, WCAG 2.1 AA quick audit, analisis kompetitif 5 website referensi
**Halaman yang diuji:** `/home`, `/pekanbaru-guide`, `/advertise-with-us`, halaman detail post (`/id/11004/mie-gumik-...`), interaksi filter/sorting/infinite scroll

> ⚠️ Catatan metodologi: audit ini dilakukan tanpa data analytics & tanpa pengujian pengguna nyata. Temuan kontras warna sebagian dihitung dari nilai komputasi DOM, sebagian estimasi dari screenshot (ditandai *estimasi*). Pengujian screen reader (NVDA/VoiceOver) dan perangkat mobile nyata tetap disarankan sebelum handoff.

---

## 1. Executive Summary

BroSisPKU punya **fondasi produk yang kuat dan diferensiasi yang jelas**: media hyperlocal dengan konten segar setiap hari, kategori sangat kaya (50+ kategori kuliner/bisnis + 15 area lokasi), informasi praktis yang lebih *actionable* daripada semua kompetitor pemerintah, dan brand equity 700 ribu followers. Visual UI-nya juga paling modern di kelasnya (Tailwind, kartu rounded, tipografi Work Sans yang bersih).

Namun ada **3 kelompok masalah serius** yang sebaiknya dibereskan sebelum handoff:

1. **Masalah fundamental arsitektur interaksi** — kartu konten bukan elemen `<a>` (tidak bisa buka tab baru, tidak ramah crawler & keyboard), state filter tidak tersimpan di URL (tidak bisa dibagikan/bookmark, tombol back rusak), dan infinite scroll tanpa fallback membuat footer nyaris tak terjangkau.
2. **Kegagalan aksesibilitas yang sistemik** — focus indicator dihilangkan (`outline: none`), kontras tombol aktif gagal AA (±3,3–3,5:1), touch target chip 33px (< 44px), input pencarian tanpa label, dan teks penting tertanam di dalam gambar thumbnail.
3. **Kebocoran kepercayaan & SEO** — footer hampir kosong (tanpa Tentang, Kontak, sosmed, kebijakan privasi), terdapat **link tersembunyi `/www95/` berwarna sama dengan background footer** (risiko keamanan + berpotensi dianggap cloaking oleh Google), canonical & hreflang absen padahal situs 7 bahasa.

Dibanding kompetitor, BroSisPKU unggul dalam *freshness* dan kedalaman info kuliner, tetapi tertinggal dalam: **kalender event, peta interaktif, halaman destinasi evergreen, dan ekosistem layanan** (booking/tiket/app seperti Banyuwangi & Surabaya).

**Skor ringkas (1–5):**

| Dimensi | Skor | Catatan |
|---|---|---|
| Proposisi nilai & konten | ★★★★★ 5 | Terbaik di kelasnya untuk info hyperlocal |
| Visual UI / estetika | ★★★★☆ 4 | Modern & bersih, tapi sistem warna belum konsisten |
| Arsitektur informasi | ★★★☆☆ 3 | Kategori kaya tapi dinding filter overload, tanpa landing page kategori |
| Interaksi & navigasi | ★★☆☆☆ 2 | Kartu non-link, filter tanpa URL, tanpa breadcrumb |
| Aksesibilitas | ★★☆☆☆ 2 | Beberapa kegagalan AA level kritis |
| SEO & teknis | ★★★☆☆ 3 | Meta dasar bagus; canonical/hreflang/crawlability bermasalah |
| Kepercayaan (trust signals) | ★★☆☆☆ 2 | Footer kosong, link tersembunyi, tanpa halaman legal |

---

## 2. First Impression (Tes 2 Detik)

**Yang berhasil:** Hero gelap foto kota malam + logo emblem + tagline "Cerita, Info, Kuliner Pekanbaru" langsung mengkomunikasikan *apa situs ini dan untuk siapa*. Identitas "BroSis" terasa hangat dan lokal — ini aset, pertahankan.

**Yang bermasalah:**
- Mata pengunjung pertama kali jatuh ke hero, lalu langsung dihadang **dinding ±65 chip filter** sebelum melihat satu pun konten. Konten (kartu) — yang merupakan bukti nilai situs — baru terlihat setelah scroll panjang. Untuk pengunjung baru, "barang dagangannya" tersembunyi di bawah katalog filternya sendiri.
- Hero full-height yang sama **diulang utuh di setiap halaman**, termasuk halaman detail artikel — judul artikel jatuh di bawah fold. Pengguna yang datang dari Google/share link harus scroll dulu untuk membaca apa yang mereka klik.
- Navigasi utama hanya 4 item (Home, Panduan, Info Iklan, Hubungi Kami) — dua di antaranya untuk pengiklan, bukan pembaca. Prioritas nav terasa melayani bisnis, bukan pengguna utama.

---

## 3. Kelebihan (Yang Sudah Bagus — Pertahankan)

1. **Konten hyperlocal yang hidup.** Update harian, kategori niche yang kompetitor tidak punya (Kopitiam, Jajanan Kaki Lima, Travel Haji Umroh, Kost, Laundry…), dan sudut pandang warga lokal. Ini *moat* utama.
2. **Informasi praktis kelas direktori.** Halaman detail memuat harga & promo, jam buka, telepon, alamat + patokan, **petunjuk via GoJek/Grab vs kendaraan pribadi**, info cabang, metode pembayaran (QRIS), bahkan kondisi tempat (indoor/kipas angin). Tidak ada satu pun kompetitor yang se-actionable ini.
3. **Visual modern & konsisten secara komponen.** Kartu rounded-3xl seragam, Work Sans 16px, grid 4 kolom rapi, sticky search saat scroll, tombol back-to-top.
4. **Filter + sorting + search dalam satu tempat** — model mental "direktori yang bisa disaring" sudah benar, tinggal eksekusinya diperbaiki (lihat §4).
5. **Sinyal engagement** (Suka, Komentar, Disimpan, Dibagikan) memberi social proof per konten.
6. **Multibahasa 7 bahasa** — ambisi yang tepat untuk positioning "gerbang wisatawan ke Pekanbaru" (Singapura/Malaysia dekat).
7. **Dasar teknis yang sehat:** semua 58 gambar di home punya `alt` (0 yang kosong — lebih baik dari banyak situs besar), `lang="id"` benar, landmark `header/nav/main/footer` ada, JSON-LD ada, og:image per artikel sudah spesifik, halaman detail ringan (±194KB transfer awal, load ±2 detik).
8. **Halaman "Panduan Pekanbaru"** — konsep city guide untuk pendatang (iklim, transportasi, QRIS, bandara) adalah ide bagus yang layak diperluas (lihat rekomendasi §8).

---

## 4. Temuan UX (Design Critique)

Severity: 🔴 Kritis (memblokir tugas pengguna / merusak kepercayaan) · 🟡 Sedang · 🟢 Minor

### 4.1 Navigasi & Arsitektur Informasi

| # | Temuan | Severity | Rekomendasi |
|---|---|---|---|
| U1 | **Kartu konten bukan link `<a>`** — kartu adalah `<article>` dengan JS click listener. Akibat: tidak bisa klik-tengah/buka tab baru, tidak bisa copy link via klik kanan, tidak fokusable via keyboard, crawler sulit menemukan URL artikel dari home. | 🔴 | Bungkus kartu dengan `<a href="/id/11004/...">` (pola *card link* dengan pseudo-element). Semua fungsi JS tetap bisa jalan. |
| U2 | **State filter & sorting tidak tercermin di URL.** Klik "Restoran" → URL tetap `/home`. Pengguna tidak bisa share "daftar coffee shop di Panam", bookmark hilang, tombol back tidak mengembalikan state, dan Google tidak bisa mengindeks halaman kategori. | 🔴 | Sinkronkan filter ke query string (`/home?kategori=restoran&lokasi=panam&sort=populer`) via History API — atau lebih baik: buat **landing page per kategori/lokasi** (`/kategori/coffee-shop`, `/lokasi/panam`) yang sekaligus jadi aset SEO. |
| U3 | **Dinding filter ±65 chip selalu terbuka penuh** di atas konten. Choice overload (hukum Hick), dan mendorong konten utama jauh ke bawah fold. Tidak ada indikasi jumlah hasil setelah memfilter. | 🟡 | Tampilkan 1 baris per grup + tombol "Lainnya ▾" (progressive disclosure), atau pindahkan ke sidebar/off-canvas "Filter". Selalu tampilkan "Menampilkan X hasil" + chip aktif yang bisa di-clear ("× Restoran"). |
| U4 | **Hero full-height diulang di semua halaman.** Di halaman detail, judul artikel di bawah fold; jarak ke konten terlalu mahal. | 🔴 | Gunakan hero besar hanya di home. Halaman lain pakai header compact (navbar + breadcrumb). Ini satu perubahan dengan dampak terbesar ke halaman detail. |
| U5 | **Tidak ada breadcrumb** — hanya tombol "Kembali" (yang bergantung pada history browser; dari Google, "Kembali" keluar dari situs). | 🟡 | Tambah breadcrumb `Beranda › Kuliner › Restoran › [Judul]` + markup `BreadcrumbList` schema. |
| U6 | **Infinite scroll tanpa jaring pengaman.** Menekan `End` menampilkan layar abu-abu kosong (tanpa skeleton); footer praktis tidak pernah terjangkau; tidak ada pagination fallback untuk crawler. | 🟡 | Pola hybrid: muat 2–3 batch otomatis lalu tombol **"Muat Lebih Banyak"**; tambahkan skeleton card saat loading; sediakan `?page=2` untuk bot. |
| U7 | **Navigasi utama tidak memuat akses ke konten.** Kategori utama (Kuliner, Info, Lokasi) tidak ada di navbar; "Info Iklan" & "Hubungi Kami" (untuk pengiklan) justru dominan. Pada versi no-JS, label nav home tampil sebagai teks "/home" (bug label). | 🟡 | Navbar: `Kuliner ▾ · Tempat & Layanan ▾ · Info Kota · Panduan Pekanbaru` + "Pasang Iklan" sebagai button sekunder. Perbaiki label "/home" → ikon rumah + `aria-label="Beranda"`. |

### 4.2 Halaman Detail Konten

| # | Temuan | Severity | Rekomendasi |
|---|---|---|---|
| U8 | **Telepon & alamat berupa teks polos** (☎️ 0811-xxx, 📍 Jalan ...). Di mobile, pengguna harus menyalin manual. Tidak ada link Google Maps, tidak ada embed peta. | 🔴 | `tel:` link untuk telepon, link `https://maps.google.com/?q=...` (atau embed) untuk alamat, tombol WhatsApp bila tersedia. Ini perbaikan termurah dengan dampak konversi terbesar untuk pembaca *dan* pengiklan. |
| U9 | **Info praktis ditulis sebagai teks bebas + emoji**, bukan komponen terstruktur. Format antar-artikel berpotensi tidak konsisten; data tidak bisa dipakai untuk schema.org. | 🟡 | Buat blok "Info Tempat" terstruktur (ikon + label + nilai): Harga, Jam, Kontak, Alamat, Pembayaran, Fasilitas. Simpan sebagai field di CMS → render konsisten + output `LocalBusiness`/`Restaurant` schema (menaikkan peluang rich result & rekomendasi AI — selaras dengan janji "dioptimasi untuk mesin AI" di halaman iklan). |
| U10 | Ada counter "5 KOMENTAR" tetapi **tidak ada UI komentar** yang terlihat di halaman. Membingungkan: di mana komentarnya? (kemungkinan komentar dari Instagram). | 🟡 | Beri label jujur: "5 komentar di Instagram →" sebagai link ke post IG, atau tampilkan komentarnya. |
| U11 | **CTA "Tonton Video" memakai gradien ungu→pink** yang tidak ada dalam palet brand (merah). Satu-satunya elemen ungu di seluruh situs. | 🟢 | Samakan dengan sistem warna (merah brand atau outline). Jika maksudnya "ini Instagram", gunakan ikon IG resmi + label "Tonton di Instagram". |
| U12 | Lebar kolom teks artikel ±1225px — **±150–200 karakter per baris** (ideal 50–75). Melelahkan dibaca di desktop. | 🟡 | Batasi konten artikel `max-width: 65–72ch`. |
| U13 | "Postingan Lainnya" sudah ada (bagus) tetapi acak; belum ada "tempat serupa di dekat sini" / "masih di kategori yang sama". | 🟢 | Prioritaskan rekomendasi berdasarkan kategori & lokasi yang sama. |

### 4.3 Pencarian & Penemuan Konten

| # | Temuan | Severity | Rekomendasi |
|---|---|---|---|
| U14 | Search bar diletakkan **di bawah** dinding filter (urutan: filter → sorting → search → konten); padahal search adalah jalur tercepat pengguna berniat tinggi. | 🟡 | Naikkan search ke hero ("Mau makan apa hari ini?") atau navbar. Sticky search saat scroll sudah bagus — pertahankan. |
| U15 | Tidak ada autocomplete/saran pencarian, tidak ada halaman hasil dengan state kosong yang dirancang ("tidak ditemukan → coba kategori ini"). | 🟢 | Tambahkan suggestion (kategori + judul populer) dan empty state yang menawarkan alternatif. |

---

## 5. Temuan UI Style (Visual Design)

### 5.1 Sistem Warna

**Masalah utama: tidak ada logika warna semantik.** Saat ini:

| Elemen | Warna | Masalah |
|---|---|---|
| Sorting aktif ("Terbaru") | Merah `#E74C3C`, teks putih | Kontras ±3,5:1 — gagal AA untuk teks 14px |
| Chip kategori aktif ("Restoran") | Hijau (≈ Tailwind green-600, *estimasi*), teks putih | Kontras ±3,3:1 (*estimasi*) — gagal AA; dan **mengapa hijau, bukan merah brand?** |
| Badge kategori di kartu | Merah (BERITA), oranye (KOST, JASA WEDDING, MALL), hijau (RESTORAN, BAKERY) | Logika pewarnaan tidak jelas; pengguna tidak bisa menebak arti warna |
| CTA video | Gradien ungu→pink | Di luar palet |
| Tombol search & back-to-top | Merah brand | ✅ konsisten |

**Rekomendasi — design tokens sederhana:**

```
--brand-600: #C0392B   (merah utama — semua state aktif & CTA primer; AA-safe dgn teks putih ≈ 5,4:1)
--brand-50:  #FDECEA   (latar chip aktif alternatif: teks merah di atas pink muda)
--ink-900 / --ink-600 / --ink-400  (teks)
--surface / --surface-alt           (latar)
Badge kategori: SATU gaya netral (abu/outline) + ikon grup, ATAU satu warna per GRUP
(Kuliner=merah, Bisnis=biru, Info=abu, Lokasi=outline) — konsisten, maksimal 4 warna.
```

Aturan praktis: **satu warna aksi** di seluruh situs. Pengguna belajar "merah = bisa diklik/aktif" dalam 5 detik — jangan rusak pelajaran itu dengan hijau dan ungu.

### 5.2 Thumbnail / Imagery

Thumbnail kartu adalah **cover video Instagram dengan teks promosi tertanam di gambar** ("Ada Diskon 20%", "DATANG BERDUA + RP100.000", dst.):

- Visual grid terasa ramai & tidak kurasi — setiap kartu berteriak dengan font, warna, dan gaya berbeda (ini perbedaan paling terlihat dibanding banyuwangitourism.com yang Anda sebut "lebih baik desainnya" — fotografi mereka bersih tanpa teks).
- Teks dalam gambar tidak terbaca screen reader & tidak terindeks (WCAG 1.4.5 *images of text*).
- Duplikasi: judul di gambar + judul teks di bawahnya.
- Rasio portrait 9:16 membuat baris kartu sangat tinggi → sedikit konten per viewport.

**Rekomendasi:** (a) untuk konten review tempat, gunakan frame foto bersih (tanpa teks) sebagai thumbnail — teks promo cukup di badge/judul HTML; (b) bila tetap memakai cover IG, buat template cover yang seragam (satu font, satu posisi teks, safe-area); (c) pertimbangkan rasio 4:5 atau 1:1 untuk grid yang lebih padat.

### 5.3 Tipografi & Layout

- Work Sans pilihan yang baik (modern, legible) — pertahankan.
- Hierarki heading perlu dirapikan: di home `h3` dipakai untuk 40 judul kartu sementara `h2` hanya 1; di halaman detail terdapat **dua `h1`** ("BroSis Pekanbaru" di hero + judul artikel). Gunakan satu `h1` per halaman (judul artikel), turunkan brand title di hero menjadi `p`/`div` styled.
- Footer praktis kosong: hanya copyright + dua link tersembunyi (lihat §6). Bandingkan dengan semua kompetitor yang memuat tentang, kontak, sosmed, partner. Footer adalah real estate kepercayaan — isi dengan: Tentang BroSisPKU, kontak & sosmed (6 platform kalian!), link kategori populer, Pasang Iklan, Kebijakan Privasi, sitemap.
- Tombol back-to-top mengambang menutupi konten kartu di kanan bawah — beri offset/auto-hide saat idle.

---

## 6. Audit Aksesibilitas — WCAG 2.1 AA

**Standar:** WCAG 2.1 AA · **Ringkasan: 11 temuan — 4 kritis, 5 major, 2 minor**

### Perceivable

| # | Temuan | Kriteria WCAG | Severity | Rekomendasi |
|---|---|---|---|---|
| A1 | Teks putih di atas merah `#E74C3C` (sorting aktif, badge) ±3,5:1 dan putih di atas hijau aktif ±3,3:1 (*estimasi*) — di bawah 4,5:1 untuk teks normal | 1.4.3 Contrast | 🔴 | Gelapkan ke `#C0392B` (≈5,7:1) / green-700+, atau pakai pola latar muda + teks gelap |
| A2 | Informasi promo/harga tertanam sebagai teks di dalam gambar thumbnail | 1.4.5 Images of Text, 1.1.1 | 🟡 | Pindahkan informasi ke teks HTML; alt menjelaskan isi gambar |
| A3 | Konten campur bahasa (teks Inggris di beberapa cover/caption) tanpa `lang` parts; konten 7 bahasa tanpa `hreflang` | 3.1.2 Language of Parts | 🟢 | Tandai bagian berbahasa lain; tambah hreflang (juga untuk SEO) |

### Operable

| # | Temuan | Kriteria WCAG | Severity | Rekomendasi |
|---|---|---|---|---|
| A4 | **Kartu konten tidak bisa diakses keyboard** — `<article>` ber-listener, bukan link/button; pengguna keyboard & screen reader tidak bisa membuka artikel dari home | 2.1.1 Keyboard | 🔴 | Jadikan `<a>` (menyelesaikan U1 sekaligus) |
| A5 | **Focus indicator dihilangkan** (`outline: none`, tanpa box-shadow pengganti) pada elemen interaktif | 2.4.7 Focus Visible | 🔴 | `:focus-visible { outline: 3px solid var(--brand-600); outline-offset: 2px }` |
| A6 | Touch target chip filter tinggi 33px; ikon bahasa & beberapa kontrol < 44×44px | 2.5.5 Target Size | 🟡 | `min-height: 44px` (cukup tambah padding-y; visual bisa tetap ramping dengan hit-area lebih besar) |
| A7 | Tidak ada skip link "Lewati ke konten" — dengan dinding filter ±65 tombol, pengguna keyboard harus Tab puluhan kali | 2.4.1 Bypass Blocks | 🟡 | Tambah skip link di awal `<body>` |

### Understandable & Robust

| # | Temuan | Kriteria WCAG | Severity | Rekomendasi |
|---|---|---|---|---|
| A8 | Input pencarian hanya placeholder, tanpa `<label>`/`aria-label` (placeholder hilang saat mengetik; tidak diumumkan konsisten oleh SR) | 3.3.2 / 4.1.2 | 🟡 | `aria-label="Cari tempat, kuliner, atau info di Pekanbaru"` |
| A9 | 2 tombol tanpa nama aksesibel (ikon saja, termasuk toggle bahasa & hamburger) | 4.1.2 Name, Role, Value | 🟡 | `aria-label` untuk setiap tombol ikon; `aria-expanded` untuk dropdown |
| A10 | Dua `h1` di halaman detail; lompatan hierarki heading di home | 1.3.1 Info & Relationships | 🟢 | Satu `h1`/halaman; kartu pakai `h2`/`h3` berurutan |
| A11 | Dropdown bahasa memakai bendera sebagai sinyal utama (bendera ≠ bahasa) — namun nama bahasa sudah tertulis, jadi cukup | — (best practice) | 🟢 | Pertahankan nama bahasa; pastikan navigable via keyboard |

**Hal yang sudah benar:** semua gambar ber-`alt` ✅ · `lang="id"` ✅ · landmark lengkap (`header/nav/main/footer`) ✅ · font dasar 16px ✅ · viewport meta benar ✅.

### ⚠️ Temuan Non-UX yang Penting: Link Tersembunyi `/www95/`

Di footer terdapat dua link bertuliskan "www" menuju `/www95/` dan `/www95/aR13Bc77/` dengan **warna teks sama persis dengan warna background footer** (keduanya `gray-800`) — tidak terlihat mata, tapi terlihat oleh crawler dan siapa pun yang membaca source. Kemungkinan ini pintu admin/CMS.

**Risiko:** (1) keamanan — lokasi panel admin terekspos publik; (2) SEO — hidden link adalah pola yang diasosiasikan Google dengan cloaking/spam; (3) profesionalisme — auditor klien bisa menemukannya seperti saya menemukannya. **Hapus dari HTML publik sebelum handoff.** Akses admin cukup via URL yang diketik langsung (dan idealnya dilindungi IP allowlist/2FA).

---

## 7. SEO & Teknis (Ringkas)

| Area | Status | Catatan & Rekomendasi |
|---|---|---|
| Meta title/description | ✅ Baik | Unik & deskriptif per halaman |
| OG/Twitter card | ✅/🟡 | Artikel: gambar spesifik ✅. Home: og:image = logo PNG kecil — buat banner 1200×630 |
| Canonical | ❌ | Tidak ada di home — tambahkan di semua halaman |
| Hreflang | ❌ | Situs 7 bahasa tanpa hreflang → risiko duplikat & salah target bahasa di SERP |
| Crawlability konten | ❌ | Kartu non-link + infinite scroll tanpa URL halaman → ketergantungan penuh pada sitemap. Perbaiki U1, U2, U6 |
| Structured data | 🟡 | JSON-LD ada (1 blok). Tambahkan `Article` + `LocalBusiness/Restaurant` + `BreadcrumbList` per halaman detail — selaras dengan janji "AI-recommendable" ke pengiklan |
| Performa | 🟡 | Transfer awal halaman detail ±194KB & load ±2s (baik). Namun saat scroll cepat di home, render sempat freeze pada pengujian (indikasi decoding banyak gambar besar sekaligus). Lazy loading baru sebagian (5/23 gambar di detail). Rekomendasi: `loading="lazy"` konsisten, `width/height` eksplisit (cegah CLS), `srcset` + format WebP/AVIF untuk thumbnail IG, `fetchpriority="high"` hanya untuk hero |
| Label nav no-JS | 🟢 | Teks "/home" muncul sebagai label menu pada render tanpa JS |

---

## 8. Analisis Kompetitor

### 8.1 Profil Singkat

**① indonesia.travel (Kemenpar — nasional)**
- ✅ Hero video sinematik; IA tugas-berorientasi (Destinasi / Pengalaman / **Rencanakan Perjalanan** / Informasi); **AI travel assistant "MaiA"** (Gemini) dengan voice; kalender event nasional ber-tanggal & lokasi; e-brochure; locale per negara (20+); cookie consent & halaman legal lengkap.
- ❌ Artikel destinasi sangat panjang tanpa ringkasan terstruktur; navigasi locale rumit; ketergantungan konten editorial berat.
- **Pelajaran untuk BroSisPKU:** struktur nav berbasis *intent* pengguna, kalender event, dan konsep trip planner.

**② visitingjogja.jogjaprov.go.id (Dinas Pariwisata DIY)**
- ✅ Taksonomi destinasi paling jelas (9 sub-kategori wisata + desa wisata + wellness); kanal Akomodasi & Kuliner terpisah; TIC (Tourism Information Center) dengan WA hotline; e-dokumen publikasi; 4 bahasa.
- ❌ Desain dated (WordPress + page builder); title tag masih "Landing 2024" (bug); link sosial Twitter menunjuk ke URL YouTube (QA lemah); campuran EN/ID; gambar placeholder abu-abu saat lazy-load.
- **Pelajaran:** kategori destinasi evergreen yang stabil dan kontak bantuan wisatawan yang menonjol.

**③ banyuwangitourism.com (Disbudpar Banyuwangi) — "desain lebih baik, kurang kompleks"**
- ✅ Setuju dengan penilaian Anda. Kekuatannya: hero dengan CTA tunggal yang jelas (download app), **ekosistem produk** (app + booking tiket + festival + marketplace UMKM "PPKM"), branding event kuat (Majestic Banyuwangi Festival), fitur 360° view, testimoni pengguna, logo partner (trust), bahkan kuesioner feedback pengguna — mereka mengukur UX-nya.
- ❌ Kedalaman konten tipis (sedikit kategori); copywriting campur EN/ID; beberapa banner dead-link (`#`).
- **Pelajaran:** fokus CTA, seksi homepage yang bervariasi ritmenya (berita → festival → top destinasi → UMKM → testimoni), dan monetisasi via ekosistem, bukan hanya iklan.

**④ disbudpar.bandung.go.id (Disbudpar Kota Bandung) — "isinya oke"**
- ✅ Kelengkapan konten & layanan publik: mega-menu (Wisata, Informasi, Media, Blog, Pelayanan Publik, PPID), co-branding Wonderful Indonesia/Stunning Bandung, storytelling kota yang baik.
- ❌ **Popup banner saat masuk** (anti-pattern yang menghalangi konten); desain dated; overflow horizontal (scrollbar X muncul); arsitektur melayani birokrasi (PPID, struktur organisasi) bercampur dengan kebutuhan wisatawan.
- **Pelajaran:** kelengkapan kanal informasi — tapi juga pelajaran tentang apa yang TIDAK ditiru (popup, campuran audiens tanpa pemisahan).

**⑤ disbudporapar.surabaya.go.id (Disbudporapar Surabaya) — "hampir gini isinya"**
- ✅ Integrasi layanan digital kota yang serius: Tiket Wisata (booking online), Surabaya Tourism (panduan digital), peta wisata interaktif (ADINDA), Koridor coworking — satu dinas, banyak produk.
- ❌ Homepage berfokus institusi (foto walikota, visi-misi 5 poin, struktur dinas) — wisatawan harus menggali; teks "Pengelolaan Obyek Wisata **Test**" lolos ke produksi; copyright stale "2022"; link sosmed generik (facebook.com).
- **Pelajaran:** layanan transaksional (tiket/booking) sebagai diferensiasi — dan lagi-lagi pentingnya QA.

### 8.2 Matriks Perbandingan Fitur

| Fitur | **BroSisPKU** | indonesia.travel | visitingjogja | banyuwangi | bandung | surabaya |
|---|---|---|---|---|---|---|
| Desain modern | ✅✅ | ✅✅ | ❌ | ✅ | ❌ | ✅ |
| Konten update harian | ✅✅ | ✅ | 🟡 jarang | ✅ | 🟡 | 🟡 |
| Kedalaman info kuliner | ✅✅ unggul | 🟡 | ✅ | 🟡 | 🟡 | ❌ |
| Info praktis (harga/jam/arah) | ✅✅ unggul | ❌ | 🟡 | 🟡 | ❌ | ❌ |
| Direktori bisnis lokal | ✅✅ unik | ❌ | 🟡 | 🟡 UMKM | ❌ | ❌ |
| Kalender event | ❌ | ✅✅ | ✅ | ✅✅ | ✅ | ✅ |
| Peta interaktif | ❌ | 🟡 | ❌ | 🟡 360° | ❌ | ✅ ADINDA |
| Halaman destinasi evergreen | 🟡 1 halaman | ✅✅ | ✅✅ | ✅ | ✅ | 🟡 |
| Booking/tiket/app | ❌ | 🟡 | ❌ | ✅✅ | ❌ | ✅✅ |
| Multibahasa | ✅ 7 | ✅✅ 20+ locale | ✅ 4 | ❌ | ❌ | ❌ |
| AI assistant | ❌ | ✅✅ MaiA | ❌ | ❌ | ❌ | ❌ |
| Trust signals (footer, legal, kontak) | ❌ | ✅✅ | ✅ | ✅ | ✅ | ✅ |
| Engagement sosial di konten | ✅ unik | ❌ | ❌ | 🟡 testimoni | ❌ | ❌ |

**Posisi strategis:** BroSisPKU adalah satu-satunya **media + direktori hyperlocal** di antara portal pemerintah. Jangan bersaing menjadi "portal dinas" — menangkan kategori "panduan hidup & wisata Pekanbaru". Gap yang paling layak ditutup (berdasarkan tabel): **kalender event, halaman kawasan/destinasi evergreen, peta, dan trust signals.** Gap "booking/app" adalah peluang jangka panjang, bukan prasyarat handoff.

---

## 9. Sintesis: Insight → Opportunity

| Insight (temuan) | Opportunity (yang bisa dilakukan) | Impact | Effort |
|---|---|---|---|
| Konten kaya tapi tidak shareable/indexable (kartu non-link, filter tanpa URL) | Kartu `<a>` + URL filter + landing kategori | **Tinggi** (SEO = akuisisi gratis) | Sedang |
| Info kontak/alamat tidak actionable di mobile | `tel:`, link Maps, tombol WA | **Tinggi** (nilai langsung ke pembaca & pengiklan) | **Rendah** |
| Aksesibilitas gagal di 4 titik kritis | Perbaikan fokus, kontras, label, keyboard | Tinggi (compliance + 10–15% pengguna) | Rendah–Sedang |
| Footer kosong + link tersembunyi | Footer lengkap + hapus `/www95/` | Tinggi (trust, keamanan) | **Rendah** |
| Hero diulang di semua halaman | Header compact di non-home | Tinggi (bounce rate halaman detail) | Rendah |
| Tidak ada kalender event (semua kompetitor punya) | Rubrik "Event Pekanbaru Minggu Ini" (mulai manual dari konten Kegiatan yang sudah ada) | Sedang–Tinggi | Sedang |
| Data tempat tidak terstruktur | Field CMS + schema LocalBusiness → rich results & AI answers | Sedang–Tinggi | Sedang |
| Thumbnail ramai teks baked-in | Template cover seragam / foto bersih | Sedang (persepsi kualitas) | Sedang (proses konten) |
| Kategori chip = satu-satunya pintu eksplorasi | Halaman kawasan ("Makan apa di Panam?") evergreen | Sedang | Sedang |

---

## 10. Rekomendasi Prioritas

### 🔴 P0 — Wajib sebelum handoff ke klien (±1–2 minggu kerja)
1. **Hapus link tersembunyi `/www95/`** dari footer (keamanan + SEO + profesionalisme).
2. **Jadikan kartu konten link `<a>` asli** (menyelesaikan U1 + A4 sekaligus).
3. **Kembalikan focus indicator** (`:focus-visible`) di semua elemen interaktif.
4. **Perbaiki kontras state aktif** (merah → `#C0392B`, hijau → green-700, atau pola latar-muda).
5. **`tel:` + link Google Maps** di semua halaman detail.
6. **Header compact di halaman non-home** — judul artikel harus terlihat tanpa scroll.
7. **Footer lengkap**: Tentang, kontak WA, 6 ikon sosmed, link kategori, Pasang Iklan, Privacy.
8. **Label aksesibel**: aria-label search, tombol ikon, skip link.
9. **Canonical + hreflang** di semua halaman.

### 🟡 P1 — Sprint berikutnya (±1 bulan)
10. State filter di URL + landing page per kategori & lokasi (aset SEO terbesar).
11. Touch target ≥44px untuk semua chip/kontrol.
12. Infinite scroll hybrid (auto 2–3 batch → tombol "Muat Lebih Banyak") + skeleton + jumlah hasil.
13. Breadcrumb + schema BreadcrumbList; satu `h1` per halaman.
14. Blok "Info Tempat" terstruktur di CMS + schema `LocalBusiness`/`Restaurant`/`Article`.
15. Sistem badge kategori (1 warna per grup, maksimal 4) + tertibkan CTA ke satu warna aksi.
16. Batasi lebar baca artikel 65–72ch; rapikan "5 komentar" → link IG yang jujur.
17. Optimasi gambar: lazy konsisten, dimensi eksplisit, WebP/AVIF, template cover seragam.

### 🟢 P2 — Roadmap pertumbuhan (1–3 bulan+)
18. **Kalender Event Pekanbaru** (gap terbesar vs semua kompetitor; konten "Kegiatan" sudah ada — tinggal diberi struktur tanggal).
19. **Halaman kawasan evergreen**: "Panduan Panam", "Kuliner Pusat Kota" — menggabungkan direktori + cerita; perluas konsep halaman Panduan Pekanbaru yang sudah bagus.
20. **Peta interaktif** tempat-tempat yang direview (cluster per kawasan).
21. Fitur simpan/koleksi pribadi ("Tempat yang mau dicoba") — counter "DISIMPAN" sudah ada, lengkapi loop-nya.
22. Verifikasi kualitas terjemahan 6 bahasa lain (konten, bukan hanya UI) — atau kurangi ke bahasa yang benar-benar terkurasi.
23. Jangka panjang: ikuti jejak Banyuwangi/Surabaya — layanan transaksional ringan (reservasi via WA, voucher promo partner) sebagai model bisnis kedua di samping iklan.

---

## 11. Checklist QA Sebelum Handoff

- [ ] `/www95/` & `/www95/aR13Bc77/` dihapus dari HTML publik; admin dilindungi
- [ ] Tab keyboard: bisa mencapai & membuka kartu, filter, bahasa; fokus selalu terlihat
- [ ] Klik tengah kartu membuka tab baru
- [ ] Refresh setelah memfilter: state bertahan (URL)
- [ ] Lighthouse: Accessibility ≥ 90, SEO ≥ 90; cek CLS thumbnail
- [ ] Tes di perangkat mobile nyata: tap telepon memanggil, tap alamat membuka Maps
- [ ] Cek 7 versi bahasa: layout RTL Arab tidak pecah, terjemahan tidak placeholder
- [ ] Validasi schema di Rich Results Test
- [ ] Screen reader pass singkat (NVDA): hero → filter → kartu → detail
- [ ] Halaman 404 & empty state pencarian dirancang
- [ ] Title/label bug: "/home" di nav, og:image home

---

## 12. Penutup

Secara jujur: produk kontennya sudah **lebih baik daripada semua kompetitor referensi** — masalahnya bukan "apa yang ditampilkan" melainkan "bagaimana pengguna (dan mesin pencari) mengaksesnya". Sebagian besar perbaikan P0 berbiaya rendah (link, label, warna, footer) tetapi efeknya langsung terasa pada aksesibilitas, SEO, dan kesan profesional saat klien atau auditor pihak ketiga memeriksa situs ini. Selesaikan P0 sebelum handoff, jadwalkan P1 sebagai fase pemeliharaan pertama, dan posisikan P2 sebagai roadmap pertumbuhan yang bisa Anda jual ke klien sebagai kelanjutan kerja sama.

---

*Dokumen ini dihasilkan dari audit langsung (live render + inspeksi DOM) pada 11 Juni 2026. Sumber: brosispku.com, indonesia.travel, visitingjogja.jogjaprov.go.id, banyuwangitourism.com, disbudpar.bandung.go.id, disbudporapar.surabaya.go.id.*

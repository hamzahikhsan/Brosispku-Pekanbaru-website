// One-off generator for realistic mock content (posts, events, areas, site config).
// Run with: node scripts/generate-data.mjs
import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");

const places = [
  { name: "Mie Pangsit Ayam Gumik", title: "Mie Gumik Pekanbaru, Mangkok Bisa Dimakan", excerpt: "Mangkok edible pada mie pangsit ayam, kini buka cabang di Marpoyan dengan rasa yang konsisten.", categories: ["mie-bakso", "masakan-nusantara"], mealtimes: ["sarapan", "makan-siang"], locations: ["marpoyan", "simpang-tiga"], price: "Rp20.000–Rp40.000", hours: "Setiap hari 07.00–21.00 WIB", facilities: ["indoor", "kipas-angin", "cocok-ramean"], promo: "2 Mie Ayam + 2 Es Teh Rp40.000 (s.d. 7 Juni 2026)" },
  { name: "Kopi Kulo Sudirman", title: "Kopi Kulo Sudirman, Ngopi Murah Tanpa Drama", excerpt: "Es kopi susu gula aren legendaris dengan harga ramah kantong, cocok buat nemenin kerja seharian.", categories: ["coffee-shop", "minuman"], mealtimes: ["sarapan", "ngemil"], locations: ["sudirman", "tuanku-tambusai"], price: "Rp10.000–Rp25.000", hours: "Setiap hari 08.00–22.00 WIB", facilities: ["indoor", "wifi", "ac", "stop-kontak"], promo: null },
  { name: "Sate Kere Pak Min", title: "Sate Kere Pak Min, Legenda Malam Sudirman", excerpt: "Sate kambing muda dengan bumbu kacang medok yang sudah berjualan sejak 1995, ramai tiap malam.", categories: ["street-food", "ayam-bebek"], mealtimes: ["makan-malam", "begadang"], locations: ["sudirman", "nangka"], price: "Rp25.000–Rp60.000", hours: "Setiap hari 18.00–01.00 WIB", facilities: ["outdoor", "lesehan"], promo: null },
  { name: "Roti Ganepo", title: "Roti Ganepo, Sarapan Klasik Khas Pekanbaru", excerpt: "Roti panggang gaya lama dengan selai srikaya buatan sendiri, jadi favorit sarapan turun-temurun.", categories: ["bakery-dessert", "kopitiam"], mealtimes: ["sarapan"], locations: ["senapelan", "sukajadi"], price: "Rp8.000–Rp20.000", hours: "Senin–Sabtu 06.00–14.00 WIB", facilities: ["indoor", "takeaway"], promo: null },
  { name: "RM Sederhana Riau", title: "RM Sederhana Jalan Riau, Rendang Empuk Tiada Tanding", excerpt: "Rumah makan Padang dengan rendang yang dimasak berjam-jam hingga empuk dan meresap sempurna.", categories: ["masakan-padang"], mealtimes: ["makan-siang", "makan-malam"], locations: ["riau", "sudirman"], price: "Rp25.000–Rp50.000", hours: "Setiap hari 09.00–21.00 WIB", facilities: ["indoor", "ac", "mushola"], promo: null },
  { name: "Seafood 99 Rumbai", title: "Seafood 99 Rumbai, Kepiting Saus Padang Jumbo", excerpt: "Sajian seafood segar langsung dari nelayan lokal, andalan kepiting saus Padang porsi jumbo.", categories: ["seafood"], mealtimes: ["makan-siang", "makan-malam"], locations: ["rumbai"], price: "Rp50.000–Rp150.000", hours: "Setiap hari 11.00–22.00 WIB", facilities: ["outdoor", "river-view", "parkir-luas"], promo: "Diskon 10% untuk grup 6 orang" },
  { name: "Bakso Granat Panam", title: "Bakso Granat Panam, Pedasnya Bikin Nagih", excerpt: "Bakso urat super dengan kuah pedas level granat, jadi tongkrongan favorit mahasiswa.", categories: ["mie-bakso", "street-food"], mealtimes: ["makan-siang", "ngemil"], locations: ["panam", "garuda-sakti"], price: "Rp12.000–Rp25.000", hours: "Setiap hari 10.00–20.00 WIB", facilities: ["indoor", "lesehan"], promo: null },
  { name: "Ayam Penyet Jezzy", title: "Ayam Penyet Jezzy, Sambal Bawak Pulang Bisa Tambah", excerpt: "Ayam penyet dengan sambal khas yang bisa request level pedas dan tambah gratis.", categories: ["ayam-bebek"], mealtimes: ["makan-siang", "makan-malam"], locations: ["panam", "tampan"], price: "Rp15.000–Rp30.000", hours: "Setiap hari 10.00–22.00 WIB", facilities: ["indoor", "ac", "wifi"], promo: null },
  { name: "Boba Time Arengka", title: "Boba Time Arengka, Promo Beli 1 Gratis 1 Tiap Senin", excerpt: "Minuman boba kekinian dengan varian rasa lengkap dan promo menarik tiap awal pekan.", categories: ["minuman"], mealtimes: ["ngemil"], locations: ["arengka", "tampan"], price: "Rp15.000–Rp28.000", hours: "Setiap hari 10.00–22.00 WIB", facilities: ["indoor", "takeaway", "delivery"], promo: "Buy 1 Get 1 setiap Senin" },
  { name: "Soto Medan Marpoyan", title: "Soto Medan Marpoyan, Kuah Santan Gurih Maksimal", excerpt: "Soto medan dengan kuah santan kental dan kerupuk emping yang renyah, mantap untuk makan siang.", categories: ["masakan-nusantara"], mealtimes: ["makan-siang"], locations: ["marpoyan"], price: "Rp20.000–Rp35.000", hours: "Setiap hari 08.00–17.00 WIB", facilities: ["indoor", "kipas-angin"], promo: null },
  { name: "Cafe Senja Riverside", title: "Cafe Senja Riverside Rumbai, Ngopi Sambil Lihat Sungai Siak", excerpt: "Cafe estetik di pinggir Sungai Siak, spot favorit untuk menikmati senja sambil ngopi.", categories: ["cafe-resto", "coffee-shop"], mealtimes: ["makan-malam", "ngemil"], locations: ["rumbai"], price: "Rp20.000–Rp45.000", hours: "Setiap hari 15.00–23.00 WIB", facilities: ["outdoor", "river-view", "instagramable"], promo: null },
  { name: "Martabak Bang Jali", title: "Martabak Bang Jali, Topping Melimpah Sejak 2005", excerpt: "Martabak manis dengan topping melimpah, jadi langganan keluarga di Pekanbaru sejak belasan tahun.", categories: ["bakery-dessert", "street-food"], mealtimes: ["begadang", "ngemil"], locations: ["nangka", "senapelan"], price: "Rp25.000–Rp55.000", hours: "Setiap hari 17.00–24.00 WIB", facilities: ["takeaway", "outdoor"], promo: null },
  { name: "Nasi Goreng Kampung Beduk", title: "Nasi Goreng Kampung Beduk, Buka Tengah Malam", excerpt: "Nasi goreng kampung dengan telur ceplok dan kerupuk, pilihan tepat untuk yang begadang.", categories: ["masakan-nusantara", "street-food"], mealtimes: ["begadang"], locations: ["sukajadi", "tuanku-tambusai"], price: "Rp15.000–Rp30.000", hours: "Setiap hari 21.00–03.00 WIB", facilities: ["outdoor", "lesehan"], promo: null },
  { name: "Kedai Kopi Apek", title: "Kedai Kopi Apek Senapelan, Kopitiam Otentik 50 Tahun", excerpt: "Kopitiam legendaris dengan racikan kopi tarik dan roti bakar gaya lama yang masih dipertahankan.", categories: ["kopitiam"], mealtimes: ["sarapan", "makan-siang"], locations: ["senapelan"], price: "Rp10.000–Rp22.000", hours: "Setiap hari 06.00–18.00 WIB", facilities: ["indoor", "kipas-angin"], promo: null },
  { name: "Pondok Lesehan Garuda", title: "Pondok Lesehan Garuda Sakti, Nongkrong Hemat Mahasiswa", excerpt: "Tempat nongkrong lesehan dengan menu nasi campur murah meriah dekat kampus.", categories: ["masakan-nusantara"], mealtimes: ["makan-siang", "makan-malam"], locations: ["garuda-sakti", "panam"], price: "Rp10.000–Rp20.000", hours: "Setiap hari 09.00–22.00 WIB", facilities: ["lesehan", "outdoor", "wifi"], promo: null },
  { name: "Es Durian Ahok", title: "Es Durian Ahok Jalan Riau, Wajib Coba Kalau ke Pekanbaru", excerpt: "Es durian legendaris dengan daging durian melimpah, sudah jadi ikon kuliner Pekanbaru.", categories: ["minuman", "bakery-dessert"], mealtimes: ["ngemil"], locations: ["riau"], price: "Rp15.000–Rp35.000", hours: "Setiap hari 10.00–22.00 WIB", facilities: ["outdoor", "takeaway"], promo: null },
  { name: "Nasi Lemak Kak Ngah", title: "Nasi Lemak Kak Ngah, Sarapan Khas Melayu Riau", excerpt: "Nasi lemak dengan sambal teri kacang khas Melayu, pilihan sarapan favorit warga sekitar.", categories: ["kopitiam", "masakan-nusantara"], mealtimes: ["sarapan"], locations: ["senapelan", "rumbai"], price: "Rp8.000–Rp18.000", hours: "Setiap hari 06.00–11.00 WIB", facilities: ["takeaway", "outdoor"], promo: null },
  { name: "Steak Hotplate Panam", title: "Steak Hotplate Panam, Steak Sizzling Harga Mahasiswa", excerpt: "Steak hotplate dengan saus lada hitam yang menggugah selera, harga ramah kantong mahasiswa.", categories: ["cafe-resto", "masakan-nusantara"], mealtimes: ["makan-siang", "makan-malam"], locations: ["panam", "tampan"], price: "Rp20.000–Rp45.000", hours: "Setiap hari 11.00–22.00 WIB", facilities: ["indoor", "ac", "wifi"], promo: "Promo paket hemat Rp25.000" },
  { name: "Pempek Candy", title: "Pempek Candy Marpoyan, Cuko Pedas Manis Pas", excerpt: "Pempek kapal selam dan lenjer dengan cuko pedas manis yang pas, favorit keluarga.", categories: ["street-food", "masakan-nusantara"], mealtimes: ["ngemil", "makan-siang"], locations: ["marpoyan", "kulim"], price: "Rp15.000–Rp40.000", hours: "Setiap hari 09.00–20.00 WIB", facilities: ["takeaway", "indoor"], promo: null },
];

const businesses = [
  { name: "Laundry Kilat Bersih", title: "Laundry Kilat Bersih Panam, Selesai 3 Jam", excerpt: "Layanan laundry kiloan dengan opsi express 3 jam, cocok untuk anak kos yang buru-buru.", categories: ["laundry"], locations: ["panam", "garuda-sakti"], price: "Rp6.000/kg", hours: "Setiap hari 07.00–21.00 WIB", facilities: ["antar-jemput", "express"], promo: "Gratis antar untuk min. 5kg" },
  { name: "Klinik Sehat Keluarga", title: "Klinik Sehat Keluarga Sukajadi Buka 24 Jam", excerpt: "Klinik umum dan apotek yang buka 24 jam dengan dokter jaga setiap hari.", categories: ["klinik-kesehatan"], locations: ["sukajadi"], price: "Mulai Rp50.000", hours: "24 Jam", facilities: ["bpjs", "apotek", "parkir"], promo: null },
  { name: "Barbershop Rapi Jali", title: "Barbershop Rapi Jali Marpoyan, Potong Rapi Harga Pelajar", excerpt: "Barbershop dengan harga khusus pelajar dan mahasiswa, hasil potongan rapi dan kekinian.", categories: ["salon-kecantikan"], locations: ["marpoyan", "tampan"], price: "Rp20.000–Rp45.000", hours: "Setiap hari 10.00–21.00 WIB", facilities: ["ac", "wifi"], promo: "Diskon pelajar 20%" },
  { name: "FitZone 24 Gym", title: "FitZone 24 Gym Sudirman, Latihan Kapan Saja", excerpt: "Gym 24 jam dengan peralatan lengkap dan kelas group training setiap pekan.", categories: ["fitness-gym"], locations: ["sudirman"], price: "Rp250.000/bulan", hours: "24 Jam", facilities: ["ac", "loker", "shower"], promo: "Member baru gratis 1 minggu" },
  { name: "Hotel Riau Heritage", title: "Hotel Riau Heritage, Penginapan Nyaman Dekat Bandara", excerpt: "Hotel bintang 3 dengan akses mudah ke Bandara SSK II dan pusat kota.", categories: ["hotel-penginapan"], locations: ["riau"], price: "Rp350.000–Rp750.000/malam", hours: "Check-in 14.00, Check-out 12.00", facilities: ["wifi", "ac", "kolam-renang", "parkir"], promo: null },
  { name: "Bengkel Jaya Motor", title: "Bengkel Jaya Motor Tenayan, Servis Cepat Bergaransi", excerpt: "Bengkel motor dan mobil dengan mekanik berpengalaman dan suku cadang bergaransi.", categories: ["otomotif"], locations: ["tenayan-raya", "kulim"], price: "Mulai Rp50.000", hours: "Senin–Sabtu 08.00–18.00 WIB", facilities: ["sparepart", "garansi"], promo: null },
  { name: "Toko Fashion Trendy", title: "Toko Fashion Trendy Arengka, Update Koleksi Tiap Minggu", excerpt: "Toko pakaian dengan koleksi terbaru ala Korea dan lokal yang update tiap minggu.", categories: ["fashion"], locations: ["arengka"], price: "Rp50.000–Rp300.000", hours: "Setiap hari 10.00–21.00 WIB", facilities: ["fitting-room", "ac"], promo: "Sale akhir bulan up to 50%" },
  { name: "Gadget Center Mall SKA", title: "Gadget Center, Service HP Same Day di Mall SKA", excerpt: "Pusat servis dan aksesoris HP dengan layanan same day service.", categories: ["elektronik"], locations: ["sudirman", "arengka"], price: "Mulai Rp30.000", hours: "Setiap hari 10.00–21.00 WIB", facilities: ["garansi", "sparepart-original"], promo: null },
  { name: "Percetakan Cepat Jaya", title: "Percetakan Cepat Jaya Sukajadi, Cetak Banner Kilat", excerpt: "Jasa percetakan banner, undangan, dan dokumen dengan layanan kilat 1 jam.", categories: ["percetakan"], locations: ["sukajadi"], price: "Mulai Rp5.000", hours: "Senin–Sabtu 08.00–20.00 WIB", facilities: ["desain-gratis", "kilat"], promo: null },
  { name: "Bimbel Cerdas Pekanbaru", title: "Bimbel Cerdas Pekanbaru, Persiapan UTBK & Sekolah", excerpt: "Bimbingan belajar dengan tutor berpengalaman untuk persiapan UTBK dan ujian sekolah.", categories: ["jasa-pendidikan"], locations: ["panam", "tampan"], price: "Mulai Rp300.000/bulan", hours: "Senin–Sabtu 14.00–20.00 WIB", facilities: ["kelas-kecil", "modul"], promo: null },
];

const newsItems = [
  { title: "Pemko Pekanbaru Mulai Perbaikan Drainase di Jalan Riau", excerpt: "Perbaikan drainase ditargetkan rampung sebelum musim hujan untuk mengurangi genangan air.", categories: ["seputar-kota", "pelayanan-publik"], locations: ["riau"] },
  { title: "Rute Baru Bus Trans Metro Pekanbaru Resmi Beroperasi", excerpt: "Rute baru menghubungkan Panam dengan pusat kota, diharapkan kurangi kemacetan jam sibuk.", categories: ["berita", "seputar-kota"], locations: ["panam", "sudirman"] },
  { title: "Festival Kuliner Jalan Riau Digelar Akhir Pekan Ini", excerpt: "Lebih dari 50 tenant kuliner lokal akan meramaikan festival yang digelar selama tiga hari.", categories: ["kegiatan", "berita"], locations: ["riau"] },
  { title: "Dishub Pekanbaru Imbau Warga Waspada Saat Musim Hujan", excerpt: "Sejumlah ruas jalan rawan tergenang, warga diimbau cari rute alternatif.", categories: ["pelayanan-publik", "seputar-kota"], locations: ["sudirman"] },
  { title: "Survei: 78% Warga Pekanbaru Puas dengan Layanan Transportasi Online", excerpt: "Hasil survei BroSisPKU menunjukkan kepuasan tinggi terhadap layanan transportasi online di kota.", categories: ["survei"], locations: [] },
  { title: "Cerita Bang Joni: Dari Pedagang Kaki Lima Jadi Punya 3 Cabang", excerpt: "Kisah inspiratif pedagang sate yang kini sukses mengembangkan usaha hingga tiga cabang.", categories: ["cerita-warga"], locations: ["nangka"] },
  { title: "Taman Kota Tampan Direvitalisasi, Tambah Area Bermain Anak", excerpt: "Revitalisasi taman kota menambah fasilitas area bermain anak dan jogging track baru.", categories: ["seputar-kota", "kegiatan"], locations: ["tampan"] },
];

function pad(n, len = 4) {
  return String(n).padStart(len, "0");
}

const posts = [];
let idCounter = 11001;

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const phones = ["+628117606655", "+628126612234", "+628127710098", "+628117701122", "+628126655001"];
const ig = ["@brosispku", "@kuliner_pku", "@infopekanbaru"];

let dayOffset = 0;
for (const p of places) {
  const id = String(idCounter++);
  dayOffset += 1;
  posts.push({
    id,
    slug: `${slugify(p.title)}-${id}`,
    type: "place_review",
    title: p.title,
    excerpt: p.excerpt,
    body_md: `## ${p.name}\n\n${p.excerpt}\n\nTim BroSisPKU berkesempatan mencicipi langsung menu andalan di **${p.name}**. Tempatnya mudah dijangkau dan cocok untuk berbagai suasana, baik makan sendiri maupun bersama rombongan.\n\n### Yang Wajib Dicoba\n\n- Menu andalan khas tempat ini\n- Menu pendamping favorit pengunjung\n- Minuman pelengkap yang pas\n\n### Suasana\n\nTempat ini punya suasana yang nyaman dengan pelayanan ramah. Lokasinya strategis dan mudah ditemukan menggunakan Google Maps.\n\n> "Rasanya konsisten dari dulu, harganya juga ramah di kantong." — salah satu pengunjung.\n\nJangan lupa follow Instagram mereka untuk info promo terbaru!`,
    thumbnail: `/images/posts/${id}.svg`,
    thumbnail_alt: `Foto menu dan suasana di ${p.name}`,
    categories: p.categories,
    mealtimes: p.mealtimes,
    locations: p.locations,
    published_at: new Date(2026, 5, Math.max(1, 10 - dayOffset), 16, 0, 0).toISOString(),
    instagram_url: "https://instagram.com/p/example",
    stats: { likes: 80 + (idCounter * 7) % 200, comments: 2 + (idCounter % 15), saves: (idCounter % 10), shares: 10 + (idCounter % 90) },
    place: {
      name: p.name,
      phone: phones[idCounter % phones.length],
      whatsapp: phones[idCounter % phones.length],
      instagram: `@${slugify(p.name).replace(/-/g, "_")}`,
      address: `Jalan ${p.locations[0] ? p.locations[0].replace(/-/g, " ") : "Pekanbaru"}, Pekanbaru, Riau`,
      lat: 0.45 + ((idCounter % 20) * 0.005),
      lng: 101.40 + ((idCounter % 25) * 0.006),
      hours: p.hours,
      price_range: p.price,
      promo: p.promo,
      payment: ["cash", "qris"],
      facilities: p.facilities,
      branches: []
    },
    i18n: {}
  });
}

for (const b of businesses) {
  const id = String(idCounter++);
  dayOffset += 1;
  posts.push({
    id,
    slug: `${slugify(b.title)}-${id}`,
    type: "place_review",
    title: b.title,
    excerpt: b.excerpt,
    body_md: `## ${b.name}\n\n${b.excerpt}\n\n### Layanan\n\n${b.name} menyediakan layanan yang ramah dan terpercaya untuk warga Pekanbaru. Lokasi strategis dan mudah dijangkau dari berbagai arah.\n\n### Tips\n\nDatang lebih awal untuk menghindari antrean, terutama di akhir pekan.`,
    thumbnail: `/images/posts/${id}.svg`,
    thumbnail_alt: `Foto tampak depan ${b.name}`,
    categories: b.categories,
    mealtimes: [],
    locations: b.locations,
    published_at: new Date(2026, 5, Math.max(1, 10 - dayOffset), 12, 0, 0).toISOString(),
    instagram_url: "https://instagram.com/p/example",
    stats: { likes: 40 + (idCounter * 5) % 150, comments: 1 + (idCounter % 10), saves: (idCounter % 8), shares: 5 + (idCounter % 50) },
    place: {
      name: b.name,
      phone: phones[idCounter % phones.length],
      whatsapp: phones[idCounter % phones.length],
      instagram: `@${slugify(b.name).replace(/-/g, "_")}`,
      address: `Jalan ${b.locations[0] ? b.locations[0].replace(/-/g, " ") : "Pekanbaru"}, Pekanbaru, Riau`,
      lat: 0.46 + ((idCounter % 18) * 0.0045),
      lng: 101.39 + ((idCounter % 22) * 0.0055),
      hours: b.hours,
      price_range: b.price,
      promo: b.promo,
      payment: ["cash", "qris", "transfer"],
      facilities: b.facilities,
      branches: []
    },
    i18n: {}
  });
}

const i18nSample = {
  en: {
    "Roti Ganepo, Sarapan Klasik Khas Pekanbaru": { title: "Roti Ganepo, Pekanbaru's Classic Breakfast", excerpt: "Old-school toasted bread with homemade pandan-egg jam, a long-standing breakfast favorite." },
    "Kopi Kulo Sudirman, Ngopi Murah Tanpa Drama": { title: "Kopi Kulo Sudirman, Affordable Coffee Without Fuss", excerpt: "A legendary palm-sugar iced coffee at a wallet-friendly price, perfect for a workday companion." },
    "Cafe Senja Riverside Rumbai, Ngopi Sambil Lihat Sungai Siak": { title: "Cafe Senja Riverside Rumbai, Coffee with a Siak River View", excerpt: "An aesthetic riverside cafe along the Siak River, a favorite spot to enjoy the sunset." },
    "Seafood 99 Rumbai, Kepiting Saus Padang Jumbo": { title: "Seafood 99 Rumbai, Jumbo Padang Sauce Crab", excerpt: "Fresh seafood straight from local fishermen, famous for its jumbo Padang-sauce crab." },
    "RM Sederhana Jalan Riau, Rendang Empuk Tiada Tanding": { title: "RM Sederhana Jalan Riau, Unbeatable Tender Rendang", excerpt: "A Padang restaurant with rendang slow-cooked for hours until perfectly tender." },
    "Hotel Riau Heritage, Penginapan Nyaman Dekat Bandara": { title: "Hotel Riau Heritage, Comfortable Stay Near the Airport", excerpt: "A 3-star hotel with easy access to SSK II Airport and the city center." },
  }
};

for (const post of posts) {
  const t = i18nSample.en[post.title];
  if (t) {
    post.i18n.en = t;
  }
}

for (const n of newsItems) {
  const id = String(idCounter++);
  dayOffset += 1;
  posts.push({
    id,
    slug: `${slugify(n.title)}-${id}`,
    type: n.categories.includes("cerita-warga") ? "story" : "news",
    title: n.title,
    excerpt: n.excerpt,
    body_md: `${n.excerpt}\n\nTim redaksi BroSisPKU memantau perkembangan informasi ini langsung dari lapangan. Update lebih lanjut akan disampaikan melalui kanal resmi BroSisPKU.\n\n### Detail\n\nWarga diharapkan dapat memanfaatkan informasi ini sebaik mungkin. Jika ada pertanyaan atau informasi tambahan, silakan hubungi kami melalui Instagram.`,
    thumbnail: `/images/posts/${id}.svg`,
    thumbnail_alt: `Ilustrasi berita: ${n.title}`,
    categories: n.categories,
    mealtimes: [],
    locations: n.locations,
    published_at: new Date(2026, 5, Math.max(1, 11 - dayOffset), 9, 0, 0).toISOString(),
    instagram_url: "https://instagram.com/p/example",
    stats: { likes: 30 + (idCounter * 3) % 120, comments: (idCounter % 12), saves: (idCounter % 5), shares: 8 + (idCounter % 40) },
    place: null,
    i18n: {}
  });
}

writeFileSync(path.join(dataDir, "posts.json"), JSON.stringify(posts, null, 2));
console.log(`Generated ${posts.length} posts`);

// EVENTS
const eventCategories = ["Musik", "Bazar", "Olahraga", "Komunitas", "Keagamaan"];
const eventTemplates = [
  { title: "Konser Musik Akustik Senja Riau", category: "Musik", venue: "Anjungan Seni Idrus Tintin", locations: ["sudirman"], price: "Rp50.000", is_free: false, desc: "Nikmati malam musik akustik dengan musisi lokal Pekanbaru di tepian Sungai Siak." },
  { title: "Bazar UMKM Akhir Pekan Mall SKA", category: "Bazar", venue: "Area Parkir Mall SKA", locations: ["sudirman"], price: "Gratis", is_free: true, desc: "Bazar UMKM dengan puluhan tenant kuliner dan kerajinan lokal Pekanbaru." },
  { title: "Fun Run 5K Bukit Gajah", category: "Olahraga", venue: "Bukit Gajah Park", locations: ["panam"], price: "Rp75.000", is_free: false, desc: "Lari santai 5K untuk semua kalangan dengan rute mengelilingi taman kota." },
  { title: "Pengajian Akbar Masjid Agung An-Nur", category: "Keagamaan", venue: "Masjid Agung An-Nur", locations: ["sudirman"], price: "Gratis", is_free: true, desc: "Pengajian akbar bersama penceramah nasional, terbuka untuk umum." },
  { title: "Komunitas Sepeda Pekanbaru Gowes Bareng", category: "Komunitas", venue: "Taman Kota Tampan", locations: ["tampan"], price: "Gratis", is_free: true, desc: "Gowes santai bareng komunitas sepeda Pekanbaru, cocok untuk pemula." },
  { title: "Pasar Malam Ramadan Sukajadi", category: "Bazar", venue: "Jalan Sudirman Sukajadi", locations: ["sukajadi"], price: "Gratis", is_free: true, desc: "Pasar malam dengan ratusan pedagang takjil dan kuliner khas Ramadan." },
  { title: "Turnamen Futsal Antar Komunitas", category: "Olahraga", venue: "GOR Tribuana", locations: ["marpoyan"], price: "Rp25.000", is_free: false, desc: "Turnamen futsal terbuka untuk komunitas dan kantor se-Pekanbaru." },
  { title: "Festival Musik Indie Pekanbaru", category: "Musik", venue: "Purna MTQ", locations: ["rumbai"], price: "Rp35.000", is_free: false, desc: "Panggung musik indie menampilkan band-band lokal terbaik Riau." },
  { title: "Workshop UMKM Naik Kelas", category: "Komunitas", venue: "Gedung Daerah Riau", locations: ["sudirman"], price: "Gratis", is_free: true, desc: "Workshop gratis untuk pelaku UMKM tentang digitalisasi dan pemasaran online." },
  { title: "Tabligh Akbar Tahun Baru Islam", category: "Keagamaan", venue: "Masjid Raya Pekanbaru", locations: ["senapelan"], price: "Gratis", is_free: true, desc: "Tabligh akbar dalam rangka menyambut tahun baru Islam." },
  { title: "Bazar Buku Murah Pekanbaru", category: "Bazar", venue: "Perpustakaan Soeman HS", locations: ["sudirman"], price: "Gratis", is_free: true, desc: "Bazar buku dengan diskon hingga 70% dari berbagai penerbit." },
  { title: "Senam Pagi Sehat Bersama (Sudah Berlalu)", category: "Olahraga", venue: "Stadion Kaharudin Nasution", locations: ["rumbai"], price: "Gratis", is_free: true, desc: "Senam pagi gratis untuk warga, dilengkapi doorprize menarik.", past: true },
];

const events = [];
const baseDate = new Date(2026, 5, 11); // 11 Juni 2026 (Today)

eventTemplates.forEach((e, i) => {
  let offsetDays;
  if (e.past) offsetDays = -3;
  else if (i < 3) offsetDays = i; // this week
  else if (i < 8) offsetDays = 5 + i; // this month
  else offsetDays = 20 + i;

  const start = new Date(baseDate);
  start.setDate(start.getDate() + offsetDays);
  const end = new Date(start);
  if (e.category === "Bazar") end.setDate(end.getDate() + 2);

  const id = String(20001 + i);
  events.push({
    id,
    slug: slugify(e.title),
    title: e.title,
    category: e.category,
    date_start: start.toISOString(),
    date_end: end.toISOString(),
    time: "19.00 - selesai WIB",
    venue: e.venue,
    address: `${e.venue}, Pekanbaru, Riau`,
    lat: 0.48 + i * 0.004,
    lng: 101.42 + i * 0.005,
    price: e.price,
    is_free: e.is_free,
    organizer: "BroSisPKU & Komunitas Lokal",
    description_md: `${e.desc}\n\n**Lokasi:** ${e.venue}\n\n**Catatan:** Bawa botol minum sendiri dan jaga kebersihan area acara.`,
    thumbnail: `/images/events/${id}.svg`,
    instagram_url: "https://instagram.com/p/example",
    locations: e.locations,
    i18n: i === 0 || i === 1 || i === 2 ? { en: { title: e.title + " (EN)", description_md: e.desc } } : {}
  });
});

writeFileSync(path.join(dataDir, "events.json"), JSON.stringify(events, null, 2));
console.log(`Generated ${events.length} events`);

// AREAS (Kawasan)
const areas = [
  {
    slug: "pusat-kota",
    name: "Pusat Kota",
    name_i18n: { en: "City Center" },
    intro_md: "Pusat Kota Pekanbaru adalah jantung aktivitas warga, mulai dari kuliner legendaris, perkantoran, hingga ikon kota seperti Jalan Riau dan Masjid Agung An-Nur.\n\nKawasan ini cocok dijelajahi dengan jalan kaki maupun kendaraan, dengan akses mudah ke berbagai tempat makan dan area bersejarah.\n\nDari kopitiam tua hingga kafe modern, Pusat Kota menyajikan perpaduan sejarah dan gaya hidup masa kini Pekanbaru.",
    hero_image: "/images/areas/pusat-kota.svg",
    must_try: ["11005", "11015", "11002"],
    related_area_slugs: ["panam"]
  },
  {
    slug: "panam",
    name: "Panam",
    name_i18n: { en: "Panam" },
    intro_md: "Panam adalah kawasan kampus yang dipadati mahasiswa, dengan ribuan pilihan kuliner murah meriah hingga kafe kekinian untuk nongkrong dan mengerjakan tugas.\n\nKawasan ini berkembang sangat cepat seiring bertambahnya kos-kosan dan tempat usaha baru setiap bulannya.\n\nCocok untuk yang mencari makanan enak dengan harga ramah kantong khas mahasiswa.",
    hero_image: "/images/areas/panam.svg",
    must_try: ["11007", "11008", "11015"],
    related_area_slugs: ["pusat-kota"]
  }
];

writeFileSync(path.join(dataDir, "areas.json"), JSON.stringify(areas, null, 2));
console.log(`Generated ${areas.length} areas`);

// SITE CONFIG
const site = {
  name: "BroSisPKU",
  tagline: "Cerita, Info, Kuliner Pekanbaru",
  founded_year: 2014,
  whatsapp: "+628117606600",
  social: {
    instagram: "https://instagram.com/brosispku",
    facebook: "https://facebook.com/brosispku",
    tiktok: "https://tiktok.com/@brosispku",
    youtube: "https://youtube.com/@brosispku",
    threads: "https://threads.net/@brosispku",
    x: "https://x.com/brosispku"
  },
  stats: {
    followers_total: "700.000+",
    platforms: 6,
    since: 2014,
    monthly_reach: "2.500.000+"
  },
  ad_packages: [
    {
      slug: "paid-promote",
      name: "Paid Promote",
      price: "Mulai Rp150.000",
      description: "Promosikan bisnis Anda lewat 1 post Instagram Feed + Story BroSisPKU.",
      features: ["1x Post Instagram Feed", "1x Story Highlight 24 jam", "Caption ditulis tim kreatif", "Laporan jangkauan setelah posting"]
    },
    {
      slug: "paid-review",
      name: "Paid Review",
      price: "Mulai Rp350.000",
      description: "Review mendalam produk/tempat usaha Anda oleh tim BroSisPKU, lengkap dengan foto & video.",
      features: ["Kunjungan & liputan langsung", "1x Reels + 1x Post Feed", "Artikel review di website", "Dokumentasi foto profesional"]
    },
    {
      slug: "press-release",
      name: "Press Release",
      price: "Mulai Rp500.000",
      description: "Publikasikan rilis berita resmi bisnis/acara Anda di kanal BroSisPKU.",
      features: ["Artikel berita di website", "Distribusi ke 6 platform sosial", "SEO-friendly publication", "Arsip permanen di situs"]
    }
  ]
};

writeFileSync(path.join(dataDir, "site.json"), JSON.stringify(site, null, 2));
console.log("Generated site.json");

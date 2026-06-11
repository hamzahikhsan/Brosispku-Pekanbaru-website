// Generates simple, consistent placeholder SVGs (4:5) for posts/events/areas.
import { writeFileSync, readFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dataDir = path.join(root, "data");
const publicDir = path.join(root, "public", "images");

const colors = [
  ["#533AFD", "#FF6118"],
  ["#3720D4", "#7060F5"],
  ["#1D4ED8", "#533AFD"],
  ["#C2410C", "#FF6118"],
  ["#273951", "#533AFD"],
];

function svg(label, sub, w, h, palette) {
  const [c1, c2] = palette;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${c2}" stop-opacity="0.85"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="#061B31" opacity="0.15"/>
  <text x="50%" y="48%" font-family="sans-serif" font-size="${Math.round(w / 14)}" font-weight="600" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${escapeXml(label)}</text>
  <text x="50%" y="58%" font-family="sans-serif" font-size="${Math.round(w / 24)}" fill="#E8E9FF" text-anchor="middle" dominant-baseline="middle">${escapeXml(sub)}</text>
</svg>`;
}

function escapeXml(s) {
  return String(s).replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));
}

const posts = JSON.parse(readFileSync(path.join(dataDir, "posts.json"), "utf-8"));
posts.forEach((p, i) => {
  const palette = colors[i % colors.length];
  const out = svg("BroSisPKU", p.place ? p.place.name : p.title.slice(0, 24), 800, 1000, palette);
  writeFileSync(path.join(publicDir, "posts", `${p.id}.svg`), out);
});

const events = JSON.parse(readFileSync(path.join(dataDir, "events.json"), "utf-8"));
events.forEach((e, i) => {
  const palette = colors[i % colors.length];
  const out = svg("BroSisPKU Event", e.title.slice(0, 24), 800, 600, palette);
  writeFileSync(path.join(publicDir, "events", `${e.id}.svg`), out);
});

const areas = JSON.parse(readFileSync(path.join(dataDir, "areas.json"), "utf-8"));
areas.forEach((a, i) => {
  const palette = colors[i % colors.length];
  const out = svg("BroSisPKU", a.name, 1600, 700, palette);
  writeFileSync(path.join(publicDir, "areas", `${a.slug}.svg`), out);
});

// Hero image for homepage
writeFileSync(path.join(publicDir, "hero-pekanbaru.svg"), svg("BroSisPKU", "Cerita, Info, Kuliner Pekanbaru", 1920, 1080, ["#061B31", "#3720D4"]));

console.log(`Generated ${posts.length} post images, ${events.length} event images, ${areas.length} area images, 1 hero image`);

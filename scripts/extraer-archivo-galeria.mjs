// Convierte el marcado heredado de galerias.html en datos tipados (src/data/archive.ts).
// Solo lee texto del HTML: nombres de archivo, títulos y dimensiones. No abre imágenes.
import { readFileSync, writeFileSync } from "node:fs";
const html = readFileSync(process.argv[2] ?? "galerias.html", "utf8");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const sections = [...html.matchAll(/<section class="g-cat" id="g-([a-z]+)"[\s\S]*?(?=<section class="g-cat"|<\/main>)/g)];
const replaceMissing = { "assets/product_varsity_actual.webp": "assets/site_image_002.webp", "assets/product_polo_actual.webp": "assets/site_image_003.webp", "assets/product_hoodie_actual.webp": "assets/site_image_004.webp" };
const out = sections.map(([block, id]) => {
  const title = decode(block.match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1] ?? id);
  const intro = decode(block.match(/<\/div><p>([^<]+)<\/p><\/div>/)?.[1] ?? "");
  const items = [...block.matchAll(/<img ([^>]+)>/g)].map(([, attrs]) => {
    const a = (n) => attrs.match(new RegExp(`(?:^|\\s)${n}="([^"]*)"`))?.[1];
    const src = a("src"); const full = a("data-full") ?? src;
    return { ref: a("data-ref") ?? "", caption: decode(a("data-caption") ?? a("alt") ?? ""), alt: decode(a("alt") ?? ""), thumb: replaceMissing[src] ?? src, full: replaceMissing[full] ?? full, width: Number(a("width") ?? a("data-fw") ?? 0) || null, height: Number(a("height") ?? a("data-fh") ?? 0) || null };
  }).filter((item) => !/modelos_(polo|varsity|hoodie)\.png$/.test(item.thumb));
  return { id, title, intro, items };
});
const ts = `// Generado por scripts/extraer-archivo-galeria.mjs a partir de la galería heredada.\n// Metadatos de imágenes del archivo visual; las imágenes no se analizaron.\nexport interface ArchiveItem { ref: string; caption: string; alt: string; thumb: string; full: string; width: number | null; height: number | null }\nexport interface ArchiveSection { id: string; title: string; intro: string; items: ArchiveItem[] }\nexport const archiveSections: ArchiveSection[] = ${JSON.stringify(out, null, 1)};\n`;
writeFileSync(process.argv[3] ?? "src/data/archive.ts", ts);
console.log(out.map((s) => `${s.id}: ${s.items.length}`).join(", "));

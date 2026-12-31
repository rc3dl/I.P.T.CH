// Prepara fotos propias de la propuesta para la web (no se usan fotos de banco).
// Uso: node scripts/editorial/procesar-fotos.mjs <original> <nombre> [anchos]
//   original: ruta del archivo descargado o entregado (se conserva intacto).
//   nombre:   nombre descriptivo en kebab-case, p. ej. arquitectura-columnas-atardecer.
//             Con carpeta («modelos/varsity-pareja») se guarda en assets/<carpeta>/; sin ella, en assets/modelos/.
//   anchos:   lista separada por comas (por defecto 800,1400,2200).
// Genera assets/<carpeta>/<nombre>-<ancho>.webp sin ampliar nunca la imagen, y muestra lo que hay
// que copiar en src/data/editorialImages.ts. Nunca uses fotos de assets/galeria/ con este script.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [, , input, name, list = "800,1400,2200"] = process.argv;
if (!input || !name) {
  console.error("Uso: node scripts/editorial/procesar-fotos.mjs <original> <nombre> [anchos]");
  process.exit(1);
}
if (input.replaceAll("\\", "/").includes("assets/galeria/")) {
  console.error("assets/galeria/ está excluida de este proceso.");
  process.exit(1);
}

const folder = name.includes("/") ? path.dirname(name) : "modelos";
const base = path.basename(name);
const outDir = path.resolve("assets", folder);
await mkdir(outDir, { recursive: true });
const meta = await sharp(input).rotate().metadata();
const widths = [...new Set(list.split(",").map(Number).map((w) => Math.min(w, meta.width)))].sort((a, b) => a - b);

for (const w of widths) {
  const out = path.join(outDir, `${base}-${w}.webp`);
  const info = await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(out);
  console.log(`${path.relative(process.cwd(), out)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
const largest = widths.at(-1);
const height = Math.round((meta.height * largest) / meta.width);
console.log(`\nRegistro: src: "${folder}/${base}-${largest}.webp", widths: [${widths.join(", ")}], width: ${largest}, height: ${height}`);

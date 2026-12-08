
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "assets");

async function recorrer(dir) {
  const resultados = [];

  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);

    if (item.isDirectory()) {
      resultados.push(...await recorrer(full));
    } else if (item.isFile() && /\.webp$/i.test(item.name)) {
      try {
        const meta = await sharp(full).metadata();
        const stat = await fs.stat(full);

        resultados.push({
          archivo: path.relative(ROOT, full).replaceAll("\\", "/"),
          ancho: meta.width,
          alto: meta.height,
          kb: Math.round(stat.size / 1024 * 10) / 10
        });
      } catch (error) {
        console.error("ERROR:", full, error.message);
      }
    }
  }

  return resultados;
}

const imagenes = await recorrer(DIR);
imagenes.sort((a, b) => b.kb - a.kb);

const informe = [
  "ARCHIVO | ANCHO | ALTO | KB",
  ...imagenes.map(i => `${i.archivo} | ${i.ancho} | ${i.alto} | ${i.kb}`)
].join("\n");

const reportDir = path.join(ROOT, "docs", "tecnico");
await fs.mkdir(reportDir, { recursive: true });
await fs.writeFile(path.join(reportDir, "informe-webp.txt"), informe, "utf8");

console.log("Imágenes auditadas:", imagenes.length);
console.log("Informe creado: informe-webp.txt");
console.log("\n20 archivos más pesados:");

for (const i of imagenes.slice(0, 20)) {
  console.log(`${i.kb} KB | ${i.ancho}x${i.alto} | ${i.archivo}`);
}


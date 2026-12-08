import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const OUTPUT_DIR = path.join(ROOT, "conversion-salida", "prueba-lossless");
const TARGETS = [
  "assets/modelos_varsity.png",
  "assets/modelos_polo.png",
  "assets/modelos_hoodie.png",
  "assets/material-lab/05-chenille-green-gold-cream.png",
  "assets/material-lab/06-tackle-twill.jpg",
  "assets/material-lab/07-rib-green-cream-gold.jpg",
  "assets/material-lab/08-single-jersey-ochre.jpg"
];

async function pixelData(file) {
  return sharp(file)
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
}

await fs.mkdir(OUTPUT_DIR, { recursive: true });

const rows = [];
let errors = 0;

for (const relativePath of TARGETS) {
  const input = path.join(ROOT, relativePath);
  const outputName = path.basename(relativePath).replace(/\.(png|jpe?g)$/i, ".webp");
  const output = path.join(OUTPUT_DIR, outputName);

  try {
    await fs.access(input);

    const before = await fs.stat(input);
    const metadata = await sharp(input).metadata();

    await sharp(input)
      .keepMetadata()
      .webp({ lossless: true, effort: 6 })
      .toFile(output);

    const after = await fs.stat(output);
    const sourcePixels = await pixelData(input);
    const outputPixels = await pixelData(output);

    const sameDimensions =
      sourcePixels.info.width === outputPixels.info.width &&
      sourcePixels.info.height === outputPixels.info.height &&
      sourcePixels.info.channels === outputPixels.info.channels;

    const pixelsIdentical =
      sameDimensions && sourcePixels.data.equals(outputPixels.data);

    rows.push({
      source: relativePath,
      output: path.relative(ROOT, output).replaceAll("\\", "/"),
      width: metadata.width,
      height: metadata.height,
      sourceBytes: before.size,
      outputBytes: after.size,
      savingsPercent: Number(((1 - after.size / before.size) * 100).toFixed(2)),
      pixelsIdentical,
      status: pixelsIdentical ? "OK_PIXEL_EXACTO" : "NO_INTEGRAR"
    });

    if (!pixelsIdentical) errors++;
  } catch (error) {
    errors++;
    rows.push({
      source: relativePath,
      status: "ERROR",
      error: error.message
    });
  }
}

const lines = [
  "PRUEBA DE CONVERSION WEBP LOSSLESS",
  "No se modifican los originales.",
  "Integrar un resultado solo si status = OK_PIXEL_EXACTO.",
  "",
  "ORIGEN | SALIDA | DIMENSIONES | KB ORIGEN | KB WEBP | AHORRO % | PIXELES IDENTICOS | ESTADO",
  ...rows.map(row => [
    row.source,
    row.output ?? "-",
    row.width && row.height ? `${row.width}x${row.height}` : "-",
    row.sourceBytes != null ? (row.sourceBytes / 1024).toFixed(1) : "-",
    row.outputBytes != null ? (row.outputBytes / 1024).toFixed(1) : "-",
    row.savingsPercent != null ? row.savingsPercent : "-",
    row.pixelsIdentical === true ? "SI" : row.pixelsIdentical === false ? "NO" : "-",
    row.status
  ].join(" | ")),
  "",
  `Archivos procesados: ${rows.length}`,
  `Errores o diferencias de píxeles: ${errors}`
];

const reportPath = path.join(OUTPUT_DIR, "informe-lossless.txt");
await fs.writeFile(reportPath, lines.join("\n"), "utf8");

console.log(lines.join("\n"));
console.log(`\nInforme: ${path.relative(ROOT, reportPath)}`);
if (errors > 0) process.exitCode = 1;

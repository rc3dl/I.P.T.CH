
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

// ==========================================
// CONFIGURACIÓN
// ==========================================

const ROOT = process.cwd();

const INPUT_DIRS = [
  "assets",
  "Chaquetas universitarias promoción 2027",
];

const OUTPUT_DIR = path.join(ROOT, "conversion-salida");

const MAX_CONCURRENT = 2;

// Calidad y esfuerzo de compresión
const AVIF_OPTIONS = {
  quality: 65,
  effort: 5,
};

const WEBP_OPTIONS = {
  quality: 82,
  effort: 5,
};

// No procesar estas carpetas
const EXCLUDED_DIRS = new Set([
  "node_modules",
  "dist",
  ".git",
  "conversion-salida",
]);

// Extensiones admitidas
const EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
]);

// ==========================================
// CLASIFICACIÓN
// ==========================================

// Rutas relativas respecto a la raíz del proyecto.
// Solo estos archivos se convierten inicialmente.

const AVIF_FILES = new Set([
  "assets/modelos_hoodie.png",
  "assets/modelos_polo.png",
  "assets/modelos_varsity.png",

  "assets/material-lab/06-tackle-twill.jpg",
  "assets/material-lab/07-rib-green-cream-gold.jpg",
  "assets/material-lab/08-single-jersey-ochre.jpg",

  "Chaquetas universitarias promoción 2027/Chaquetas universitarias promoción 2027.png",
  "Chaquetas universitarias promoción 2027/Promoción IPTCH 2027 en el campus.png",
  "Chaquetas universitarias promoción 2027/Retrato escolar con chaquetas varsity 2027.png",
  "Chaquetas universitarias promoción 2027/Retrato escolar con polos IPTCH.png",
  "Chaquetas universitarias promoción 2027/Retrato escolar con sudaderas IPTCH 2027.png",
  "Chaquetas universitarias promoción 2027/Retrato escolar con sudaderas IPTCH.png",
  "Chaquetas universitarias promoción 2027/Retrato escolar con uniformes de jaguar.png",
  "Chaquetas universitarias promoción 2027/Retrato escolar de promoción 2027.png",
]);

const WEBP_FILES = new Set([
  "assets/material-lab/05-chenille-green-gold-cream.png",
]);

// ==========================================
// ESTADÍSTICAS
// ==========================================

const stats = {
  found: 0,
  converted: 0,
  skipped: 0,
  failed: 0,
  inputBytes: 0,
  outputBytes: 0,
};

// ==========================================
// UTILIDADES
// ==========================================

function normalize(file) {
  return file.split(path.sep).join("/");
}

async function exists(file) {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

async function collectImages(directory) {
  const results = [];

  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    if (
      entry.isDirectory() &&
      EXCLUDED_DIRS.has(entry.name)
    ) {
      continue;
    }

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      results.push(...await collectImages(fullPath));
    } else if (
      entry.isFile() &&
      EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    ) {
      results.push(fullPath);
    }
  }

  return results;
}

// ==========================================
// CONVERSIÓN
// ==========================================

async function convertImage(inputFile) {
  const relative = normalize(
    path.relative(ROOT, inputFile)
  );

  let format;

  if (AVIF_FILES.has(relative)) {
    format = "avif";
  } else if (WEBP_FILES.has(relative)) {
    format = "webp";
  } else {
    stats.skipped++;
    return;
  }

  const parsed = path.parse(relative);

  const outputRelative = path.join(
    parsed.dir,
    `${parsed.name}.${format}`
  );

  const outputFile = path.join(
    OUTPUT_DIR,
    outputRelative
  );

  try {
    // No sobrescribir conversiones existentes.
    if (await exists(outputFile)) {
      console.log(`YA EXISTE: ${relative}`);
      stats.skipped++;
      return;
    }

    await fs.mkdir(path.dirname(outputFile), {
      recursive: true,
    });

    const metadata = await sharp(inputFile).metadata();

    if (!metadata.width || !metadata.height) {
      throw new Error("No se pudieron leer las dimensiones");
    }

    let pipeline = sharp(inputFile, {
      limitInputPixels: 268402689,
    });

    if (format === "avif") {
      pipeline = pipeline.avif(AVIF_OPTIONS);
    } else {
      pipeline = pipeline.webp(WEBP_OPTIONS);
    }

    const result = await pipeline.toFile(outputFile);

    stats.converted++;
    stats.inputBytes += (await fs.stat(inputFile)).size;
    stats.outputBytes += result.size;

    const reduction =
      (1 - result.size / (await fs.stat(inputFile)).size) * 100;

    console.log(
      `OK ${relative} → ${format.toUpperCase()} | ` +
      `${(result.size / 1024).toFixed(1)} KB | ` +
      `${reduction.toFixed(1)}%`
    );

  } catch (error) {
    stats.failed++;

    console.error(
      `ERROR: ${relative}`,
      error.message
    );
  }
}

// ==========================================
// PROCESAMIENTO CON CONCURRENCIA LIMITADA
// ==========================================

async function runQueue(files) {
  let index = 0;

  async function worker() {
    while (true) {
      const current = index++;

      if (current >= files.length) {
        break;
      }

      await convertImage(files[current]);
    }
  }

  const workers = Array.from(
    {
      length: Math.min(MAX_CONCURRENT, files.length),
    },
    () => worker()
  );

  await Promise.all(workers);
}

// ==========================================
// EJECUCIÓN PRINCIPAL
// ==========================================

async function main() {
  console.log("\n==================================");
  console.log(" IPTCH - CONVERSIÓN DE IMÁGENES");
  console.log("==================================\n");

  console.log("Entrada:", ROOT);
  console.log("Salida:", OUTPUT_DIR);
  console.log("Concurrencia:", MAX_CONCURRENT);
  console.log("CPU detectadas:", os.cpus().length);

  const files = [];

  for (const directory of INPUT_DIRS) {
    const fullPath = path.join(ROOT, directory);

    if (!(await exists(fullPath))) {
      console.warn(`Carpeta no encontrada: ${directory}`);
      continue;
    }

    files.push(...await collectImages(fullPath));
  }

  stats.found = files.length;

  console.log("\nImágenes encontradas:", stats.found);
  console.log("Archivos seleccionados:", AVIF_FILES.size + WEBP_FILES.size);
  console.log("\nComenzando conversión...\n");

  await runQueue(files);

  console.log("\n==================================");
  console.log(" RESULTADO");
  console.log("==================================");

  console.log("Encontradas:", stats.found);
  console.log("Convertidas:", stats.converted);
  console.log("Omitidas:", stats.skipped);
  console.log("Errores:", stats.failed);

  console.log(
    "Tamaño original:",
    (stats.inputBytes / 1024 / 1024).toFixed(2),
    "MB"
  );

  console.log(
    "Tamaño convertido:",
    (stats.outputBytes / 1024 / 1024).toFixed(2),
    "MB"
  );

  if (stats.inputBytes > 0) {
    console.log(
      "Reducción:",
      (
        (1 - stats.outputBytes / stats.inputBytes) * 100
      ).toFixed(2),
      "%"
    );
  }

  console.log("\nSalida:", OUTPUT_DIR);
  console.log("\nProceso terminado.\n");
}

main().catch(error => {
  console.error("ERROR GENERAL:", error);
  process.exitCode = 1;
});

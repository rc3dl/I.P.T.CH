import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const ARCHIVE = path.join(ROOT, "docs", "referencias", "imagenes-originales");
const TEMP_DIR = path.join(ROOT, "conversion-salida", "integracion-lossless");

const TARGETS = [
  {
    source: "Chaquetas universitarias promoción 2027/Chaquetas universitarias promoción 2027.png",
    output: "Chaquetas universitarias promoción 2027/Chaquetas universitarias promoción 2027.webp"
  },
  {
    source: "Chaquetas universitarias promoción 2027/Promoción IPTCH 2027 en el campus.png",
    output: "Chaquetas universitarias promoción 2027/Promoción IPTCH 2027 en el campus.webp"
  },
  {
    source: "Chaquetas universitarias promoción 2027/Retrato escolar con sudaderas IPTCH.png",
    output: "Chaquetas universitarias promoción 2027/Retrato escolar con sudaderas IPTCH.webp"
  },
  {
    source: "Chaquetas universitarias promoción 2027/Retrato escolar con uniformes de jaguar.png",
    output: "Chaquetas universitarias promoción 2027/Retrato escolar con uniformes de jaguar.webp"
  },
  {
    source: "Chaquetas universitarias promoción 2027/Retrato escolar de promoción 2027.png",
    output: "Chaquetas universitarias promoción 2027/Retrato escolar de promoción 2027.webp"
  }
];

async function decodedPixels(file) {
  return sharp(file)
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
}

async function arePixelsIdentical(source, output) {
  const a = await decodedPixels(source);
  const b = await decodedPixels(output);

  return (
    a.info.width === b.info.width &&
    a.info.height === b.info.height &&
    a.info.channels === b.info.channels &&
    a.data.equals(b.data)
  );
}

await fs.mkdir(TEMP_DIR, { recursive: true });

const prepared = [];

try {
  for (let index = 0; index < TARGETS.length; index++) {
    const target = TARGETS[index];
    const source = path.join(ROOT, target.source);
    const output = path.join(ROOT, target.output);
    const temporary = path.join(TEMP_DIR, `${index}.webp`);
    const archived = path.join(ARCHIVE, path.basename(target.source));

    await fs.access(source);

    for (const destination of [output, archived]) {
      try {
        await fs.access(destination);
        throw new Error(`El destino ya existe; no se sobrescribirá: ${destination}`);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    }

    const originalBytes = (await fs.stat(source)).size;

    await sharp(source)
      .keepMetadata()
      .webp({ lossless: true, effort: 6 })
      .toFile(temporary);

    const optimizedBytes = (await fs.stat(temporary)).size;
    const identical = await arePixelsIdentical(source, temporary);

    if (!identical) {
      throw new Error(`Los píxeles no son idénticos: ${target.source}`);
    }

    if (optimizedBytes >= originalBytes) {
      throw new Error(`No hay ahorro de peso; se conserva el original: ${target.source}`);
    }

    prepared.push({
      ...target,
      source,
      output,
      temporary,
      archived,
      originalBytes,
      optimizedBytes
    });
  }

  await fs.mkdir(ARCHIVE, { recursive: true });

  // Copiar primero los originales; no se elimina ninguno hasta validar todos los WebP.
  for (const item of prepared) {
    await fs.copyFile(item.source, item.archived);
  }

  for (const item of prepared) {
    await fs.rename(item.temporary, item.output);
  }

  for (const item of prepared) {
    await fs.rm(item.source);
  }

  const originalTotal = prepared.reduce((sum, item) => sum + item.originalBytes, 0);
  const optimizedTotal = prepared.reduce((sum, item) => sum + item.optimizedBytes, 0);

  console.log("INTEGRACIÓN WEBP LOSSLESS COMPLETADA");
  console.log("Píxeles idénticos: SÍ");
  console.log("Originales PNG conservados en docs/referencias/imagenes-originales/");
  console.log("");

  for (const item of prepared) {
    const savings = ((1 - item.optimizedBytes / item.originalBytes) * 100).toFixed(2);
    console.log(
      `${item.source.replace(ROOT + path.sep, "")} -> ${item.output.replace(ROOT + path.sep, "")} | ${(item.originalBytes / 1024).toFixed(1)} KB -> ${(item.optimizedBytes / 1024).toFixed(1)} KB | ahorro ${savings}%`
    );
  }

  console.log("");
  console.log(`Total original: ${(originalTotal / 1024).toFixed(1)} KB`);
  console.log(`Total optimizado: ${(optimizedTotal / 1024).toFixed(1)} KB`);
  console.log(`Ahorro: ${((originalTotal - optimizedTotal) / 1024).toFixed(1)} KB (${((1 - optimizedTotal / originalTotal) * 100).toFixed(2)}%)`);
} catch (error) {
  for (const item of prepared) {
    await fs.rm(item.temporary, { force: true });
  }
  console.error("No se completó la integración:", error.message);
  console.error("Los PNG originales no se eliminan si la validación falla.");
  process.exitCode = 1;
} finally {
  await fs.rm(TEMP_DIR, { recursive: true, force: true });
}

import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const ARCHIVE = path.join(ROOT, "docs", "referencias", "imagenes-originales");

const TARGETS = [
  {
    source: "assets/modelos_varsity.png",
    output: "assets/modelos_varsity.webp",
    replacements: [
      ["src/data/products.ts", "modelos_varsity.png", "modelos_varsity.webp", 1],
      ["src/components/layout/ProcessSection.tsx", "modelos_varsity.png", "modelos_varsity.webp", 1]
    ]
  },
  {
    source: "assets/modelos_polo.png",
    output: "assets/modelos_polo.webp",
    replacements: [
      ["src/data/products.ts", "modelos_polo.png", "modelos_polo.webp", 1]
    ]
  },
  {
    source: "assets/modelos_hoodie.png",
    output: "assets/modelos_hoodie.webp",
    replacements: [
      ["src/data/products.ts", "modelos_hoodie.png", "modelos_hoodie.webp", 1]
    ]
  },
  {
    source: "assets/material-lab/05-chenille-green-gold-cream.png",
    output: "assets/material-lab/05-chenille-green-gold-cream.webp",
    replacements: [
      ["src/data/products.ts", "material-lab/05-chenille-green-gold-cream.png", "material-lab/05-chenille-green-gold-cream.webp", 1],
      ["src/data/materials.ts", "material-lab/05-chenille-green-gold-cream.png", "material-lab/05-chenille-green-gold-cream.webp", 1],
      ["src/components/layout/ProcessSection.tsx", "material-lab/05-chenille-green-gold-cream.png", "material-lab/05-chenille-green-gold-cream.webp", 1]
    ]
  }
];

async function decodedPixels(file) {
  return sharp(file)
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
}

async function verifyIdentical(source, output) {
  const a = await decodedPixels(source);
  const b = await decodedPixels(output);
  return (
    a.info.width === b.info.width &&
    a.info.height === b.info.height &&
    a.info.channels === b.info.channels &&
    a.data.equals(b.data)
  );
}

async function patchReferences(replacements) {
  const grouped = new Map();

  for (const [file, from, to, expected] of replacements) {
    if (!grouped.has(file)) grouped.set(file, []);
    grouped.get(file).push({ from, to, expected });
  }

  const updates = [];

  for (const [relativeFile, rules] of grouped) {
    const file = path.join(ROOT, relativeFile);
    let content = await fs.readFile(file, "utf8");

    for (const rule of rules) {
      const count = content.split(rule.from).length - 1;
      if (count !== rule.expected) {
        throw new Error(
          `Referencia inesperada en ${relativeFile}: "${rule.from}". Esperadas ${rule.expected}, encontradas ${count}. No se integró ningún cambio.`
        );
      }
      content = content.replaceAll(rule.from, rule.to);
    }

    updates.push({ file, content });
  }

  return updates;
}

const prepared = [];
const failures = [];

for (const target of TARGETS) {
  const source = path.join(ROOT, target.source);
  const output = path.join(ROOT, target.output);

  try {
    await fs.access(source);
    const originalBytes = (await fs.stat(source)).size;

    await sharp(source)
      .keepMetadata()
      .webp({ lossless: true, effort: 6 })
      .toFile(output);

    const optimizedBytes = (await fs.stat(output)).size;
    const identical = await verifyIdentical(source, output);

    if (!identical || optimizedBytes >= originalBytes) {
      await fs.rm(output, { force: true });
      failures.push({
        source: target.source,
        identical,
        originalBytes,
        optimizedBytes,
        reason: !identical ? "Los píxeles no son idénticos" : "El WebP no reduce el tamaño"
      });
      continue;
    }

    prepared.push({ ...target, originalBytes, optimizedBytes });
  } catch (error) {
    failures.push({ source: target.source, reason: error.message });
  }
}

if (failures.length || prepared.length !== TARGETS.length) {
  for (const item of prepared) {
    await fs.rm(path.join(ROOT, item.output), { force: true });
  }
  console.error("No se integró nada. Revisa los resultados:");
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}

const replacements = prepared.flatMap(item => item.replacements);
const updates = await patchReferences(replacements);

await fs.mkdir(ARCHIVE, { recursive: true });

for (const update of updates) {
  await fs.writeFile(update.file, update.content, "utf8");
}

for (const item of prepared) {
  const source = path.join(ROOT, item.source);
  const archived = path.join(ARCHIVE, path.basename(item.source));
  await fs.rename(source, archived);
}

const originalTotal = prepared.reduce((sum, item) => sum + item.originalBytes, 0);
const optimizedTotal = prepared.reduce((sum, item) => sum + item.optimizedBytes, 0);
const saved = originalTotal - optimizedTotal;

console.log("OPTIMIZACIÓN INTEGRADA: WEBP LOSSLESS");
console.log("Píxeles verificados como idénticos: SÍ");
console.log("Originales conservados en docs/referencias/imagenes-originales/");
console.log("");
for (const item of prepared) {
  const percent = ((1 - item.optimizedBytes / item.originalBytes) * 100).toFixed(2);
  console.log(
    `${item.source} -> ${item.output} | ${(item.originalBytes / 1024).toFixed(1)} KB -> ${(item.optimizedBytes / 1024).toFixed(1)} KB | ahorro ${percent}%`
  );
}
console.log("");
console.log(`Total original: ${(originalTotal / 1024).toFixed(1)} KB`);
console.log(`Total optimizado: ${(optimizedTotal / 1024).toFixed(1)} KB`);
console.log(`Ahorro: ${(saved / 1024).toFixed(1)} KB (${((saved / originalTotal) * 100).toFixed(2)}%)`);
console.log("Siguiente: ejecutar npm.cmd run build y comprobar la web antes de publicar.");

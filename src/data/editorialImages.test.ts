import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { editorialImages } from "./editorialImages";

describe("registro de fotografías editoriales", () => {
  const entries = Object.entries(editorialImages);

  it("ninguna sale de la galería ni le falta texto alternativo o papel", () => {
    for (const [slot, image] of entries) {
      expect(image.src, slot).not.toMatch(/galeria\//);
      expect(image.alt.length, slot).toBeGreaterThan(10);
      expect(image.role.length, slot).toBeGreaterThan(5);
    }
  });

  it("los archivos existen en cada ancho declarado", () => {
    for (const [slot, image] of entries) {
      const stem = image.src.replace(/-\d+\.webp$/, "");
      const files = image.widths ? image.widths.map((w) => `${stem}-${w}.webp`) : [image.src];
      for (const f of files) expect(existsSync(`assets/${f}`), `${slot}: ${f}`).toBe(true);
    }
  });
});

describe("ubicación de las fotos", () => {
  const sources = Object.values(
    import.meta.glob(["../pages/*.tsx", "../components/**/*.tsx"], { query: "?raw", import: "default", eager: true }) as Record<string, string>
  ).join("\n");

  it("cada foto registrada se usa en alguna página (ninguna foto de relleno)", () => {
    const unused = Object.keys(editorialImages).filter((slot) => !sources.includes(`"${slot}"`));
    expect(unused).toEqual([]);
  });

  it("no hay fotos de banco: todo sale de la propuesta", () => {
    for (const [slot, image] of Object.entries(editorialImages)) expect(image.src, slot).toMatch(/^(modelos|parches|material-lab)\//);
    expect(sources).not.toMatch(/editorial\//);
  });
});

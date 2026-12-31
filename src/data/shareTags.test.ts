import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { shareTags } from "../../scripts/compartir/etiquetas";

describe("vista previa de los enlaces compartidos", () => {
  const pages = readdirSync(".").filter((file) => file.endsWith(".html") && file !== "configurador.html" && file !== "404.html");

  it.each(pages)("%s tiene título, descripción, dirección propia e imagen existente", (file) => {
    const tags = shareTags(file, readFileSync(file, "utf8"));
    const og = Object.fromEntries(tags.map((tag) => [tag.attrs?.property, String(tag.attrs?.content)]));
    expect(og["og:title"]).toContain("IPTCH");
    expect(og["og:description"].length).toBeGreaterThan(20);
    expect(og["og:url"]).toBe("https://rc3dl.github.io/I.P.T.CH/" + (file === "index.html" ? "" : file));
    const image = og["og:image"].replace("https://rc3dl.github.io/I.P.T.CH/", "");
    expect(existsSync(image), image).toBe(true);
  });

  it("la redirección de configurador.html no se anuncia", () => {
    expect(shareTags("configurador.html", readFileSync("configurador.html", "utf8"))).toEqual([]);
  });
});

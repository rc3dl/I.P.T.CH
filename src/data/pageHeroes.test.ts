import { describe, expect, it } from "vitest";
import { getPageHero, pageHeroes } from "./pageHeroes";

describe("page heroes", () => {
  it("defines an editorial hero for the four secondary pages", () => {
    for (const file of ["materiales.html", "parches.html", "proceso.html", "identidad.html"]) {
      expect(getPageHero(file), file).toBeDefined();
    }
  });

  it("matches file names case-insensitively and ignores unknown pages", () => {
    expect(getPageHero("Materiales.HTML")).toBe(pageHeroes["materiales.html"]);
    expect(getPageHero("index.html")).toBeUndefined();
    expect(getPageHero("constructor")).toBeUndefined();
  });

  it("never leaves a hero without an image or a pending-image brief", () => {
    for (const [file, hero] of Object.entries(pageHeroes)) {
      expect(Boolean(hero.image) || Boolean(hero.pendingImage), file).toBe(true);
    }
  });
});

import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { render } from "@testing-library/react";
import { routes } from "./RouteApp";
import { allPages } from "../data/siteMap";
import { MaterialsPage } from "../pages/MaterialsPage";
import { IdentityPage } from "../pages/IdentityPage";
import { TransparencyPage } from "../pages/TransparencyPage";
import { ManufacturerPage } from "../pages/ManufacturerPage";
import { WorkshopPage } from "../pages/WorkshopPage";
import { ArchivePage } from "../pages/ArchivePage";

const root = resolve(__dirname, "../..");
const viteConfig = readFileSync(resolve(root, "vite.config.ts"), "utf8");
const pages = [MaterialsPage, IdentityPage, TransparencyPage, ManufacturerPage, WorkshopPage, ArchivePage];

describe("Rutas y navegación", () => {
  it("cada página del mapa tiene ruta y entrada HTML en Vite", () => {
    for (const page of allPages.filter((p) => !p.href.includes("#"))) {
      expect(routes[page.href], page.href).toBeTypeOf("function");
      expect(viteConfig, page.href).toContain(`"${page.href}"`);
    }
  });

  it("el configurador no tiene ruta de React y su HTML solo redirige", () => {
    expect(routes["configurador.html"]).toBeUndefined();
    const html = readFileSync(resolve(root, "configurador.html"), "utf8");
    expect(html).not.toContain("main.tsx");
    expect(html).toContain('url=index.html#varsity');
  });

  it("ninguna página enlaza al configurador ni ofrece compra", () => {
    for (const Page of pages) {
      const { container, unmount } = render(<Page />);
      expect(container.querySelector('a[href*="configurador"]')).toBeNull();
      expect(container.textContent ?? "").not.toMatch(/carrito|checkout|añadir al carrito|comprar ahora|hacer pedido/i);
      unmount();
    }
  });

  it("la experiencia de Inicio tiene vista para cada enlace interno y firma las prendas", () => {
    const app = readFileSync(resolve(root, "public/vivo/app.js"), "utf8");
    const ids = ["inicio", "coleccion", "polo", "varsity", "hoodie", "participar"];
    const sources = [readFileSync(resolve(root, "index.html"), "utf8"), app, ...allPages.map((p) => `href="${p.href.replace("index.html", "")}"`)].join("\n");
    for (const [, id] of sources.matchAll(/href="#([a-z-]+)"/g)) expect(ids, id).toContain(id);
    expect(app).toContain("Diseño original de Cristhian");
  });

  it("Participar no simula votos: avisa de que está en preparación", () => {
    const app = readFileSync(resolve(root, "public/vivo/app.js"), "utf8");
    expect(app).toContain("está en preparación. Todavía no se recibe ni se guarda nada");
    expect(app).not.toMatch(/#votar|#proponer/);
  });

  it("las direcciones anteriores llevan a su vista nueva", () => {
    for (const id of ["coleccion", "polo", "varsity", "hoodie"]) {
      expect(readFileSync(resolve(root, `${id}.html`), "utf8")).toContain(`location.replace("index.html#${id}")`);
    }
  });

  it("todos los enlaces internos apuntan a archivos HTML existentes", () => {
    const htmlFiles = new Set(readdirSync(root).filter((f) => f.endsWith(".html")));
    for (const Page of pages) {
      const { container, unmount } = render(<Page />);
      container.querySelectorAll("a[href]").forEach((a) => {
        const href = a.getAttribute("href")!;
        if (/^(https?:|#|mailto:)/.test(href) || href.startsWith("/")) return;
        expect(htmlFiles.has(href.split("#")[0]), href).toBe(true);
      });
      unmount();
    }
  });
});

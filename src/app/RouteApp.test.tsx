import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { render } from "@testing-library/react";
import { routes } from "./RouteApp";
import { allPages } from "../data/siteMap";
import { HomePage } from "../pages/HomePage";
import { CollectionPage } from "../pages/CollectionPage";
import { ProductPage } from "../pages/ProductPage";
import { MaterialsPage } from "../pages/MaterialsPage";
import { ProcessPage } from "../pages/ProcessPage";
import { IdentityPage } from "../pages/IdentityPage";
import { TransparencyPage } from "../pages/TransparencyPage";
import { ManufacturerPage } from "../pages/ManufacturerPage";
import { WorkshopPage } from "../pages/WorkshopPage";
import { ArchivePage } from "../pages/ArchivePage";

const root = resolve(__dirname, "../..");
const viteConfig = readFileSync(resolve(root, "vite.config.ts"), "utf8");
const pages = [HomePage, CollectionPage, () => <ProductPage id="polo" />, () => <ProductPage id="varsity" />, () => <ProductPage id="hoodie" />, MaterialsPage, ProcessPage, IdentityPage, TransparencyPage, ManufacturerPage, WorkshopPage, ArchivePage];

describe("Rutas y navegación", () => {
  it("cada página del mapa tiene ruta y entrada HTML en Vite", () => {
    for (const page of allPages) {
      expect(routes[page.href], page.href).toBeTypeOf("function");
      expect(viteConfig, page.href).toContain(`"${page.href}"`);
    }
  });

  it("el configurador no tiene ruta de React y su HTML solo redirige", () => {
    expect(routes["configurador.html"]).toBeUndefined();
    const html = readFileSync(resolve(root, "configurador.html"), "utf8");
    expect(html).not.toContain("main.tsx");
    expect(html).toContain('url=varsity.html');
  });

  it("ninguna página enlaza al configurador ni ofrece compra", () => {
    for (const Page of pages) {
      const { container, unmount } = render(<Page />);
      expect(container.querySelector('a[href*="configurador"]')).toBeNull();
      expect(container.textContent ?? "").not.toMatch(/carrito|checkout|añadir al carrito|comprar ahora|hacer pedido/i);
      unmount();
    }
  });

  it("Inicio presenta las tres prendas con enlace a su ficha", () => {
    const { container } = render(<HomePage />);
    for (const id of ["polo", "varsity", "hoodie"]) {
      expect(container.querySelector(`.opening__trio a[href="${id}.html"]`), id).not.toBeNull();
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

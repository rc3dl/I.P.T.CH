import { expect, test, type Page } from "@playwright/test";

/*
 * Regla del proyecto: las imágenes de assets/galeria/ no se abren ni se analizan.
 * Todas las pruebas bloquean esa carpeta antes de navegar.
 */
const pages = [
  "index.html", "coleccion.html", "polo.html", "varsity.html", "hoodie.html",
  "materiales.html", "parches.html", "comunidad.html", "identidad.html",
  "transparencia.html", "fabricante.html", "herramientas.html", "galerias.html"
];

const errors = new WeakMap<Page, string[]>();

test.beforeEach(async ({ page }) => {
  await page.route("**/assets/galeria/**", (route) => route.abort());
  const list: string[] = [];
  errors.set(page, list);
  page.on("pageerror", (e) => list.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !/assets\/galeria|ERR_FAILED|Failed to load resource/.test(m.text() + m.location().url)) list.push(m.text());
  });
});

test("cada página carga con un h1, sin errores y sin desbordar en horizontal", async ({ page }) => {
  test.setTimeout(120000);
  for (const url of pages) {
    await page.goto(url);
    await expect(page.locator("h1"), url).toHaveCount(1);
    await expect(page.locator("main#contenido"), url).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `${url} desborda ${overflow}px`).toBeLessThanOrEqual(1);
  }
  expect(errors.get(page)).toEqual([]);
});

test("ningún enlace interno está roto", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const url of pages) {
    await page.goto(url);
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      if (/^(https?:|mailto:|#)/.test(href)) continue;
      const file = href.split("#")[0];
      if (!file || seen.has(file)) continue;
      seen.add(file);
      const res = await request.get(file);
      expect(res.ok(), `${url} → ${href}`).toBeTruthy();
    }
  }
  expect([...seen].some((h) => h.includes("configurador"))).toBe(false);
});

test("Inicio presenta las tres prendas y abre cada ficha", async ({ page }) => {
  await page.goto("index.html");
  const rail = page.locator(".opening__trio");
  for (const [name, file] of [["Polo IPTCH", "polo.html"], ["Varsity Jacket", "varsity.html"], ["Hoodie IPTCH", "hoodie.html"]]) {
    await expect(rail.getByText(name)).toBeVisible();
    await expect(rail.locator(`a[href="${file}"]`)).toHaveCount(1);
  }
  await rail.locator('a[href="varsity.html"]').click();
  await expect(page).toHaveURL(/varsity\.html$/);
  await expect(page.locator("h1")).toContainText("Varsity");
});

test("el lector de prendas cambia de prenda con las pestañas", async ({ page }) => {
  await page.goto("index.html");
  await page.getByRole("tab", { name: "Hoodie IPTCH" }).click();
  await expect(page.getByRole("tab", { name: "Hoodie IPTCH" })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(".reader__panel:not([hidden]) .annotated__media img")).toHaveAttribute("alt", /Hoodie/);
  // Los puntos sobre la foto y las notas se resaltan juntos.
  await page.locator(".reader__panel:not([hidden]) .hotspot").first().click();
  await expect(page.locator(".reader__panel:not([hidden]) .notes__btn").first()).toHaveAttribute("aria-pressed", "true");
});

test("el configurador retirado redirige a la Varsity", async ({ page }) => {
  await page.goto("configurador.html");
  await expect(page.getByText("Esta función se retiró")).toBeVisible();
  await page.waitForURL(/varsity\.html$/, { timeout: 8000 });
});

test("Parches es una galería: 22 parches, filtros y detalle, sin configurador", async ({ page }) => {
  await page.goto("parches.html");
  await expect(page.locator(".patch-grid .patch-tile")).toHaveCount(22);
  await expect(page.locator(".patch-grid svg")).toHaveCount(0);
  await page.getByRole("button", { name: /^Especialidades/ }).click();
  await expect(page.locator(".patch-grid .patch-tile")).toHaveCount(12);
  await page.locator(".patch-grid").getByRole("button", { name: /Informática/ }).click();
  await expect(page.getByRole("complementary", { name: "Parche seleccionado" })).toContainText("Informática");
  await expect(page.locator('a[href*="configurador"]')).toHaveCount(0);
});

test("Comunidad fija el grado en 12° y deja el grupo como texto libre", async ({ page }) => {
  await page.goto("comunidad.html");
  await expect(page.getByTestId("community-grade")).toHaveText(/12°/);
  await expect(page.locator("select")).toHaveCount(0);
  const group = page.getByLabel(/Grupo o sección/i);
  await group.fill("Informática B");
  await expect(group).toHaveValue("Informática B");
  await expect(page.getByText("No publicada")).toBeVisible();
});

test("el índice del sitio se abre, lista todas las secciones y se cierra con Escape", async ({ page }) => {
  await page.goto("materiales.html");
  await page.getByRole("button", { name: "Índice" }).click();
  const sheet = page.getByRole("dialog", { name: "Índice del proyecto" });
  await expect(sheet).toBeVisible();
  // Inicio + 12 páginas (Proceso se retiró en la fase 3).
  await expect(sheet.locator("a")).toHaveCount(13);
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
});

test("el archivo visual abre el visor y avanza con el teclado", async ({ page }) => {
  await page.goto("galerias.html");
  await page.locator(".archive-item").first().click();
  const viewer = page.getByRole("dialog");
  await expect(viewer).toBeVisible();
  const first = await viewer.locator(".viewer__title").textContent();
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator(".viewer__title")).not.toHaveText(first ?? "");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});

test("ninguna página pide imágenes de assets/galeria fuera del archivo", async ({ page }) => {
  const hits: string[] = [];
  page.on("request", (r) => { if (r.url().includes("/assets/galeria/")) hits.push(r.url()); });
  for (const url of pages.filter((p) => p !== "galerias.html")) await page.goto(url);
  expect(hits).toEqual([]);
});

test.describe("movimiento reducido", () => {
  test.use({ reducedMotion: "reduce" });
  test("sin desplazamientos: titular, prendas, parallax y revelados quedan quietos", async ({ page }) => {
    await page.goto("index.html");
    await page.locator(".opening__arch").waitFor();
    const names = await page.evaluate(() => {
      const pick = (sel: string) => { const el = document.querySelector(sel); return el ? getComputedStyle(el).animationName : "missing"; };
      return {
        arch: pick(".opening__arch"),
        photo: pick(".opening__arch img"),
        visual: pick(".opening__visual"),
        trio: pick(".trio__item"),
        interlude: pick(".interlude__media")
      };
    });
    for (const [key, name] of Object.entries(names)) expect(["none", ""], key).toContain(name);
    // BlurText (React Bits) deja el titular como texto fijo, sin piezas animadas.
    await expect(page.locator(".opening__title")).toHaveText(/Tres prendas\.\s*Una generación\./);
    expect(await page.locator(".opening__title [aria-hidden=true]").count()).toBe(0);
    await page.getByRole("button", { name: "Índice" }).click();
    const anim = await page.locator(".index-sheet").evaluate((el) => getComputedStyle(el).animationName);
    expect(anim).not.toContain("sheet-up");
  });
});

test("las fotos editoriales cargan, tienen crédito y reservan su tamaño", async ({ page }) => {
  for (const url of ["index.html", "coleccion.html", "materiales.html", "comunidad.html", "identidad.html", "parches.html", "varsity.html", "transparencia.html"]) {
    await page.goto(url);
    const imgs = page.locator("main img");
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      if ((await img.getAttribute("src"))?.includes("/assets/galeria/")) continue;
      await expect(img, url).toHaveAttribute("width", /\d+/);
      await expect(img, url).toHaveAttribute("height", /\d+/);
    }
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    });
    const broken = await page.evaluate(() => [...document.querySelectorAll("main img")].filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0 && !(i as HTMLImageElement).src.includes("/assets/galeria/")).map((i) => (i as HTMLImageElement).src));
    expect(broken, url).toEqual([]);
  }
  await page.goto("transparencia.html");
  await expect(page.getByRole("heading", { name: "Créditos fotográficos" })).toBeVisible();
});

test("Proceso ya no existe: ningún enlace ni mención en la navegación", async ({ page }) => {
  for (const url of pages) {
    await page.goto(url);
    await expect(page.locator('a[href*="proceso"]'), url).toHaveCount(0);
  }
  await page.getByRole("button", { name: "Índice" }).click();
  await expect(page.getByRole("dialog", { name: "Índice del proyecto" })).not.toContainText("Proceso");
});

test("en móvil, la barra inferior lleva a las secciones y abre el índice", async ({ page }, info) => {
  test.skip(info.project.name !== "movil", "solo en el proyecto móvil");
  await page.goto("index.html");
  const bar = page.getByRole("navigation", { name: "Accesos rápidos" });
  await expect(bar).toBeVisible();
  await expect(bar.getByRole("link", { name: "Inicio" })).toHaveAttribute("aria-current", "page");
  for (const link of await bar.getByRole("link").all()) {
    const box = await link.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
  await bar.getByRole("button", { name: "Índice" }).click();
  await expect(page.getByRole("dialog", { name: "Índice del proyecto" })).toBeVisible();
  await page.keyboard.press("Escape");
  await bar.getByRole("link", { name: "Parches" }).click();
  await expect(page).toHaveURL(/parches\.html$/);
});

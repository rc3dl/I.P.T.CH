import { expect, test, type Page } from "@playwright/test";

/*
 * Regla del proyecto: las imágenes de assets/galeria/ no se abren ni se analizan.
 * Todas las pruebas bloquean esa carpeta antes de navegar.
 */
const pages = [
  "index.html", "index.html#coleccion", "index.html#polo", "index.html#varsity", "index.html#hoodie", "index.html#participar",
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
  const missing: string[] = [];
  page.on("response", (r) => { if (r.status() >= 400) missing.push(r.url()); });
  for (const url of pages) {
    await page.goto("about:blank");
    await page.goto(url);
    await expect(page.locator("h1"), url).toHaveCount(1);
    await expect(page.locator("main#contenido"), url).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `${url} desborda ${overflow}px`).toBeLessThanOrEqual(1);
  }
  expect(errors.get(page)).toEqual([]);
  expect(missing).toEqual([]);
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

test("Inicio presenta las tres prendas, firmadas, y abre cada ficha", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator(".escena")).toContainText("Cristhian");
  for (const id of ["polo", "varsity", "hoodie"]) await expect(page.locator(`.lamina3 a[href="#${id}"]`)).toHaveCount(1);
  await page.locator('.lamina3 a[href="#varsity"]').click();
  await expect(page).toHaveURL(/#varsity$/);
  await expect(page.locator("h1")).toHaveText("Varsity");
  await page.getByRole("button", { name: "Tu nombre" }).first().click();
  await expect(page.locator(".explica")).toContainText("cursiva");
});

test("el Polo también se da la vuelta y enseña su espalda", async ({ page }) => {
  await page.goto("index.html#polo");
  await page.getByRole("button", { name: "Darle la vuelta" }).click();
  await expect(page.locator(".apertura .giro")).toHaveClass(/vuelta/);
  await page.locator('[data-ficha="polo"] [data-lado="espalda"]').click();
  const espalda = page.locator('[data-render="polo"] img');
  await expect(espalda).toHaveAttribute("src", /polo-espalda\.webp$/);
  await expect.poll(() => espalda.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(805);
  await expect(page.locator(".explica")).toContainText("hombro derecho");
});

test("las direcciones anteriores abren la vista nueva", async ({ page }) => {
  for (const id of ["coleccion", "polo", "varsity", "hoodie"]) {
    await page.goto(`${id}.html`);
    await page.waitForURL(new RegExp(`index\\.html#${id}$`));
    await expect(page.locator("h1")).toHaveCount(1);
  }
});

test("la portada cambia de prenda y se puede pausar; la pausa se recuerda", async ({ page }) => {
  await page.goto("index.html");
  await page.locator('[data-elige="hoodie"]').click();
  await expect(page.locator('[data-elige="hoodie"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator(".paro").click();
  await expect(page.locator("body")).toHaveClass(/quieto/);
  await page.reload();
  await expect(page.locator("body")).toHaveClass(/quieto/);
});

test("si falta una imagen de la portada, la prenda se ve igual", async ({ page }) => {
  await page.route("**/vivo/decorado/manana-*", (r) => r.abort());
  await page.goto("index.html");
  await expect(page.locator(".escena.sin-gl .prenda.activa img").first()).toBeVisible();
  await page.locator('[data-elige="hoodie"]').click();
  await expect(page.locator('.prenda.activa[data-id="hoodie"]')).toBeVisible();
});

test("si el equipo descarta el lienzo de la portada, vuelve a dibujarse", async ({ page }) => {
  await page.goto("index.html");
  await page.locator(".calle.pintado").waitFor();
  await page.locator(".calle").evaluate((c: HTMLCanvasElement) => c.getContext("webgl")!.getExtension("WEBGL_lose_context")!.loseContext());
  await expect(page.locator(".espera")).toBeVisible();
  await expect(page.locator(".calle.pintado")).toHaveCount(1);
});

test("Participar avisa de que está cerrado y no ofrece votar ni proponer", async ({ page }) => {
  await page.goto("index.html#participar");
  await expect(page.locator("main")).toContainText("Abrirán cuando inicie el año escolar");
  await expect(page.locator("main form, main input")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Propuestas cerradas" })).toBeDisabled();
});

test("el configurador retirado redirige a la Varsity", async ({ page }) => {
  await page.goto("configurador.html");
  await expect(page.getByText("Esta función se retiró")).toBeVisible();
  await page.waitForURL(/#varsity$/, { timeout: 8000 });
});

test("Parches es una galería: 22 parches, filtros y detalle, sin configurador", async ({ page }) => {
  await page.goto("parches.html");
  await expect(page.locator(".patch-grid .patch-card")).toHaveCount(22);
  await expect(page.locator(".patch-grid svg")).toHaveCount(0);
  await page.getByRole("button", { name: /^Especialidades/ }).click();
  await expect(page.locator(".patch-grid .patch-art")).toHaveCount(12);
  await page.locator(".patch-grid").getByRole("button", { name: /Informática/ }).click();
  await expect(page.getByRole("complementary", { name: "Parche seleccionado" })).toContainText("Informática");
  await expect(page.locator(".patch-detail .patch-art")).toBeInViewport();
  await expect(page.locator('a[href*="configurador"]')).toHaveCount(0);
});

test("en Inicio, tocar una especialidad muestra su parche", async ({ page }) => {
  await page.goto("index.html");
  for (const name of ["Tecnología Mecánica", "Chapistería"]) {
    await page.locator(`[data-oficio="${name}"]`).click();
    const patch = page.locator(".mia img");
    await expect(patch).toHaveAttribute("alt", `Parche propuesto de ${name}`);
    await expect.poll(() => patch.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  }
});

test("Comunidad fija el grado en 12° y tiene las propuestas cerradas", async ({ page }) => {
  await page.goto("comunidad.html");
  await expect(page.getByTestId("community-grade")).toHaveText(/12°/);
  await expect(page.locator("select")).toHaveCount(0);
  const group = page.getByLabel(/Grupo o sección/i);
  await expect(group).toBeDisabled();
  await expect(page.getByRole("button", { name: "Propuestas cerradas" })).toBeDisabled();
  await expect(page.getByText("No publicada")).toBeVisible();
});

test("el índice del sitio se abre, lista todas las secciones y se cierra con Escape", async ({ page }) => {
  await page.goto("materiales.html");
  await page.getByRole("button", { name: "Índice" }).click();
  const sheet = page.getByRole("dialog", { name: "Índice del proyecto" });
  await expect(sheet).toBeVisible();
  // Inicio + 13 páginas.
  await expect(sheet.locator("a")).toHaveCount(14);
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
  test("nada se mueve solo en la portada", async ({ page }) => {
    await page.goto("index.html");
    await page.locator(".lamina3").first().waitFor();
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
    expect(running).toBe(0);
  });
  test("el índice de las páginas interiores aparece sin deslizarse", async ({ page }) => {
    await page.goto("materiales.html");
    await page.getByRole("button", { name: "Índice" }).click();
    const anim = await page.locator(".index-sheet").evaluate((el) => getComputedStyle(el).animationName);
    expect(anim).not.toContain("sheet-up");
  });
});

test("las imágenes cargan y reservan su tamaño", async ({ page }) => {
  for (const url of ["index.html", "materiales.html", "comunidad.html", "identidad.html", "parches.html", "transparencia.html"]) {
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
  await expect(page.getByRole("heading", { name: "Qué son las imágenes" })).toBeVisible();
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
  const sheet = page.getByRole("dialog", { name: "Índice" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("link", { name: /^Parches/ }).click();
  await expect(page).toHaveURL(/parches\.html$/);
  await page.getByRole("navigation", { name: "Accesos rápidos" }).getByRole("link", { name: "Participar" }).click();
  await expect(page.locator("h1")).toHaveText("Participar");
});

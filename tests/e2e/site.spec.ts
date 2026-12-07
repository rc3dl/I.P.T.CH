import { expect, test } from "@playwright/test";

test("main catalogue and product sections render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /THREE PIECES/i })).toBeVisible();
  await expect(page.locator("#polo")).toBeVisible();
  await expect(page.locator("#varsity")).toBeVisible();
  await expect(page.locator("#hoodie")).toBeVisible();
  await expect(page.getByRole("link", { name: /ARCHIVO DE GALERÍAS/i })).toHaveAttribute("href", "galerias.html");
});

test("historical gallery remains accessible at its original multipage URL", async ({ page }) => {
  await page.goto("galerias.html");
  await expect(page).toHaveTitle(/Galerías · IPTCH/);
  await expect(page.locator("body")).not.toBeEmpty();
});

test("the personal and academic catalogues show only pending placeholders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Elegir parche personal/i })).toHaveCount(10);
  await expect(page.getByRole("button", { name: /Elegir emblema académico/i })).toHaveCount(9);
  await expect(page.getByText("PLACEHOLDER").first()).toBeVisible();
});

test("selections and name stay synchronized with the configurator and My Kit", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Elegir parche personal 03" }).click();
  await page.getByRole("button", { name: "Elegir emblema académico 02" }).click();
  await page.locator("#student-name").fill("ANA IPTCH");
  await page.locator("#mi-kit").scrollIntoViewIfNeeded();
  await expect(page.locator("#mi-kit")).toContainText("ANA IPTCH");
  await expect(page.locator("#mi-kit")).toContainText("Parche 03");
  await expect(page.locator("#mi-kit")).toContainText("Emblema 02");
  await page.reload();
  await expect(page.locator("#student-name")).toHaveValue("ANA IPTCH");
  await expect(page.getByRole("button", { name: "Elegir parche personal 03" })).toHaveAttribute("aria-pressed", "true");
  await page.locator("#personaliza").getByRole("tab", { name: "BACK" }).click();
  await expect(page.locator("#personaliza").getByRole("img", { name: /Fotografía de referencia Varsity posterior/i })).toBeVisible();
  await expect(page.locator("#mi-kit")).toContainText("Parche 03");
});

test("responsive layout fits narrow mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Abrir menú" })).toBeVisible();
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("navigation", { name: "Navegación móvil" })).toBeVisible();
  await expect(page.locator("body")).toHaveJSProperty("scrollWidth", await page.evaluate(() => document.documentElement.clientWidth));
});
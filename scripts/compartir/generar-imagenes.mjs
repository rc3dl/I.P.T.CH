/**
 * Genera las imágenes de vista previa (1200 × 630) de assets/compartir/.
 * Uso: node scripts/compartir/generar-imagenes.mjs
 * Si Playwright no tiene su navegador: CHROMIUM=/ruta/a/chromium node scripts/...
 * La foto entra completa, sin recortes ni retoques.
 */
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const cards = [
  { file: "inicio", photo: "varsity-frente-espalda-b-1312", title: "Promoción<em>2027</em>", text: "Polo, Varsity y Hoodie" },
  { file: "polo", photo: "polo-de-pie-1199", title: "Polo<em>IPTCH</em>", text: "Promoción 2027" },
  { file: "varsity", photo: "varsity-frente-espalda-1312", title: "Varsity<em>Jacket</em>", text: "Promoción 2027" },
  { file: "hoodie", photo: "hoodie-pareja-1199", title: "Hoodie<em>IPTCH</em>", text: "Promoción 2027" }
];

const aleo = (await readFile("public/vivo/fuentes/aleo.woff2")).toString("base64");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const card of cards) {
  const photo = (await readFile(`assets/modelos/${card.photo}.webp`)).toString("base64");
  await page.setContent(`<!doctype html><html lang="es"><meta charset="utf-8">
    <style>
      @font-face{font-family:Aleo;font-weight:100 900;src:url(data:font/woff2;base64,${aleo})}
      *{margin:0;box-sizing:border-box}
      body{width:1200px;height:630px;display:flex;background:repeating-linear-gradient(97deg,#0B7A52 0 5%,#0a6a47 9%,#0B7A52 14%,#0f8259 17%,#0B7A52 21%);color:#fff;font-family:Aleo,Georgia,serif}
      div{flex:1;padding:56px 24px 52px 56px;display:flex;flex-direction:column}
      .brand{font-size:30px;font-weight:900}
      h1{margin-top:auto;font-size:92px;line-height:.98;font-weight:900;letter-spacing:-.02em}
      em{display:block;font-style:normal;color:#F8CE0E}
      .text{margin-top:24px;font-size:34px}
      .note{margin-top:auto;font-size:22px;color:#E4F0E9}
      img{height:630px;width:auto;display:block}
    </style>
    <div><p class="brand">IPTCH</p><h1>${card.title}</h1><p class="text">${card.text}</p><p class="note">Propuesta de diseño con modelos digitales</p></div>
    <img src="data:image/webp;base64,${photo}" alt="">`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `assets/compartir/${card.file}.jpg`, type: "jpeg", quality: 84 });
}
await browser.close();

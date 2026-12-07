import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";

const output="artifacts/screenshots";
const viewports=[
 {name:"1440-desktop",width:1440,height:1000},
 {name:"1280-laptop",width:1280,height:900},
 {name:"768-tablet",width:768,height:1024},
 {name:"390-mobile",width:390,height:844},
 {name:"360-mobile-small",width:360,height:800}
];

test("Material Lab presents nine selectable textile references",async({page})=>{
 await page.goto("/");
 const section=page.locator("#materiales");
 await section.scrollIntoViewIfNeeded();
 await expect(section.locator(".material-swatch")).toHaveCount(9);
 await section.getByRole("button",{name:/Seleccionar material French Terry/i}).click();
 await expect(section.locator(".material-feature-topline")).toContainText("02");
 await expect(section.locator(".material-feature-caption h3")).toHaveText("French Terry");
});

test("the five manufacturing stages use clearly labelled visual references",async({page})=>{
 await page.goto("/");
 const process=page.locator("#proceso");
 await process.scrollIntoViewIfNeeded();
 await expect(process.locator(".process-step-visual")).toHaveCount(5);
 await expect(process.locator(".process-visual-note")).toContainText("NO SON REGISTROS");
});

test("the three supplied student lookbook photos are published and load",async({page})=>{
 await page.goto("/");
 for(const [id,file] of [["polo","modelos_polo.png"],["varsity","modelos_varsity.png"],["hoodie","modelos_hoodie.png"]]){
  const photo=page.locator('[data-lookbook="'+id+'"] img');
  await expect(photo).toBeVisible();
  await photo.scrollIntoViewIfNeeded();
  await expect(photo).toHaveAttribute("src",new RegExp(file.replace(".","\\.")));
  await expect.poll(()=>photo.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
 }
});

test("responsive visual evidence at five viewport sizes",async({page})=>{
 test.setTimeout(90000);
 mkdirSync(output,{recursive:true});
 for(const size of viewports){
  await page.setViewportSize({width:size.width,height:size.height});
  await page.goto("/");
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator(".hero-section")).toBeVisible();
  await page.waitForFunction(()=>document.querySelector(".hero-section")?.getAttribute("data-hero-ready")==="true",{timeout:7000});
  await page.locator(".hero-section").screenshot({path:output+"/"+size.name+"-hero.jpg",type:"jpeg",quality:82});
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.goto("/");
 await page.evaluate(()=>document.fonts.ready);
 const sections=[
  ["#coleccion","collection"],[".product-varsity","varsity"],[".product-hoodie","hoodie"],
  ["#materiales","material-lab"],["#identidad","identity"],["#parches","patches"],
  ["#personaliza","configurator"],["#mi-kit","my-kit"],["#proceso","process"],[".site-footer","footer"]
 ];
 for(const [selector,name] of sections){
  const el=page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await expect(el).toBeVisible();
  if(selector==="#identidad"){
   await expect(el.locator(".identity-mark")).toHaveCount(3);
   await expect(el.locator(".identity-art > img")).toBeVisible();
  }
  await page.waitForTimeout(750);
  await el.screenshot({path:output+"/1440-"+name+".jpg",type:"jpeg",quality:82});
 }
});

test("photo configurator preserves selected patches across front, back and detail views",async({page})=>{
 await page.goto("/");
 const config=page.locator("#personaliza");
 await config.scrollIntoViewIfNeeded();
 await expect(config.getByRole("img",{name:/Fotografía de referencia Varsity frontal/i})).toBeVisible();
 await page.getByRole("button",{name:"Elegir parche personal 03"}).click();
 await page.getByRole("button",{name:"Elegir emblema académico 02"}).click();
 await page.locator("#student-name").fill("ANA IPTCH");
 await expect(config.locator(".field-hint")).toContainText("ANA IPTCH");
 await expect(config.locator(".varsity-patch-academic")).toContainText("02");
 await expect(config.locator(".varsity-patch-personal")).toContainText("03");
 await config.screenshot({path:output+"/1440-configurator-front-selected.jpg",type:"jpeg",quality:84});
 const myKit=page.locator("#mi-kit");
 await myKit.scrollIntoViewIfNeeded();
 await myKit.screenshot({path:output+"/1440-my-kit-customized.jpg",type:"jpeg",quality:84});
 await config.scrollIntoViewIfNeeded();
 await config.getByRole("tab",{name:"BACK"}).click();
 await expect(config.getByRole("img",{name:/Fotografía de referencia Varsity posterior/i})).toBeVisible();
 await expect(config.locator(".varsity-institutional-layer")).toHaveCount(0);
 await expect(config.locator(".varsity-patch-academic")).toContainText("02");
 await expect(config.locator(".varsity-patch-personal")).toContainText("03");
 await config.screenshot({path:output+"/1440-configurator-back-selected.jpg",type:"jpeg",quality:84});
 await config.getByRole("tab",{name:"SLEEVE DETAILS"}).click();
 await expect(config.getByRole("img",{name:/Collage fotográfico con detalles/i})).toBeVisible();
 await config.screenshot({path:output+"/1440-configurator-sleeve-details.jpg",type:"jpeg",quality:84});
 await config.getByRole("button",{name:"Ampliar fotografía de Varsity"}).click();
 await expect(page.getByRole("dialog")).toBeVisible();
 await page.getByRole("dialog").screenshot({path:output+"/1440-configurator-zoom.jpg",type:"jpeg",quality:84});
 await page.getByRole("button",{name:"Cerrar"}).click();
 await page.reload();
 await expect(page.locator("#student-name")).toHaveValue("ANA IPTCH");
 await expect(page.getByRole("button",{name:"Elegir parche personal 03"})).toHaveAttribute("aria-pressed","true");
});

test("reduced motion disables cinematic entrance sequencing",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/");
 await expect(page.locator(".hero-section")).toHaveAttribute("data-motion","reduced");
 await expect(page.locator(".hero-section")).toHaveAttribute("data-hero-ready","true");
 await expect(page.locator(".hero-brand-word")).toBeVisible();
});

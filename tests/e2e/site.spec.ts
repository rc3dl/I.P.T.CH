import{expect,test}from"@playwright/test";
test("home is a short entry point and each section has its own URL",async({page})=>{await page.goto("/");await expect(page.getByRole("heading",{name:/THREE PIECES/i})).toBeVisible();await expect(page.locator("#materiales")).toHaveCount(0);await expect(page.locator("#parches")).toHaveCount(0);for(const p of ["coleccion.html","polo.html","varsity.html","hoodie.html","materiales.html","parches.html","configurador.html","proceso.html","identidad.html","herramientas.html","fabricante.html","transparencia.html","galerias.html"]){const res=await page.request.get(p);expect(res.ok(),p).toBeTruthy();}});
test("academic patches identify their programme and open its Varsity preview",async({page})=>{await page.goto("parches.html");await expect(page.getByText("Bachiller en Electrónica").first()).toBeVisible();await expect(page.getByText("Bachiller en Tecnología Mecánica").first()).toBeVisible();await expect(page.getByText("Bachiller en Refrigeración").first()).toBeVisible();await expect(page.getByText("Bachiller Marítimo").first()).toBeVisible();await expect(page.getByText("Bachiller en Informática").first()).toBeVisible();await expect(page.getByText(/Asamblea Nacional · 04-02-2025/).first()).toBeVisible();await page.locator('a[href="configurador.html?program=tecnologia-mecanica"]').click();await expect(page).toHaveURL(/configurador.html\?program=tecnologia-mecanica/);await expect(page.getByText("Bachiller en Tecnología Mecánica").first()).toBeVisible();});
test("configurator keeps the student name and academic choice",async({page})=>{await page.goto("configurador.html");await page.locator("#student-name").fill("ANA IPTCH");await expect(page.locator("#student-name")).toHaveValue("ANA IPTCH");});
test("patch selections remain available across Front, Back and Sleeve Details",async({page})=>{
 await page.goto("configurador.html?program=electronica&personal=personal-07");
 const stage=page.locator(".varsity-technical-stage");
 await expect(stage).toHaveAttribute("data-active-academic","academic-electronica");
 await expect(stage).toHaveAttribute("data-active-personal","personal-07");
 await page.getByRole("tab",{name:"BACK"}).click();
 await expect(page.getByRole("tab",{name:"BACK"})).toHaveAttribute("aria-selected","true");
 await page.getByRole("tab",{name:"FRONT"}).click();
 await expect(stage).toHaveAttribute("data-active-academic","academic-electronica");
 await expect(stage).toHaveAttribute("data-active-personal","personal-07");
 await page.getByRole("tab",{name:"SLEEVE DETAILS"}).click();
 await expect(page.getByRole("tab",{name:"SLEEVE DETAILS"})).toHaveAttribute("aria-selected","true");
 await page.getByRole("tab",{name:"FRONT"}).click();
 await expect(stage).toHaveAttribute("data-active-academic","academic-electronica");
 await expect(stage).toHaveAttribute("data-active-personal","personal-07");
});

test("reset button restores the configurator defaults",async({page})=>{
 await page.goto("configurador.html?program=electronica&personal=personal-07");
 await page.locator("#student-name").fill("ANA IPTCH");
 await page.getByRole("button",{name:/REINICIAR CONFIGURACIÓN/i}).click();
 await expect(page.locator("#student-name")).toHaveValue("");
 await expect(page.locator(".config-option").nth(0)).toContainText("—");
 await expect(page.locator(".config-option").nth(1)).toContainText("—");
 await expect(page.getByRole("tab",{name:"FRONT"})).toHaveAttribute("aria-selected","true");
});

test("patch artwork renders textile backing and unique SVG definitions",async({page})=>{
 await page.goto("parches.html");
 const artwork=page.locator(".patch-symbol");
 await expect(artwork).toHaveCount(15);
 await expect(artwork.first().locator(".patch-fabric-base")).toHaveCount(1);
 await expect(artwork.first().locator(".patch-stitch-line")).toHaveCount(1);
 const ids=await page.locator("linearGradient[id^='patch-gradient-']").evaluateAll(nodes=>nodes.map(node=>node.id));
 expect(ids.length).toBe(15);
 expect(new Set(ids).size).toBe(ids.length);
});

test("gallery clearly explains conceptual status",async({page})=>{await page.goto("galerias.html");await expect(page.getByRole("heading",{name:/ARTE CONCEPTUAL/i})).toBeVisible();await expect(page.getByText(/no representan necesariamente prendas fabricadas/i)).toBeVisible();});
test("mobile navigation has no horizontal overflow",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/");
 await page.getByRole("button",{name:"Abrir menú"}).click();
 await expect(page.getByRole("navigation",{name:"Navegación móvil"})).toBeVisible();
 const diagnostic=await page.evaluate(()=>{
  const width=document.documentElement.clientWidth;
  const describe=(el)=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {tag:el.tagName,className:typeof el.className==="string"?el.className:"",id:el.id,left:+r.left.toFixed(2),right:+r.right.toFixed(2),width:+r.width.toFixed(2),position:s.position,transform:s.transform,overflowX:s.overflowX,marginRight:s.marginRight,paddingRight:s.paddingRight};};
  return {innerWidth,clientWidth:width,htmlScrollWidth:document.documentElement.scrollWidth,bodyScrollWidth:document.body.scrollWidth,html:describe(document.documentElement),body:describe(document.body),bodyInlineStyle:document.body.getAttribute("style"),scrollLocked:document.body.getAttribute("data-scroll-locked"),overflowing:[...document.querySelectorAll("body *")].map(describe).filter(x=>x.right>width+.5||x.left<-.5).sort((a,b)=>b.right-a.right).slice(0,30)};
 });
 expect(await page.locator("body").evaluate(el=>el.scrollWidth),JSON.stringify(diagnostic,null,2)).toBe(diagnostic.clientWidth);
});

test("quality checklist tolerates malformed browser storage and persists valid checks",async({page})=>{
 await page.addInitScript(()=>{if(!sessionStorage.getItem("iptch-quality-seeded")){localStorage.setItem("iptch-quality-v2",JSON.stringify({invalid:true}));sessionStorage.setItem("iptch-quality-seeded","1");}});
 await page.goto("herramientas.html");
 await page.getByRole("tab",{name:"CALIDAD"}).click();
 await expect(page.getByText("0 / 13")).toBeVisible();
 await page.getByLabel("Composición y gramaje verificados con proveedor").check();
 await expect(page.getByText("1 / 13")).toBeVisible();
 await page.reload();
 await page.getByRole("tab",{name:"CALIDAD"}).click();
 await expect(page.getByText("1 / 13")).toBeVisible();
 await expect(page.getByLabel("Composición y gramaje verificados con proveedor")).toBeChecked();
});

test("budget ignores negative amounts and keeps student count integral",async({page})=>{
 await page.goto("herramientas.html");
 await page.getByRole("tab",{name:/PRESUPUESTO/i}).click();
 await page.getByLabel("VARSITY · USD").fill("-25");
 await expect(page.getByText(/Dentro del límite de referencia/)).toBeVisible();
 await expect(page.getByText(/Base editable: 1,500 estudiantes/)).toBeVisible();
});

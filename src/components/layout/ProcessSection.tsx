import { useRef } from "react";
import { ClipboardCheck, Factory, Layers3, Ruler, Scissors } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetUrl } from "../../data/products";

gsap.registerPlugin(ScrollTrigger,useGSAP);
const steps=[
 {no:"01",title:"TEXTILE",detail:"Solicitar swatches identificados; comprobar fibra, GSM, color, tacto y encogimiento.",image:"material-lab/01-pique-forest-green.avif",alt:"Referencia visual de tejido piqué verde oscuro",visualLabel:"VISUAL TEXTILE REFERENCE",icon:Layers3},
 {no:"02",title:"PATTERN",detail:"Cerrar tabla de medidas, holguras, tallas, paneles y tolerancias antes del corte.",image:"site_image_002.webp",alt:"Vistas frontal y posterior del diseño Varsity como referencia de silueta",visualLabel:"GARMENT SHAPE / DESIGN REFERENCE",icon:Ruler},
 {no:"03",title:"DECORATION",detail:"Digitalizar bordados y aprobar muestras de Chenille, Tackle Twill, impresión y parches.",image:"material-lab/05-chenille-green-gold-cream.png",alt:"Referencia visual de aplicación Chenille verde, crema y dorado",visualLabel:"DECORATION / VISUAL REFERENCE",icon:Scissors},
 {no:"04",title:"ASSEMBLY",detail:"Confeccionar paneles, mangas, rib, bolsillos, capucha, forro y accesorios.",image:"modelos_varsity.png",alt:"Estudiantes vistiendo la Varsity IPTCH como referencia de prenda terminada",visualLabel:"GARMENT IN USE / VISUAL REFERENCE",icon:Factory},
 {no:"05",title:"QUALITY",detail:"Medir, inspeccionar costuras y decoraciones y repetir controles después del lavado.",image:"material-lab/09-gold-laurel-embroidery.webp",alt:"Detalle de bordado de laurel dorado para inspección visual",visualLabel:"STITCH DETAIL / NOT A TEST RESULT",icon:ClipboardCheck}
];
export function ProcessSection(){
 const root=useRef<HTMLElement>(null);
 useGSAP(()=>{
  const items=gsap.utils.toArray<HTMLElement>(".process-step");
  gsap.fromTo(items,{y:36,autoAlpha:.35},{y:0,autoAlpha:1,stagger:.1,ease:"power2.out",scrollTrigger:{trigger:".process-steps",start:"top 80%",end:"bottom 65%",scrub:.6}});
  gsap.fromTo(".process-line-progress",{scaleX:0},{scaleX:1,transformOrigin:"left center",ease:"none",scrollTrigger:{trigger:".process-steps",start:"top 75%",end:"bottom 48%",scrub:.5}});
 },{scope:root});
 return <section className="process-section section-pad" id="proceso" ref={root}>
  <div className="section-intro"><div><p className="eyebrow">07 / FROM CONCEPT TO GARMENT</p><h2>THE MAKING<br/><em>PROCESS.</em></h2></div><p>TEXTILE → PATTERN → DECORATION → ASSEMBLY → QUALITY</p></div>
  <div className="process-timeline"><div className="process-line" aria-hidden="true"><span className="process-line-progress"/></div><div className="process-steps">{steps.map(step=>{const Icon=step.icon;return <article className="process-step" key={step.no}><span className="mono">{step.no}</span><figure className="process-step-visual"><img src={assetUrl(step.image)} alt={step.alt} loading="lazy" decoding="async"/><figcaption>{step.visualLabel}</figcaption></figure><Icon size={24}/><h3>{step.title}</h3><details><summary>EXPAND</summary><p>{step.detail}</p></details></article>;})}</div></div>
  <p className="process-visual-note mono">IMÁGENES DE REFERENCIA DEL DISEÑO · NO SON REGISTROS DE FABRICACIÓN NI RESULTADOS DE ENSAYO</p>
  <div className="quality-gate"><span className="eyebrow">QUALITY GATE / BEFORE BULK PRODUCTION</span><h3>NO MASS PRODUCTION WITHOUT A PHYSICAL APPROVAL.</h3>
   <div className="quality-categories">
    <details><summary>MATERIALS <span>01</span></summary><p>Comprobar composición declarada, GSM, color, encogimiento y recuperación del rib. Solicitar ficha del proveedor y muestra identificada para cada tejido.</p></details>
    <details><summary>CONSTRUCTION <span>02</span></summary><p>Revisar medidas, tolerancias, resistencia de costuras, refuerzos de bolsillos, uniones de mangas, fijación de broches, forro y acabados interiores.</p></details>
    <details><summary>TESTING <span>03</span></summary><p>Evaluar solidez al lavado y al frote, pilling, resistencia de costuras, adherencia de aplicaciones y cambios dimensionales después del lavado.</p><div className="iso-row"><span>ISO 5077</span><span>ISO 105-C06</span><span>ISO 12945-2</span><span>ISO 13934-1*</span></div><small>* ISO 13934-1 aplica a tejidos de calada cuando corresponda. Son métodos de ensayo de referencia, no certificaciones obtenidas.</small></details>
    <details><summary>APPROVAL <span>04</span></summary><p>La muestra maestra debe quedar firmada y documentada. Ninguna fotografía de referencia, render ni ficha preliminar reemplaza la aprobación física final.</p></details>
   </div>
  </div>
 </section>;
}

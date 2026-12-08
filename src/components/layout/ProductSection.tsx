import { useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUpRight, ChevronDown, Maximize2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products, assetUrl, type Product, type ProductView } from "../../data/products";
import { usePersonalizationStore } from "../../stores/personalization-store";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ProductImageDialog({src,alt}:{src:string;alt:string}) {
 return <Dialog.Root><Dialog.Trigger asChild><button className="zoom-image-button" aria-label={"Ampliar "+alt}><Maximize2 size={15}/></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="radix-overlay"/><Dialog.Content className="image-dialog"><Dialog.Close className="dialog-close" aria-label="Cerrar">×</Dialog.Close><Dialog.Title className="sr-only">{alt}</Dialog.Title><img src={src} alt={alt}/><Dialog.Description className="mono tiny">DISEÑO CONCEPTUAL · REFERENCIA VISUAL</Dialog.Description></Dialog.Content></Dialog.Portal></Dialog.Root>;
}

export function ProductDetail({product}:{product:Product}) {
 const varsity=product.id==="varsity";
 const sharedView=usePersonalizationStore(s=>s.activeView);
 const setSharedView=usePersonalizationStore(s=>s.setActiveView);
 const [localView,setLocalView]=useState<ProductView>("front");
 const view=varsity?sharedView:localView;
 const setView=(v:string)=>varsity?setSharedView(v as ProductView):setLocalView(v as ProductView);
 const src=view==="front"?product.front:view==="back"?product.back:product.detail;
 const alt=product.name+(view==="front"?" · frente":view==="back"?" · espalda":" · detalle de diseño");
 return <motion.article className={"product-editorial product-"+product.id} id={product.id} data-product-story={product.id} layout initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.55}}>
  <div className="product-index-line"><span className="mono">MODEL {product.number}</span><span className="product-category">{product.englishName}</span></div>
  <div className="product-editorial-grid">
   <div className="product-copy"><p className="eyebrow">{product.material}</p><h2>{product.name.split(" ")[0]}<br/><em>{product.id==="varsity"?"Chaqueta":product.id==="hoodie"?"Sudadera":"Jaguar"}</em></h2><h3>{product.tagline}</h3><p className="product-description">{product.summary}</p>
    <div className="product-use-note"><span>USO PREVISTO</span><p>{product.intendedUse}</p></div>
    <div className="spec-strip">{product.specifications.map(sp=><div className="spec-item" key={sp.label}><span>{sp.label}</span><strong>{sp.value}</strong>{sp.note&&<small>{sp.note}</small>}</div>)}</div>
    <Accordion.Root type="single" collapsible className="spec-accordion"><Accordion.Item value="tech"><Accordion.Header><Accordion.Trigger className="accordion-trigger">FICHA TÉCNICA <ChevronDown size={16}/></Accordion.Trigger></Accordion.Header><Accordion.Content className="accordion-content">
      <div className="product-feature-detail">{product.features.map((f,i)=><p key={f}><b>0{i+1}</b>{f}</p>)}</div>
      {product.construction.map(row=><div className="construction-row" key={row.label}><b>{row.label}</b><span>{row.value}</span></div>)}
      <p className="tech-note">Objetivos de desarrollo para cotización. Materiales, composición, gramaje y acabados requieren ficha verificable y muestra física aprobada.</p>
    </Accordion.Content></Accordion.Item></Accordion.Root>
    <div className="product-status"><span>REFERENCIA DE DISEÑO</span><span>MATERIALES · VALIDACIÓN PENDIENTE</span></div>
    {varsity&&<a className="text-arrow" href="configurador.html">PERSONALIZA ESTA PRENDA <ArrowUpRight size={15}/></a>}
   </div>
   <div className="product-viewer"><div className="viewer-topline"><span>IPTCH / ESTUDIO DE PRENDA</span><span>{product.number} — 2027</span></div>
    <Tabs.Root value={view} onValueChange={setView} className="product-tabs"><Tabs.List className="tab-list" aria-label={"Vistas de "+product.name}><Tabs.Trigger value="front">FRENTE</Tabs.Trigger><Tabs.Trigger value="back">ESPALDA</Tabs.Trigger><Tabs.Trigger value="detail">REFERENCIA</Tabs.Trigger></Tabs.List>
     <div className="product-figure"><AnimatePresence mode="wait"><motion.div className="product-figure-stage" key={view} initial={{opacity:0,clipPath:"inset(0 0 100% 0)",scale:1.025}} animate={{opacity:1,clipPath:"inset(0 0 0% 0)",scale:1}} exit={{opacity:0,clipPath:"inset(0 0 0 100%)",scale:.99}} transition={{duration:.42,ease:[.22,1,.36,1]}}><img src={assetUrl(src)} alt={alt} loading="lazy" decoding="async"/>{view==="detail"&&<span className="concept-image-tag">{product.detailNote}</span>}</motion.div></AnimatePresence><ProductImageDialog src={assetUrl(src)} alt={alt}/></div>
    </Tabs.Root><div className="viewer-caption"><span className="mono">REFERENCIA DE DISEÑO / 2027</span><span>0{view==="front"?1:view==="back"?2:3} / 03</span></div>
   </div>
  </div>
  <figure className="product-lookbook" data-lookbook={product.id}>
   <div className="product-lookbook-image">
    <img src={assetUrl(product.lookbook)} alt={"Estudiantes vistiendo " + product.name + " de la Promoción 2027"} loading="lazy" decoding="async"/>
    <ProductImageDialog src={assetUrl(product.lookbook)} alt={"Lookbook en uso · " + product.name}/>
   </div>
   <figcaption>
    <span className="mono">IPTCH / IMAGEN CONCEPTUAL</span>
    <strong>{product.name}</strong>
    <small>Visualización conceptual · Promoción 2027</small>
   </figcaption>
  </figure>
 </motion.article>;
}

export function ProductSections() {
 const root=useRef<HTMLElement>(null);
 useGSAP(()=>{
  const media=gsap.matchMedia();
  media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{
   gsap.utils.toArray<HTMLElement>("[data-product-story]").forEach(panel=>{
    const visual=panel.querySelector(".product-figure-stage");
    const copy=panel.querySelector(".product-copy");
    if(visual)gsap.fromTo(visual,{clipPath:"inset(12% 0 0 0)",y:46,scale:1.035},{clipPath:"inset(0% 0 0 0)",y:0,scale:1,ease:"none",scrollTrigger:{trigger:panel,start:"top 78%",end:"top 28%",scrub:.7}});
    if(copy)gsap.fromTo(copy,{y:26,autoAlpha:.55},{y:0,autoAlpha:1,ease:"none",scrollTrigger:{trigger:panel,start:"top 72%",end:"top 30%",scrub:.55}});
   });
  });
  media.add("(prefers-reduced-motion: no-preference)",()=>gsap.fromTo(".collection-index-card",{y:28,autoAlpha:.35},{y:0,autoAlpha:1,stagger:.1,ease:"power2.out",scrollTrigger:{trigger:".collection-index",start:"top 82%",end:"bottom 65%",scrub:.6}}));
  return ()=>media.revert();
 },{scope:root});
 return <section className="collection-section section-pad" id="coleccion" ref={root}>
  <div className="section-intro"><div><p className="eyebrow">01 / THE COLLECTION</p><h2>TRES PRENDAS.<br/><em>UNA IDENTIDAD.</em></h2></div><p>01 POLO · 02 VARSITY · 03 HOODIE</p></div>
  <div className="collection-index">{products.map(p=><a className="collection-index-card" href={"#"+p.id} key={p.id}><div className="collection-index-image"><img src={assetUrl(p.image)} alt={p.name+" · referencia de diseño"} loading="lazy" decoding="async"/><span className="mono">0{p.number}</span></div><div className="collection-index-copy"><div><small>{p.englishName}</small><h3>{p.name}</h3></div><ArrowUpRight size={18}/></div></a>)}</div>
  <div className="product-list">{products.map(p=><ProductDetail key={p.id} product={p}/>)}</div>
 </section>;
}

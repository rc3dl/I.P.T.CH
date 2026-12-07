import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetUrl } from "../../data/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type MaterialReference={code:string;name:string;family:string;application:string;target:string;composition:string;image:string;position?:string;sources:{label:string;url:string}[]};
const materials:MaterialReference[]=[
 {code:"01",name:"Piqué",family:"POLO / KNIT",application:"Cuerpo verde del Polo",target:"200–220 GSM · objetivo",composition:"Algodón o mezcla por validar",image:"site_image_003.webp",sources:[{label:"Piqué blanco · Texturas del Mundo",url:"https://www.texturasdelmundo.cl/cdn/shop/files/preview_images/c54e6c22a00d432a9e03451a97db190e.thumbnail.0000000000.jpg?v=1711647277&width=1946"},{label:"Piqué verde · Possen",url:"https://www.possen.com/cdn/shop/products/f-SH00186.jpg?v=1636707933"}]},
 {code:"02",name:"French Terry",family:"HOODIE / LOOPBACK",application:"Cuerpo y exterior de capucha",target:"Comparar 260 / 280 / 300 GSM",composition:"80% algodón / 20% poliéster · propuesta",image:"site_image_004.webp",sources:[{label:"French Terry verde · referencia anunciada 360 GSM",url:"https://image.made-in-china.com/2f0j00CqRoEfTkHvcd/Textile-Fabric-Wholesale-360-GSM-100-Cotton-Double-Sided-Terry-Fabric-Acid-Wash-French-Terry-Fabrics-Net-for-Clothing.jpg"},{label:"French Terry crema · Jakub Wendler",url:"https://jakubwendler.com.pl/_next/image?q=75&url=%2Fproducts%2FDRESOWKA4.webp&w=3840"},{label:"Interior loopback · Amstii",url:"https://sklep.amstii.pl/wp-content/uploads/2023/10/petelka-ciemny-popiel-melanz-lewa2.jpg"}]},
 {code:"03",name:"Melton-look",family:"VARSITY / BODY",application:"Cuerpo verde oscuro de Varsity",target:"320–360 GSM · objetivo",composition:"Poliéster como opción principal a cotizar",image:"site_image_010.webp",position:"50% 32%",sources:[{label:"Hunter Green Melton · Samson Historical",url:"https://www.samsonhistorical.ca/cdn/shop/files/HunterGreenMelton_5000x.jpg?v=1741644303"}]},
 {code:"04",name:"Cotton Twill",family:"VARSITY / SLEEVES",application:"Paneles textiles crema",target:"240–280 GSM · objetivo",composition:"Mezcla por confirmar",image:"site_image_010.webp",position:"8% 46%",sources:[{label:"Cotton Twill crema · Nationwide Fabric",url:"https://nationwidefabric.com/cdn/shop/products/CottonTwillCream_1024x1024.jpg?v=1628097796"}]},
 {code:"05",name:"Chenille",family:"VARSITY / LETTER",application:"I gótica frontal elevada",target:"Altura y densidad por aprobar",composition:"Hilo y base por especificar",image:"galeria/v02-varsity-inicial-gotica-en-chenille.webp",sources:[{label:"Parche Chenille · Signature Patches",url:"https://my.signaturepatches.com/chenille-patch/chenille-patch.jpg?w=1200"}]},
 {code:"06",name:"Tackle Twill",family:"VARSITY / APPLIQUÉ",application:"CLASS OF 27 y espalda",target:"Capas y contornos por validar",composition:"Aplicación textil multicapa",image:"galeria/r08-detalle-class-of-27-con-dos-laureles.webp",sources:[{label:"Tackle Twill · PatchKraze",url:"https://patchkraze.com/cdn/shop/files/custom_tackle_twill_main_1774617219137.jpg?v=1774624330"}]},
 {code:"07",name:"Rib 2×2",family:"VARSITY / TRIM",application:"Cuello, puños y cintura",target:"Franjas tricolor uniformes",composition:"Elasticidad y recuperación por validar",image:"site_image_010.webp",position:"50% 5%",sources:[{label:"Rib kaki, blanco y oro · Rascol",url:"https://www.rascol.com/36423-thickbox_default/bord-cote-poignets-et-taille-kaki-rayures-blanches-et-or.jpg"}]},
 {code:"08",name:"Single Jersey",family:"HOODIE / LINING",application:"Solo interior dorado de capucha",target:"160–190 GSM · objetivo",composition:"Algodón anunciado en referencia; no seleccionado",image:"site_image_004.webp",position:"50% 58%",sources:[{label:"Single Jersey dorado · referencia anunciada 190 GSM",url:"https://image.made-in-china.com/202f0j00LlqrhgJzgMba/100-Cotton-190GSM-21s-Combed-Plain-Dyed-Single-Jersey-Knit-Fabric-for-Fashion-T-Shirt.webp"}]},
 {code:"09",name:"Gold Embroidery",family:"VARSITY / DECORATION",application:"Laureles dorados y contornos",target:"Prueba de puntada pendiente",composition:"Hilo y soporte sin aprobar",image:"galeria/v04-varsity-laurel-dorado-en-la-espalda.webp",sources:[{label:"Gold embroidery · Sunday Estate",url:"https://sundayestate.co/cdn/shop/files/33618.jpg?v=1776719005&width=3840"}]}
];

function MaterialTile({item,index,onOpen}:{item:MaterialReference;index:number;onOpen:(item:MaterialReference)=>void}) {
 return <motion.article className={"material-tile material-tile-"+item.code} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay:(index%3)*.06}}>
  <button className="material-open-button" onClick={()=>onOpen(item)} aria-label={"Ampliar material "+item.name}>
   <div className="material-image-wrap"><img src={assetUrl(item.image)} alt={"Referencia visual de diseño para "+item.name} loading="lazy" decoding="async" style={{objectPosition:item.position??"50% 50%"}}/><span className="material-image-index mono">{item.code}</span><span className="material-image-open"><Maximize2 size={15}/></span></div>
   <div className="material-tile-copy"><div className="mono material-sub">{item.family}</div><h3>{item.name}</h3><p>{item.application}</p><div className="material-data-line"><span>{item.target}</span><span>REFERENCE / PENDING</span></div></div>
  </button>
 </motion.article>;
}

export function MaterialLab() {
 const root=useRef<HTMLElement>(null);
 const [selected,setSelected]=useState<MaterialReference|null>(null);
 useGSAP(()=>{
  const media=gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)",()=>gsap.utils.toArray<HTMLElement>(".material-tile").forEach(tile=>{
   const img=tile.querySelector("img");if(!img)return;
   gsap.fromTo(img,{yPercent:7,scale:1.08},{yPercent:-7,scale:1.015,ease:"none",scrollTrigger:{trigger:tile,start:"top bottom",end:"bottom top",scrub:.7}});
  }));
  return ()=>media.revert();
 },{scope:root});
 return <section className="material-section section-pad" id="materiales" ref={root}>
  <div className="section-intro"><div><p className="eyebrow">02 / MATERIAL LAB</p><h2>TEXTURE IS<br/><em>IDENTITY.</em></h2></div><p>Tejidos y acabados a cotizar. Abre cada referencia para consultar sus fuentes y límites.</p></div>
  <div className="material-grid">{materials.map((item,index)=><MaterialTile item={item} index={index} onOpen={setSelected} key={item.code}/>)}</div>
  <div className="material-status-legend"><span><i className="status-dot reference"/> REFERENCIA DE DISEÑO</span><span><i className="status-dot pending"/> MUESTRA FÍSICA PENDIENTE</span><span><i className="status-dot unapproved"/> NO APROBADO PARA PRODUCCIÓN</span></div>
  <Dialog.Root open={Boolean(selected)} onOpenChange={open=>{if(!open)setSelected(null);}}><Dialog.Portal><Dialog.Overlay className="radix-overlay"/><Dialog.Content className="material-dialog">
   {selected&&<><Dialog.Close className="dialog-close" aria-label="Cerrar"><X size={24}/></Dialog.Close><Dialog.Title className="sr-only">{selected.name} · Material Lab</Dialog.Title>
    <div className="material-dialog-grid"><div className="material-dialog-image"><img src={assetUrl(selected.image)} alt={"Referencia visual "+selected.name} loading="eager"/></div><div className="material-dialog-copy"><span className="eyebrow">{selected.code} / {selected.family}</span><h3>{selected.name}</h3><p>{selected.application}</p>
     <dl><div><dt>OBJETIVO</dt><dd>{selected.target}</dd></div><div><dt>COMPOSICIÓN</dt><dd>{selected.composition}</dd></div><div><dt>ESTADO</dt><dd>Referencia visual. Muestra física solicitada y aprobación pendientes.</dd></div></dl>
     <div className="material-source-list"><strong>FUENTES ORIGINALES</strong>{selected.sources.map(source=><a href={source.url} key={source.url} target="_blank" rel="noreferrer">{source.label} <ArrowUpRight size={13}/></a>)}</div>
    </div></div><Dialog.Description className="material-dialog-note">Las fotos locales son referencias de diseño, no macrofotografías de muestras de proveedor. Las fuentes externas no prueban composición ni calidad. Ningún material está aprobado para fabricación.</Dialog.Description></>}
  </Dialog.Content></Dialog.Portal></Dialog.Root>
 </section>;
}

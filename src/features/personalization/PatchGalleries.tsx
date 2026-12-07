import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Check, MoveUpRight, Leaf, Star, Cog, BookOpen, Atom, Wrench, Disc3, Hammer, Compass, Flame } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { academicEmblems, personalPatches, type PatchOption } from "../../data/patches";
import { usePersonalizationStore } from "../../stores/personalization-store";

const personalSymbols=[Leaf,Star,Cog,BookOpen,Atom,Wrench,Disc3,Hammer,Compass,Flame];
function PatchRail({title,eyebrow,items,kind}:{title:string;eyebrow:string;items:PatchOption[];kind:"personal"|"academic"}) {
 const selectedId=usePersonalizationStore(s=>kind==="personal"?s.selectedPersonalPatchId:s.selectedAcademicId);
 const select=usePersonalizationStore(s=>kind==="personal"?s.selectPersonalPatch:s.selectAcademic);
 const [viewportRef,api]=useEmblaCarousel({align:"start",containScroll:"trimSnaps",breakpoints:{"(max-width: 720px)":{dragFree:true}}});
 const prev=useCallback(()=>api?.scrollPrev(),[api]);
 const next=useCallback(()=>api?.scrollNext(),[api]);
 const personal=kind==="personal";
 useEffect(()=>{
  if(!api)return;
  const keyboard=(event:KeyboardEvent)=>{if(event.key==="ArrowRight")api.scrollNext();if(event.key==="ArrowLeft")api.scrollPrev();};
  const node=api.rootNode();node.addEventListener("keydown",keyboard);
  return()=>node.removeEventListener("keydown",keyboard);
 },[api]);
 return <div className={"patch-collection patch-collection-"+kind}>
  <div className="patch-collection-head"><div><p className="eyebrow">{eyebrow}</p><h3>{title}</h3><p>{personal?"10 motivos personales conceptuales · aprobación pendiente":"5 programas mencionados en fuentes recientes · validar con el plantel"}</p></div><div className="rail-controls"><button onClick={prev} aria-label={"Anterior "+title}><ArrowLeft size={16}/></button><button onClick={next} aria-label={"Siguiente "+title}><ArrowRight size={16}/></button></div></div>
  <div className="embla patch-embla" ref={viewportRef} tabIndex={0}><div className="embla__container patch-track">
   {items.map(item=>{
    const active=selectedId===item.id;
    const PersonalSymbol=personalSymbols[Number(item.number)-1]??Star;
    return <div className="embla__slide patch-slide" key={item.id}>
     <motion.button type="button" layout transition={{type:"spring",stiffness:420,damping:32}} aria-pressed={active} aria-label={"Elegir "+(personal?"parche personal ":"emblema académico ")+item.number+" · "+item.label} className={"patch-card "+(active?"selected":"")} onClick={()=>select(active?null:item.id)} whileTap={{scale:.965}}>
      <div className={"patch-art patch-art-"+kind}><div className="patch-art-inner"><span className="patch-number mono">{item.number}</span>{personal?<PersonalSymbol size={34} strokeWidth={1.6}/>:null}<b>{item.label}</b><small>{personal?"CONCEPTO PERSONAL · ARTE PENDIENTE":item.sourceLabel+" · "+(item.programStatus==="pending-school-confirmation"?"DENOMINACIÓN POR CONFIRMAR":"OFERTA 2027 POR CONFIRMAR")}</small><small>{personal?"DISEÑO CONCEPTUAL · NO OFICIAL":"DISEÑO DEL PARCHE PENDIENTE"}</small></div>
       <AnimatePresence>{active&&<motion.span layoutId={"patch-selection-"+kind} className="patch-selection-ring" initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.78}} transition={{type:"spring",stiffness:420,damping:30}}><Check size={16}/></motion.span>}</AnimatePresence>
      </div>
      <div className="patch-card-copy"><span className="mono">{item.number} / PENDING</span><strong>{item.label}</strong><small>{active?"SELECTED":"SELECT"}</small></div>
     </motion.button>
      <a className="patch-view-link" href={"configurador.html?"+(personal?"personal="+item.id:"program="+item.programId)}>VER EN VARSITY ↗</a>
    </div>;
   })}
  </div></div>
 </div>;
}

export function PatchGalleries() {
 const personal=usePersonalizationStore(s=>s.selectedPersonalPatchId);
 const academic=usePersonalizationStore(s=>s.selectedAcademicId);
 const personalItem=personalPatches.find(item=>item.id===personal);
 const academicItem=academicEmblems.find(item=>item.id===academic);
 return <section className="patch-section section-pad" id="parches">
  <div className="section-intro"><div><p className="eyebrow">04 / PATCH STUDIO</p><h2>YOUR FIELD.<br/><em>YOUR PATCH.</em></h2></div><p>Cada parche académico identifica un bachillerato por su nombre. La oferta 2027 y el arte oficial requieren confirmación institucional.</p></div>
  <LayoutGroup id="iptch-patch-catalog"><PatchRail title="Personal patches" eyebrow="01 / PERSONAL · 10 OPTIONS" items={personalPatches} kind="personal"/><PatchRail title="Academic emblems" eyebrow="02 / ACADEMIC · 05 PROGRAMMES" items={academicEmblems} kind="academic"/></LayoutGroup>
  <div className="patch-selection-summary"><div><span className="mono">PERSONAL</span><strong>{personalItem?.label??"—"}</strong></div><span className="patch-summary-plus">+</span><div><span className="mono">ACADEMIC</span><strong>{academicItem?.label??"—"}</strong></div><a className="text-arrow" href="configurador.html">VER EN VARSITY <MoveUpRight size={15}/></a></div>
 </section>;
}

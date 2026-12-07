import { useMemo } from "react";
import * as Select from "@radix-ui/react-select";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Maximize2, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { assetUrl } from "../../data/products";
import { usePersonalizationStore, type ActiveView, type PreviewMode } from "../../stores/personalization-store";
import { academicEmblems, personalPatches } from "../../data/patches";
import { varsitySleevePlacement, varsityDistributionNote } from "../../data/garment-placement";

function VarsityPhoto({view,mode,name,academic,personal}:{view:ActiveView;mode:PreviewMode;name:string;academic:string|null;personal:string|null}) {
 const detail=view==="detail";
 const source=detail?"site_image_002.webp":view==="back"?"site_image_011.webp":"site_image_010.webp";
 const spots=detail?null:varsitySleevePlacement[view];
 const layers=mode==="technical"&&!detail;
 const academicNo=academic?.slice(-2)??"—";
 const personalNo=personal?.slice(-2)??"—";
 return <div className={"varsity-photo-stage "+(detail?"is-detail":"is-garment")+" view-"+view} data-photo-view={view}>
  <img className="varsity-photo" src={assetUrl(source)} alt={detail?"Collage fotográfico con detalles de la Varsity original":view==="back"?"Fotografía de referencia Varsity posterior":"Fotografía de referencia Varsity frontal"} loading={detail?"lazy":"eager"} decoding="async"/>
  {layers&&spots&&<>
   {view==="back"&&<div className="varsity-layer varsity-institutional-layer" style={{left:spots.institutional.left+"%",top:spots.institutional.top+"%",width:spots.institutional.width+"%",height:spots.institutional.height+"%"}}>
    <img src={assetUrl("site_image_005.webp")} alt="Referencia de insignia institucional IPTCH" loading="lazy"/><span>IPTCH</span>
   </div>}
   <div className="varsity-layer varsity-patch-layer varsity-patch-academic" style={{left:spots.academic.left+"%",top:spots.academic.top+"%",width:spots.academic.width+"%",height:spots.academic.height+"%"}}>
    <span>{academicNo}</span><small>ACADEMIC</small>
   </div>
   <div className="varsity-layer varsity-patch-layer varsity-patch-personal" style={{left:spots.personal.left+"%",top:spots.personal.top+"%",width:spots.personal.width+"%",height:spots.personal.height+"%"}}>
    <span>{personalNo}</span><small>PERSONAL</small>
   </div>
  </>}
  {detail&&<span className="varsity-detail-caption">FRONT · BACK · EMBROIDERY / DESIGN DETAILS</span>}
 </div>;
}

export function VarsityConfigurator() {
 const view=usePersonalizationStore(s=>s.activeView);
 const setView=usePersonalizationStore(s=>s.setActiveView);
 const name=usePersonalizationStore(s=>s.studentName);
 const setName=usePersonalizationStore(s=>s.setStudentName);
 const mode=usePersonalizationStore(s=>s.previewMode);
 const setMode=usePersonalizationStore(s=>s.setPreviewMode);
 const academic=usePersonalizationStore(s=>s.selectedAcademicId);
 const personal=usePersonalizationStore(s=>s.selectedPersonalPatchId);
 const reset=usePersonalizationStore(s=>s.resetConfiguration);
 const academicItem=useMemo(()=>academicEmblems.find(item=>item.id===academic),[academic]);
 const personalItem=useMemo(()=>personalPatches.find(item=>item.id===personal),[personal]);
 return <section className="configurator-section section-pad" id="personaliza">
  <div className="section-intro"><div><p className="eyebrow">05 / VARSITY CUSTOMIZER</p><h2>MAKE IT<br/><em>YOURS.</em></h2></div><p>Personaliza nombre e insignias sobre la fotografía de diseño original.</p></div>
  <div className="configurator-layout">
   <div className="configurator-preview">
    <div className="preview-topbar"><span className="mono">VARSITY / 2027</span><Select.Root value={mode} onValueChange={v=>setMode(v as PreviewMode)}><Select.Trigger className="mode-select-trigger" aria-label="Modo de previsualización"><Select.Value/></Select.Trigger><Select.Portal><Select.Content className="select-content" position="popper"><Select.Viewport><Select.Item className="select-item" value="technical"><Select.ItemText>CAPAS DE PERSONALIZACIÓN</Select.ItemText></Select.Item><Select.Item className="select-item" value="reference"><Select.ItemText>FOTO SIN CAPAS</Select.ItemText></Select.Item></Select.Viewport></Select.Content></Select.Portal></Select.Root></div>
    <Tabs.Root value={view} onValueChange={v=>setView(v as ActiveView)}>
     <Tabs.List className="tab-list configurator-tabs" aria-label="Vista de chaqueta"><Tabs.Trigger value="front">FRONT</Tabs.Trigger><Tabs.Trigger value="back">BACK</Tabs.Trigger><Tabs.Trigger value="detail">SLEEVE DETAILS</Tabs.Trigger></Tabs.List>
     <div className="configurator-canvas varsity-photo-canvas"><AnimatePresence mode="wait"><motion.div key={view+mode} className="configurator-art-wrap varsity-photo-wrap" initial={{opacity:0,clipPath:"inset(0 0 100% 0)",scale:1.015}} animate={{opacity:1,clipPath:"inset(0 0 0% 0)",scale:1}} exit={{opacity:0,clipPath:"inset(0 100% 0 0)",scale:.99}} transition={{duration:.34,ease:[.22,1,.36,1]}}><VarsityPhoto view={view} mode={mode} name={name} academic={academic} personal={personal}/></motion.div></AnimatePresence>
      {mode==="reference"&&<p className="reference-warning">FOTOGRAFÍA ORIGINAL DE DISEÑO · SIN CAPAS DINÁMICAS</p>}
      {mode==="technical"&&<p className="reference-warning">{view==="detail"?"DETALLES DE DISEÑO · REFERENCIA FOTOGRÁFICA":"CAPAS DE PREVISUALIZACIÓN · LA FOTO MAESTRA CONSERVA PARCHES ANTIGUOS"}</p>}
     </div>
    </Tabs.Root>
    <div className="viewer-bottomline"><span className="mono">PHOTO REFERENCE / FRONT / BACK / DETAIL</span>
     <Dialog.Root><Dialog.Trigger asChild><button className="icon-button" aria-label="Ampliar fotografía de Varsity"><Maximize2 size={17}/></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="radix-overlay"/><Dialog.Content className="image-dialog varsity-zoom-dialog"><Dialog.Close className="dialog-close" aria-label="Cerrar"><X size={24}/></Dialog.Close><Dialog.Title className="sr-only">Vista ampliada de Varsity</Dialog.Title><VarsityPhoto view={view} mode={mode} name={name} academic={academic} personal={personal}/></Dialog.Content></Dialog.Portal></Dialog.Root>
    </div>
   </div>
   <aside className="configurator-controls">
    <div className="control-heading"><span className="mono">01 / PERSONAL DETAIL</span><span className="pending-state">LOCAL PREVIEW</span></div>
    <label className="form-label" htmlFor="student-name">NOMBRE BORDADO</label><input id="student-name" className="text-input" value={name} onChange={e=>setName(e.target.value)} maxLength={24} placeholder="ESCRIBE TU NOMBRE"/><p className="field-hint">Previsualización tipográfica: <strong>{name.trim()||"TU NOMBRE"}</strong>. No representa un bordado fotográfico.</p>
    <div className="config-option"><div><span className="mono">02 / LEFT SLEEVE · UPPER</span><h3>Emblema académico</h3><p>Una selección · diseño pendiente.</p></div><div className="option-selection">{academicItem?"N.º "+academicItem.number:"—"}</div></div>
    <div className="config-option"><div><span className="mono">03 / LEFT SLEEVE · LOWER</span><h3>Parche personal</h3><p>Una selección · diseño pendiente.</p></div><div className="option-selection">{personalItem?"N.º "+personalItem.number:"—"}</div></div>
    <div className="config-summary-line"><span>RIGHT SLEEVE</span><strong>Insignia IPTCH fija</strong></div>
    <div className="config-selection-status"><span><Check size={14}/> {academicItem?"Académico "+academicItem.number:"Académico pendiente"}</span><span><Check size={14}/> {personalItem?"Personal "+personalItem.number:"Personal pendiente"}</span></div>
    <p className="placement-note">{varsityDistributionNote}</p>
    <button className="button-ghost reset-button" onClick={reset}><RotateCcw size={15}/> REINICIAR CONFIGURACIÓN</button><a className="button-gold full-button" href="#mi-kit">VER MI KIT</a>
   </aside>
  </div>
 </section>;
}

import { useEffect, useMemo } from "react";
import * as Select from "@radix-ui/react-select";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Maximize2, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { assetUrl } from "../../data/products";
import { usePersonalizationStore, type ActiveView, type PreviewMode } from "../../stores/personalization-store";
import { academicEmblems, personalPatches } from "../../data/patches";
import { academicPrograms } from "../../data/academicPrograms";
import { varsityDistributionNote, varsityPatchSlots } from "../../data/garment-placement";
import { PatchArtwork } from "../../components/layout/PatchArtwork";

function VarsityTechnicalView({view,academic,personal}:{view:ActiveView;academic:string|null;personal:string|null}) {
 const academicLabel=academicPrograms.find(item=>"academic-"+item.id===academic)?.shortName??"BACHILLER";
 const personalLabel=personalPatches.find(item=>item.id===personal)?.label??"CONCEPTO";
 const institutionalSlot=varsityPatchSlots.find(slot=>slot.id==="institutional-left-sleeve")!;
 const academicSlot=varsityPatchSlots.find(slot=>slot.id==="academic-right-sleeve")!;
 const personalSlot=varsityPatchSlots.find(slot=>slot.id==="personal-right-chest")!;
 const front=view==="front";
 return <div className="varsity-technical-stage" data-active-academic={academic??""} data-active-personal={personal??""}>
  <svg className="varsity-technical-svg" viewBox="0 0 720 650" role="img" aria-label={front?"Vista técnica conceptual frontal de Varsity":"Vista técnica conceptual posterior de Varsity"}>
   <defs><linearGradient id="v-body" x1="0" x2="1"><stop offset="0" stopColor="#0b2418"/><stop offset=".5" stopColor="#183c29"/><stop offset="1" stopColor="#091c12"/></linearGradient><pattern id="v-stitch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L8 8" stroke="#d7bd83" strokeWidth=".7" opacity=".55"/></pattern></defs>
   <path d="M270 118L310 88H410L450 118L520 155L595 425L510 454L466 258V548Q360 585 254 548V258L210 454L125 425L200 155Z" fill="url(#v-body)" stroke="#d7c59d" strokeWidth="5"/>
   <path d="M270 118L200 155L125 425L210 454L254 258Z" fill="#e6dfcf" stroke="#b7a989" strokeWidth="4"/>
   <path d="M450 118L520 155L595 425L510 454L466 258Z" fill="#e6dfcf" stroke="#b7a989" strokeWidth="4"/>
   <path d="M254 548Q360 580 466 548L466 574Q360 610 254 574Z" fill="#123c27" stroke="#d2b45e" strokeWidth="5"/>
   <path d="M254 548Q360 580 466 548" fill="none" stroke="#f1dfbb" strokeWidth="8"/>
   <path d="M270 118L310 88H410L450 118L424 164H296Z" fill="#153b27" stroke="#d4b45e" strokeWidth="5"/>
   <path d="M296 164L360 205L424 164" fill="none" stroke="#e8dfca" strokeWidth="8"/>
   <path d="M360 205V548" stroke="#c8b06c" strokeWidth="5"/>
   <path d="M350 216V540" stroke="#e8dfca" strokeWidth="2" opacity=".8"/>
   <path d="M190 405L210 454L228 398" fill="none" stroke="#d2b45e" strokeWidth="8"/>
   <path d="M530 405L510 454L492 398" fill="none" stroke="#d2b45e" strokeWidth="8"/>
   <g fill="#c99a37" stroke="#f2dfac" strokeWidth="2">{[250,320,390,460].map(y=><circle key={y} cx="360" cy={y} r="6"/>)}</g>
   {front?<g>
    <text x="300" y="266" fill="#f2ead8" fontSize="78" fontFamily="Georgia" fontWeight="bold">I</text>
    <text x="292" y="293" fill="#e5c36f" fontSize="14" letterSpacing="2">CLASS OF 27</text>
    <path d="M282 300q-24 12-26 35m26-27q-17 4-20 17m20-9q-8 0-12 8M405 300q24 12 26 35m-26-27q17 4 20 17m-20-9q8 0 12 8" fill="none" stroke="#d9b75e" strokeWidth="3"/>
    <g transform={"translate("+personalSlot.x+" "+personalSlot.y+")"} aria-label={"Parche personal: "+personalLabel}>
      <path d="M8 2H64L70 12V42L36 56L2 42V12Z" fill="#e9dfc9" stroke="#b98b2f" strokeWidth="3"/>
      <path d="M12 6H60L65 14V39L36 51L7 39V14Z" fill="none" stroke="#856b3d" strokeWidth="1.5" strokeDasharray="2 3"/>
      <svg x="13" y="3" width="46" height="43" viewBox="0 0 100 100"><PatchArtwork id={personal??"personal-01"} kind="personal"/></svg>
      <text x="36" y="53" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#10281b">{personalLabel.slice(0,13).toUpperCase()}</text>
    </g>
    <g transform={"translate("+institutionalSlot.x+" "+institutionalSlot.y+")"} aria-label="Insignia institucional original, referencia sin aprobación de bordado">
      <path d="M8 2H67L73 12V45L40 60L7 45V12Z" fill="#f1ead7" stroke="#b98b2f" strokeWidth="3"/>
      <image href={assetUrl("site_image_005.webp")} x="14" y="5" width="52" height="48" preserveAspectRatio="xMidYMid meet"/>
      <text x="40" y="57" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#10281b">REFERENCIA ORIGINAL</text>
    </g>
    <g transform={"translate("+academicSlot.x+" "+academicSlot.y+")"} aria-label={"Parche académico: "+academicLabel}>
      <path d="M7 2H68L74 12V48L40 63L2 48V12Z" fill="#e9dfc9" stroke="#b98b2f" strokeWidth="3"/>
      <path d="M12 6H63L69 14V45L40 57L7 45V14Z" fill="none" stroke="#856b3d" strokeWidth="1.5" strokeDasharray="2 3"/>
      <svg x="14" y="3" width="48" height="47" viewBox="0 0 100 100"><PatchArtwork id={academic??"electronica"} kind="academic"/></svg>
      <text x="38" y="59" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#10281b">{academicLabel.slice(0,14).toUpperCase()}</text>
    </g>
   </g>:<g>
    <text x="360" y="278" textAnchor="middle" fill="#f2ead8" fontSize="43" fontFamily="Georgia" fontWeight="bold" letterSpacing="2">PROMOCIÓN</text>
    <text x="360" y="335" textAnchor="middle" fill="#e4bf64" fontSize="68" fontFamily="Georgia" fontWeight="bold">2027</text>
    <path d="M270 405q-42 20-48 70m48-52q-30 9-36 32m36-12q-15 1-22 15m202-53q42 20 48 70m-48-52q30 9 36 32m-36-12q15 1 22 15" fill="none" stroke="#d9b75e" strokeWidth="4"/>
   </g>}
   <g fill="none" stroke="#e9d7aa" strokeWidth="2" opacity=".7"><path d="M204 455L210 474M516 455L510 474M255 578L255 593M465 578L465 593"/></g>
  </svg>
  <p className="technical-preview-note">PREVISUALIZACIÓN DE DISTRIBUCIÓN · CONCEPTUAL · PENDIENTE DE MUESTRA FÍSICA Y CONFIRMACIÓN INSTITUCIONAL</p>
 </div>;
}
function VarsityPhoto({view,mode,academic,personal}:{view:ActiveView;mode:PreviewMode;academic:string|null;personal:string|null}) {
 const detail=view==="detail";
 const source=detail?"site_image_002.webp":view==="back"?"site_image_011.webp":"site_image_010.webp";
 if(mode==="technical"&&!detail)return <VarsityTechnicalView view={view} academic={academic} personal={personal}/>;
 return <div className={"varsity-photo-stage "+(detail?"is-detail":"is-garment")+" view-"+view} data-photo-view={view}>
  <img className="varsity-photo" src={assetUrl(source)} alt={detail?"Collage fotográfico de detalles de diseño Varsity":view==="back"?"Fotografía conceptual de referencia Varsity posterior":"Fotografía conceptual de referencia Varsity frontal"} loading={detail?"lazy":"eager"} decoding="async"/>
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
 const selectAcademic=usePersonalizationStore(s=>s.selectAcademic);
 const selectPersonalPatch=usePersonalizationStore(s=>s.selectPersonalPatch);
 useEffect(()=>{const params=new URLSearchParams(window.location.search);const program=params.get("program");const personalId=params.get("personal");if(program&&academicEmblems.some(item=>item.programId===program))selectAcademic("academic-"+program);if(personalId&&personalPatches.some(item=>item.id===personalId))selectPersonalPatch(personalId);},[selectAcademic,selectPersonalPatch]);
 const academicItem=useMemo(()=>academicEmblems.find(item=>item.id===academic),[academic]);
 const personalItem=useMemo(()=>personalPatches.find(item=>item.id===personal),[personal]);
 return <section className="configurator-section section-pad" id="personaliza">
  <div className="section-intro"><div><p className="eyebrow">05 / VARSITY CUSTOMIZER</p><h2>HAZLA<br/><em>TUYA.</em></h2></div><p>Alterna entre la fotografía conceptual de referencia y la distribución técnica 2D. Selecciona los motivos y revisa su ubicación provisional.</p></div>
  <div className="configurator-layout">
   <div className="configurator-preview">
    <div className="preview-topbar"><span className="mono">VARSITY / 2027</span><Select.Root value={mode} onValueChange={v=>setMode(v as PreviewMode)}><Select.Trigger className="mode-select-trigger" aria-label="Modo de previsualización"><Select.Value/></Select.Trigger><Select.Portal><Select.Content className="select-content" position="popper"><Select.Viewport><Select.Item className="select-item" value="technical"><Select.ItemText>VISTA TÉCNICA 2D</Select.ItemText></Select.Item><Select.Item className="select-item" value="reference"><Select.ItemText>FOTO SIN CAPAS</Select.ItemText></Select.Item></Select.Viewport></Select.Content></Select.Portal></Select.Root></div>
    <Tabs.Root value={view} onValueChange={v=>setView(v as ActiveView)}>
     <Tabs.List className="tab-list configurator-tabs" aria-label="Vista de chaqueta"><Tabs.Trigger value="front">FRONT</Tabs.Trigger><Tabs.Trigger value="back">BACK</Tabs.Trigger><Tabs.Trigger value="detail">SLEEVE DETAILS</Tabs.Trigger></Tabs.List>
     <div className="configurator-canvas varsity-photo-canvas"><AnimatePresence mode="wait"><motion.div key={view+mode} className="configurator-art-wrap varsity-photo-wrap" initial={{opacity:0,clipPath:"inset(0 0 100% 0)",scale:1.015}} animate={{opacity:1,clipPath:"inset(0 0 0% 0)",scale:1}} exit={{opacity:0,clipPath:"inset(0 100% 0 0)",scale:.99}} transition={{duration:.34,ease:[.22,1,.36,1]}}><VarsityPhoto view={view} mode={mode} academic={academic} personal={personal}/></motion.div></AnimatePresence>
      {mode==="reference"&&<p className="reference-warning">FOTOGRAFÍA ORIGINAL DE DISEÑO · SIN CAPAS DINÁMICAS</p>}
      {mode==="technical"&&<p className="reference-warning">{view==="detail"?"DETALLES DE DISEÑO · REFERENCIA FOTOGRÁFICA":view==="front"?"VISTA TÉCNICA 2D · DISTRIBUCIÓN PROVISIONAL":"ESPALDA · ARTE CONCEPTUAL · PENDIENTE DE MUESTRA"}</p>}
     </div>
    </Tabs.Root>
    <div className="viewer-bottomline"><span className="mono">PHOTO REFERENCE / FRONT / BACK / DETAIL</span>
     <Dialog.Root><Dialog.Trigger asChild><button className="icon-button" aria-label="Ampliar fotografía de Varsity"><Maximize2 size={17}/></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="radix-overlay"/><Dialog.Content className="image-dialog varsity-zoom-dialog"><Dialog.Close className="dialog-close" aria-label="Cerrar"><X size={24}/></Dialog.Close><Dialog.Title className="sr-only">Vista ampliada de Varsity</Dialog.Title><VarsityPhoto view={view} mode={mode} academic={academic} personal={personal}/></Dialog.Content></Dialog.Portal></Dialog.Root>
    </div>
   </div>
   <aside className="configurator-controls">
    <div className="control-heading"><span className="mono">01 / PERSONAL DETAIL</span><span className="pending-state">LOCAL PREVIEW</span></div>
    <label className="form-label" htmlFor="student-name">NOMBRE BORDADO</label><input id="student-name" className="text-input" value={name} onChange={e=>setName(e.target.value)} maxLength={24} placeholder="Nombre Apellido"/><p className="field-hint">Previsualización tipográfica: <strong>{name.trim()||"TU NOMBRE"}</strong>. No representa un bordado fotográfico.</p>
    <div className="config-option"><div><span className="mono">02 / RIGHT SLEEVE</span><h3>Emblema académico</h3><p>Una selección · arte pendiente de aprobación.</p></div><div className="option-selection">{academicItem?academicItem.label:"—"}</div>{academicItem&&<small className="field-hint">{academicItem.programStatus==="pending-school-confirmation"?"Denominación por confirmar con el plantel.":academicItem.sourceLabel+" · oferta 2027 por confirmar."}</small>}</div>
    <div className="config-option"><div><span className="mono">03 / RIGHT CHEST</span><h3>Parche personal</h3><p>Una selección · diseño pendiente.</p></div><div className="option-selection">{personalItem?personalItem.label:"—"}</div></div>
    <div className="config-summary-line"><span>LEFT SLEEVE</span><strong>Insignia IPTCH fija</strong></div>
    <div className="config-selection-status"><span><Check size={14}/> {academicItem?"Académico · "+academicItem.label:"Académico pendiente"}</span><span><Check size={14}/> {personalItem?"Personal · "+personalItem.label:"Personal pendiente"}</span></div>
    <p className="placement-note">{varsityDistributionNote}</p>
    <button className="button-ghost reset-button" onClick={reset}><RotateCcw size={15}/> REINICIAR CONFIGURACIÓN</button><a className="button-gold full-button" href="herramientas.html">VER MI KIT</a>
   </aside>
  </div>
 </section>;
}

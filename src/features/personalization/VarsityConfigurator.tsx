import { useMemo } from "react";
import * as Select from "@radix-ui/react-select";
import * as Tooltip from "@radix-ui/react-tooltip";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeftRight, Maximize2, RotateCcw, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { assetUrl } from "../../data/products";
import { usePersonalizationStore } from "../../stores/personalization-store";
import { academicEmblems, personalPatches } from "../../data/patches";

function GarmentFlat({ view, name, academic, personal }: { view: "front" | "back"; name: string; academic: string | null; personal: string | null }) {
  const front = view === "front";
  const academicLabel = academic?.slice(-2) ?? "—";
  const personalLabel = personal?.slice(-2) ?? "—";
  const institutionX = front ? 128 : 475;
  const oppositeX = front ? 475 : 128;
  return (
    <svg className="varsity-flat-svg" viewBox="0 0 620 660" role="img" aria-label={front ? "Ilustración 2D frontal de la Varsity IPTCH" : "Ilustración 2D posterior de la Varsity IPTCH"}>
      <defs>
        <linearGradient id="bodyGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#155c39"/><stop offset=".55" stopColor="#0b3a25"/><stop offset="1" stopColor="#062618"/></linearGradient>
        <linearGradient id="sleeveCream" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3ead8"/><stop offset="1" stopColor="#d7c9ae"/></linearGradient>
        <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#9a712a"/><stop offset=".5" stopColor="#f0d080"/><stop offset="1" stopColor="#9a712a"/></linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#000" floodOpacity=".3"/></filter>
      </defs>
      <ellipse cx="310" cy="615" rx="190" ry="19" fill="#000" opacity=".24"/>
      <g filter="url(#softShadow)" stroke="#03180e" strokeWidth="3" strokeLinejoin="round">
        <path d="M235 122 L192 136 Q160 143 143 176 L72 300 Q64 316 78 327 L119 354 L165 287 L177 489 Q310 522 443 489 L455 287 L501 354 L542 327 Q556 316 548 300 L477 176 Q460 143 428 136 L385 122 Z" fill="url(#bodyGreen)"/>
        <path d="M192 136 L143 176 L72 300 Q64 316 78 327 L119 354 L165 287 L224 195 L242 140 Z" fill="url(#sleeveCream)"/>
        <path d="M428 136 L477 176 L548 300 Q556 316 542 327 L501 354 L455 287 L396 195 L378 140 Z" fill="url(#sleeveCream)"/>
        <path d="M72 300 L119 326 L142 342 L119 354 L78 327 Q64 316 72 300Z" fill="#0c3d27"/>
        <path d="M548 300 L501 326 L478 342 L501 354 L542 327 Q556 316 548 300Z" fill="#0c3d27"/>
        <path d="M73 300 L119 326 L142 342 L135 352 L91 330Z" fill="none" stroke="url(#goldTrim)" strokeWidth="4"/>
        <path d="M547 300 L501 326 L478 342 L485 352 L529 330Z" fill="none" stroke="url(#goldTrim)" strokeWidth="4"/>
        <path d="M235 122 Q310 160 385 122 L362 177 Q310 201 258 177Z" fill="#e8dfcc"/>
        <path d="M258 177 Q310 197 362 177 L348 194 Q310 208 272 194Z" fill="#c69b45"/>
        <path d="M242 140 L258 177 L258 490 Q310 510 362 490 L362 177 L378 140 L385 122 Q310 164 235 122Z" fill="url(#bodyGreen)"/>
        <path d="M177 477 Q310 510 443 477 L443 510 Q310 545 177 510Z" fill="#0a2d1e"/>
        <path d="M177 488 Q310 520 443 488" fill="none" stroke="#e8dfcc" strokeWidth="7"/>
        <path d="M177 499 Q310 531 443 499" fill="none" stroke="#c99a37" strokeWidth="5"/>
        <path d="M165 287 L119 354 L127 369 L176 302" fill="url(#goldTrim)" strokeWidth="1"/>
        <path d="M455 287 L501 354 L493 369 L444 302" fill="url(#goldTrim)" strokeWidth="1"/>
        <path d="M165 287 L119 354 L127 369 L176 302" fill="none" stroke="#e4d4b7" strokeWidth="3"/>
        <path d="M455 287 L501 354 L493 369 L444 302" fill="none" stroke="#e4d4b7" strokeWidth="3"/>
      </g>
      {front ? <>
        <path d="M272 190 L310 211 L348 190 L337 228 L310 242 L283 228Z" fill="#0a2d1e" stroke="#d0ab5e" strokeWidth="2"/>
        <path d="M310 208 V493" stroke="#d9c7a7" strokeWidth="3" opacity=".8"/>
        {[254,302,350,398].map((y) => <circle key={y} cx="310" cy={y} r="5" fill="#d1a749" stroke="#f0d080" strokeWidth="1.5"/>)}
        <path d="M262 275 L292 275 L292 367 L262 367Z" fill="#d4bd80" stroke="#ead59c" strokeWidth="2"/>
        <text x="277" y="340" textAnchor="middle" fontSize="70" fontWeight="900" fill="#123723" fontFamily="Georgia">I</text>
        <text x="342" y="282" textAnchor="middle" fill="#f2e5c8" fontSize="12" fontWeight="700" letterSpacing="1.2">CLASS OF 27</text>
        <path d="M329 293 q-17 10 -17 27 M355 293 q17 10 17 27" fill="none" stroke="#dbb964" strokeWidth="3" strokeLinecap="round"/>
        <path d="M255 390 h45 v42 h-45Z M320 390 h45 v42 h-45Z" fill="#0b2f1f" stroke="#c49a42" strokeWidth="2"/>
        <text x="310" y="468" textAnchor="middle" fill="#f1d58e" fontSize="15" fontStyle="italic">{name || "NOMBRE"}</text>
      </> : <>
        <text x="310" y="265" textAnchor="middle" fill="#f2e6ca" fontSize="31" fontWeight="900" letterSpacing="2">PROMOCIÓN</text>
        <text x="310" y="330" textAnchor="middle" fill="#e3c475" fontSize="74" fontWeight="900" fontFamily="Georgia">2027</text>
        <path d="M205 402 Q310 458 415 402" fill="none" stroke="#d1a54d" strokeWidth="5" strokeLinecap="round"/>
        <path d="M205 402 q-45 -25 -20 -55 M205 402 q-5 -35 22 -48 M415 402 q45 -25 20 -55 M415 402 q5 -35 -22 -48" fill="none" stroke="#d1a54d" strokeWidth="4" strokeLinecap="round"/>
      </>}
      <g className="sleeve-patches">
        <image href={assetUrl("site_image_005.webp")} x={institutionX} y="265" width="43" height="43" preserveAspectRatio="xMidYMid meet"/>
        {front ? <g transform="translate(0 0)">
          <rect x={oppositeX - 7} y="258" width="58" height="36" rx="4" fill="#102d20" stroke="#d3b56f" strokeWidth="2"/>
          <text x={oppositeX + 22} y="272" fontSize="8" textAnchor="middle" fill="#f0d58d">ACAD.</text>
          <text x={oppositeX + 22} y="284" fontSize="7" textAnchor="middle" fill="#f0d58d">{academicLabel}</text>
          <rect x={oppositeX - 7} y="310" width="58" height="36" rx="4" fill="#102d20" stroke="#d3b56f" strokeWidth="2"/>
          <text x={oppositeX + 22} y="324" fontSize="8" textAnchor="middle" fill="#f0d58d">PERSONAL</text>
          <text x={oppositeX + 22} y="336" fontSize="7" textAnchor="middle" fill="#f0d58d">{personalLabel}</text>
        </g> : <g>
          <rect x={oppositeX - 7} y="258" width="58" height="36" rx="4" fill="#102d20" stroke="#d3b56f" strokeWidth="2"/>
          <text x={oppositeX + 22} y="272" fontSize="8" textAnchor="middle" fill="#f0d58d">ACAD.</text>
          <text x={oppositeX + 22} y="284" fontSize="7" textAnchor="middle" fill="#f0d58d">{academicLabel}</text>
          <rect x={oppositeX - 7} y="310" width="58" height="36" rx="4" fill="#102d20" stroke="#d3b56f" strokeWidth="2"/>
          <text x={oppositeX + 22} y="324" fontSize="8" textAnchor="middle" fill="#f0d58d">PERSONAL</text>
          <text x={oppositeX + 22} y="336" fontSize="7" textAnchor="middle" fill="#f0d58d">{personalLabel}</text>
        </g>}
      </g>
      <text x="310" y="650" fill="#d8c28c" fontSize="10" textAnchor="middle" letterSpacing="2">ILUSTRACIÓN 2D DE CONFIGURACIÓN · NO ES MODELO 3D</text>
    </svg>
  );
}

export function VarsityConfigurator() {
  const view = usePersonalizationStore((state) => state.activeView);
  const setView = usePersonalizationStore((state) => state.setActiveView);
  const name = usePersonalizationStore((state) => state.studentName);
  const setName = usePersonalizationStore((state) => state.setStudentName);
  const mode = usePersonalizationStore((state) => state.previewMode);
  const setMode = usePersonalizationStore((state) => state.setPreviewMode);
  const academic = usePersonalizationStore((state) => state.selectedAcademicId);
  const personal = usePersonalizationStore((state) => state.selectedPersonalPatchId);
  const reset = usePersonalizationStore((state) => state.resetConfiguration);
  const academicItem = useMemo(() => academicEmblems.find((item) => item.id === academic), [academic]);
  const personalItem = useMemo(() => personalPatches.find((item) => item.id === personal), [personal]);

  return (
    <section className="configurator-section section-pad" id="personaliza">
      <div className="section-intro">
        <div><p className="eyebrow">05 / VARSITY CUSTOMIZER</p><h2>MAKE YOUR<br/><em>LETTERMAN.</em></h2></div>
        <p>Personaliza la Varsity con una vista 2D por capas. La silueta es una ilustración esquemática para previsualizar la posición de los parches; no es un prototipo físico ni un modelo 3D.</p>
      </div>
      <div className="configurator-layout">
        <div className="configurator-preview">
          <div className="preview-topbar"><span className="mono">VARSITY / 2027</span><Select.Root value={mode} onValueChange={(value) => setMode(value as "technical" | "reference")}><Select.Trigger className="mode-select-trigger" aria-label="Modo de previsualización"><Select.Value/></Select.Trigger><Select.Portal><Select.Content className="select-content" position="popper"><Select.Viewport><Select.Item className="select-item" value="technical"><Select.ItemText>CAPAS 2D</Select.ItemText></Select.Item><Select.Item className="select-item" value="reference"><Select.ItemText>FOTO ORIGINAL</Select.ItemText></Select.Item></Select.Viewport></Select.Content></Select.Portal></Select.Root></div>
          <Tabs.Root value={view} onValueChange={(value) => setView(value as "front" | "back" | "detail")}>
            <Tabs.List className="tab-list configurator-tabs" aria-label="Vista de chaqueta">
              <Tabs.Trigger value="front">FRENTE</Tabs.Trigger><Tabs.Trigger value="back">ESPALDA</Tabs.Trigger><Tabs.Trigger value="detail">DETALLES</Tabs.Trigger>
            </Tabs.List>
            <div className="configurator-canvas">
              <AnimatePresence mode="wait">
                <motion.div key={view + mode} className="configurator-art-wrap" initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.985 }} transition={{ duration: 0.22 }}>
                  {mode === "reference" || view === "detail" ?
                    <img className="configurator-reference-image" src={assetUrl(view === "back" ? "site_image_011.webp" : view === "detail" ? "site_image_002.webp" : "site_image_010.webp")} alt={"Referencia original Varsity " + view} loading="lazy"/> :
                    <GarmentFlat view={view} name={name} academic={academic} personal={personal}/>}
                </motion.div>
              </AnimatePresence>
              {mode === "reference" && <p className="reference-warning">FOTOGRAFÍA MAESTRA SIN RETOQUE · LAS INSIGNIAS ANTIGUAS NO REPRESENTAN LA DISTRIBUCIÓN FINAL.</p>}
              {mode === "technical" && view !== "detail" && <p className="reference-warning">VISTA ESQUEMÁTICA · UBICACIÓN SEGÚN LA PERSPECTIVA DE QUIEN VISTE LA CHAQUETA.</p>}
            </div>
          </Tabs.Root>
          <div className="viewer-bottomline"><span className="mono">FRONT / BACK / DETAIL</span><Dialog.Root><Tooltip.Provider delayDuration={250}><Tooltip.Root><Tooltip.Trigger asChild><Dialog.Trigger asChild><button className="icon-button" aria-label="Ampliar configuración"><Maximize2 size={17}/></button></Dialog.Trigger></Tooltip.Trigger><Tooltip.Portal><Tooltip.Content className="radix-tooltip" side="top">Ampliar vista 2D<Tooltip.Arrow className="tooltip-arrow"/></Tooltip.Content></Tooltip.Portal></Tooltip.Root></Tooltip.Provider><Dialog.Portal><Dialog.Overlay className="radix-overlay"/><Dialog.Content className="image-dialog"><Dialog.Close className="dialog-close">×</Dialog.Close><Dialog.Title className="sr-only">Vista ampliada de Varsity</Dialog.Title><GarmentFlat view={view === "back" ? "back" : "front"} name={name} academic={academic} personal={personal}/></Dialog.Content></Dialog.Portal></Dialog.Root></div>
        </div>
        <aside className="configurator-controls">
          <div className="control-heading"><span className="mono">01 / PERSONAL DETAIL</span><span className="pending-state">CONFIGURACIÓN LOCAL</span></div>
          <label className="form-label" htmlFor="student-name">NOMBRE BORDADO</label>
          <input id="student-name" className="text-input" value={name} onChange={(event) => setName(event.target.value)} maxLength={24} placeholder="ESCRIBE TU NOMBRE" />
          <p className="field-hint">Vista previa tipográfica. El estilo, tamaño y posición finales se confirmarán con el fabricante.</p>
          <div className="config-option"><div><span className="mono">02 / MANGA IZQUIERDA</span><h3>Emblema académico</h3><p>Parte superior · según la perspectiva del estudiante.</p></div><div className="option-selection">{academicItem ? "N.º " + academicItem.number : "PENDIENTE"}</div></div>
          <div className="config-option"><div><span className="mono">03 / MANGA IZQUIERDA</span><h3>Parche personal</h3><p>Parte inferior · una selección entre diez.</p></div><div className="option-selection">{personalItem ? "N.º " + personalItem.number : "PENDIENTE"}</div></div>
          <div className="config-summary-line"><span>Insignia institucional fija</span><strong>Manga derecha</strong></div>
          <div className="config-selection-status"><span><Check size={14}/> {academicItem ? "Emblema académico seleccionado" : "Emblema académico pendiente"}</span><span><Check size={14}/> {personalItem ? "Parche personal seleccionado" : "Parche personal pendiente"}</span></div>
          <button className="button-ghost reset-button" onClick={reset}><RotateCcw size={15}/> REINICIAR CONFIGURACIÓN</button>
          <a className="button-gold full-button" href="#mi-kit">VER MI KIT <ArrowLeftRight size={15}/></a>
        </aside>
      </div>
    </section>
  );
}
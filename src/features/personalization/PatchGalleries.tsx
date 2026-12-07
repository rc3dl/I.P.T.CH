import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { academicEmblems, personalPatches, type PatchOption } from "../../data/patches";
import { usePersonalizationStore } from "../../stores/personalization-store";

function PatchRail({ title, eyebrow, items, kind }: { title: string; eyebrow: string; items: PatchOption[]; kind: "personal" | "academic" }) {
  const selectedId = usePersonalizationStore((state) => kind === "personal" ? state.selectedPersonalPatchId : state.selectedAcademicId);
  const select = usePersonalizationStore((state) => kind === "personal" ? state.selectPersonalPatch : state.selectAcademic);
  const [viewportRef, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", breakpoints: { "(max-width: 720px)": { dragFree: true } } });
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  const isPersonal = kind === "personal";

  useEffect(() => {
    if (!api) return;
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") api.scrollNext();
      if (event.key === "ArrowLeft") api.scrollPrev();
    };
    const node = api.rootNode();
    node.addEventListener("keydown", keyboard);
    return () => node.removeEventListener("keydown", keyboard);
  }, [api]);

  return (
    <div className={"patch-collection patch-collection-" + kind}>
      <div className="patch-collection-head"><div><p className="eyebrow">{eyebrow}</p><h3>{title}</h3><p>{isPersonal ? "Una opción personal para cada estudiante." : "Un emblema correspondiente a su bachillerato."} Los archivos oficiales aún no han sido entregados.</p></div>
        <div className="rail-controls"><button onClick={prev} aria-label={"Anterior " + title}><ArrowLeft size={16}/></button><button onClick={next} aria-label={"Siguiente " + title}><ArrowRight size={16}/></button></div>
      </div>
      <div className="embla patch-embla" ref={viewportRef} tabIndex={0}>
        <div className="embla__container patch-track">
          {items.map((item) => {
            const active = selectedId === item.id;
            return <div className="embla__slide patch-slide" key={item.id}>
              <motion.button type="button" layout aria-pressed={active} aria-label={"Elegir " + (isPersonal ? "parche personal " : "emblema académico ") + item.number} className={"patch-card " + (active ? "selected" : "")} onClick={() => select(active ? null : item.id)} whileTap={{ scale: 0.97 }}>
                <div className={"patch-art patch-art-" + kind}>
                  <div className="patch-art-inner"><span className="mono">{item.number}</span><b>{isPersonal ? "PERSONAL" : "ACADÉMICO"}</b><small>DISEÑO PENDIENTE</small></div>
                  <AnimatePresence>{active && <motion.span className="patch-selected-mark" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}><Check size={15}/></motion.span>}</AnimatePresence>
                </div>
                <div className="patch-card-copy"><span className="mono">{item.number} / {item.status}</span><strong>{item.label}</strong><small>{active ? "SELECCIONADO" : "TOCA PARA SELECCIONAR"}</small></div>
              </motion.button>
            </div>;
          })}
        </div>
      </div>
    </div>
  );
}

export function PatchGalleries() {
  const personal = usePersonalizationStore((state) => state.selectedPersonalPatchId);
  const academic = usePersonalizationStore((state) => state.selectedAcademicId);
  return (
    <section className="patch-section section-pad" id="parches">
      <div className="section-intro">
        <div><p className="eyebrow">04 / PATCH STUDIO</p><h2>MAKE IT<br/><em>YOURS.</em></h2></div>
        <p>Elige una opción académica y una personal. Las tarjetas actuales son marcadores de posición; no representan diseños, especialidades ni escudos oficiales.</p>
      </div>
      <PatchRail title="Diez diseños personales" eyebrow="01 / PERSONAL PATCHES" items={personalPatches} kind="personal"/>
      <PatchRail title="Nueve emblemas académicos" eyebrow="02 / ACADEMIC EMBLEMS" items={academicEmblems} kind="academic"/>
      <div className="patch-selection-summary">
        <div><span className="mono">TU SELECCIÓN ACTUAL</span><strong>{personal ? "Parche " + personal.slice(-2) : "Personal pendiente"}</strong></div>
        <Plus size={17}/>
        <div><span className="mono">IDENTIDAD ACADÉMICA</span><strong>{academic ? "Emblema " + academic.slice(-2) : "Bachillerato pendiente"}</strong></div>
        <a className="text-arrow" href="#personaliza">VER EN VARSITY <ArrowRight size={15}/></a>
      </div>
    </section>
  );
}
import { useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetUrl } from "../../data/products";
import { materials, type MaterialReference } from "../../data/materials";

gsap.registerPlugin(ScrollTrigger, useGSAP);



function MaterialThumbnail({
  item,
  selected,
  onSelect
}: {
  item: MaterialReference;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={"material-swatch" + (selected ? " is-selected" : "")}
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={"Seleccionar material " + item.name}
      data-material-swatch={item.code}
    >
      <span className="material-swatch-image">
        <img src={assetUrl(item.image)} alt="" loading="lazy" decoding="async" />
        <span className="material-swatch-number mono">{item.code}</span>
      </span>
      <span className="material-swatch-label">
        <strong>{item.name}</strong>
        <small>{item.family}</small>
      </span>
      {selected && <motion.span layoutId="material-swatch-active" className="material-swatch-indicator" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
    </button>
  );
}

export function MaterialLab() {
  const root = useRef<HTMLElement>(null);
  const [selectedCode, setSelectedCode] = useState("01");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const reduced = useReducedMotion();
  const [thumbRef, thumbApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
    breakpoints: {
      "(min-width: 1024px)": { active: false }
    }
  });
  const active = materials.find((item) => item.code === selectedCode) ?? materials[0];

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".material-feature-parallax img", { yPercent: 5, scale: 1.08 }, {
        yPercent: -5,
        scale: 1.025,
        ease: "none",
        scrollTrigger: {
          trigger: ".material-experience",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8
        }
      });
      gsap.fromTo(".material-editorial-number", { y: 44, autoAlpha: 0.18 }, {
        y: -24,
        autoAlpha: 0.82,
        ease: "none",
        scrollTrigger: {
          trigger: ".material-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7
        }
      });
    });
    return () => media.revert();
  }, { scope: root });

  const selectMaterial = (item: MaterialReference) => {
    setSelectedCode(item.code);
    setDetailsOpen(false);
    thumbApi?.scrollTo(Math.max(0, materials.findIndex((material) => material.code === item.code) - 2));
  };

  return (
    <section className="material-section section-pad" id="materiales" ref={root}>
      <div className="material-heading">
        <div>
          <p className="eyebrow">02 / THE MATERIAL ARCHIVE</p>
          <h2>TEXTURE IS<br/><em>IDENTITY.</em></h2>
        </div>
        <div className="material-heading-note">
          <span className="mono">09 TEXTILE STUDIES / 2027</span>
          <p>Nueve superficies. Tres prendas. Una identidad.</p>
        </div>
      </div>

      <div className="material-experience">
        <div className="material-feature">
          <div className="material-feature-topline">
            <span className="mono">ESTUDIO TEXTIL / {active.code}</span>
            <span className="material-reference-label"><i/> REFERENCIA TEXTIL VISUAL</span>
          </div>
          <div className="material-feature-frame">
            <span className="material-editorial-number" aria-hidden="true">{active.code}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className={"material-feature-parallax" + (active.imageFit === "contain" ? " fit-contain" : "")}
                key={active.code}
                initial={reduced ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
                transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={assetUrl(active.image)}
                  alt={"Referencia visual textil de " + active.name}
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
            </AnimatePresence>
            <button className="material-zoom-trigger" type="button" onClick={() => setZoomOpen(true)} aria-label={"Ampliar imagen " + active.name}>
              <Maximize2 size={17}/>
              <span>ZOOM</span>
            </button>
            <div className="material-feature-counter mono">{active.code} <i>/</i> 09</div>
          </div>
          <div className="material-feature-caption" aria-live="polite" aria-atomic="true" data-active-material={active.code}>
            <div>
              <p className="mono">{active.family}</p>
              <h3>{active.name}</h3>
              <span>{active.application}</span>
            </div>
            <div className="material-feature-actions">
              <span className="material-target">{active.target}</span>
              <button className="text-arrow" type="button" onClick={() => setDetailsOpen(true)}>FICHA TÉCNICA <ArrowUpRight size={15}/></button>
            </div>
          </div>
        </div>

        <aside className="material-swatches-panel">
          <div className="material-swatches-head">
            <span className="eyebrow">SELECCIONAR TEXTURA</span>
            <span className="mono">01—09</span>
          </div>
          <div className="material-swatches-grid" ref={thumbRef} aria-label="Referencias textiles; usa las flechas para recorrer las opciones">
            <div className="material-swatches-track">
              {materials.map((item) => (
                <div className="material-swatch-slide" key={item.code}>
                  <MaterialThumbnail
                    item={item}
                    selected={selectedCode === item.code}
                    onSelect={() => selectMaterial(item)}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="material-swatches-foot">
            <span className="mono">DESLIZA PARA EXPLORAR</span>
            <span className="mono">09 REFERENCIAS</span>
          </div>
        </aside>
      </div>

      <div className="material-status-footer">
        <span><i/> {active.status==="visual-reference"?"REFERENCIA VISUAL":active.status==="physical-sample-pending"?"MUESTRA FÍSICA PENDIENTE":"MUESTRA APROBADA"}</span>
        <span>MUESTRA FÍSICA · PENDIENTE</span>
        <span>PRODUCCIÓN · NO APROBADA</span>
      </div>

      <Dialog.Root open={zoomOpen} onOpenChange={setZoomOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="radix-overlay"/>
          <Dialog.Content className="material-zoom-dialog">
            <Dialog.Close className="dialog-close" aria-label="Cerrar"><X size={24}/></Dialog.Close>
            <Dialog.Title className="sr-only">{active.name} · ampliación de textura</Dialog.Title>
            <div className={"material-zoom-image" + (active.imageFit === "contain" ? " fit-contain" : "")}>
              <img src={assetUrl(active.image)} alt={"Referencia visual ampliada de " + active.name}/>
            </div>
            <Dialog.Description className="material-zoom-caption">
              <span className="mono">{active.code} / {active.family}</span>
              <strong>{active.name}</strong>
              <span>REFERENCIA TEXTIL VISUAL</span>
            </Dialog.Description>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={detailsOpen} onOpenChange={setDetailsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="radix-overlay"/>
          <Dialog.Content className="material-details-dialog">
            <Dialog.Close className="dialog-close" aria-label="Cerrar"><X size={24}/></Dialog.Close>
            <Dialog.Title className="material-details-title">
              <span className="mono">{active.code} / {active.family}</span>
              {active.name}
            </Dialog.Title>
            <Dialog.Description className="sr-only">Ficha de referencia visual y objetivos de desarrollo</Dialog.Description>
            <div className="material-details-grid">
              <img src={assetUrl(active.image)} alt={"Referencia " + active.name}/>
              <dl>
                <div><dt>APPLICATION</dt><dd>{active.application}</dd></div>
                <div><dt>DEVELOPMENT TARGET</dt><dd>{active.target}</dd></div>
                <div><dt>COMPOSITION</dt><dd>{active.composition}</dd></div>
                <div><dt>CONSTRUCTION</dt><dd>{active.construction}</dd></div>
                <div><dt>STATUS</dt><dd>VISUAL TEXTILE REFERENCE · physical sample and manufacturing approval pending</dd></div>
              </dl>
            </div>
            <p className="material-details-note">{active.note} · Fuente integrada: {active.sourceName}. Esta imagen no acredita muestra física ni resultado de ensayo.</p>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

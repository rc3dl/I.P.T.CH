import { useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetUrl } from "../../data/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type MaterialReference = {
  code: string;
  name: string;
  family: string;
  application: string;
  target: string;
  composition: string;
  image: string;
  imageFit?: "cover" | "contain";
  sourceName: string;
  construction: string;
  note: string;
};

const materials: MaterialReference[] = [
  {
    code: "01",
    name: "Piqué forest",
    family: "POLO / MAIN BODY",
    application: "Cuerpo verde del Polo institucional",
    target: "160–220 GSM · objetivo para poliéster sublimado",
    composition: "Poliéster 100%; interlock o piqué fino apto para sublimación. Confirmar construcción exacta.",
    image: "material-lab/01-pique-forest-green.avif",
    sourceName: "01.avif · referencia aportada",
    construction: "Referencia de superficie. El Polo requiere poliéster 100% compatible con sublimación; validar si el proveedor ofrece interlock o piqué fino.",
    note: "No describir el Polo como piqué de algodón sublimado. La sublimación de la propuesta requiere sustrato de poliéster."
  },
  {
    code: "02",
    name: "French Terry",
    family: "HOODIE / LOOPBACK",
    application: "Cuerpo y exterior de capucha del Hoodie",
    target: "Comparar muestras 260 / 280 / 300 GSM",
    composition: "80% algodón / 20% poliéster · mezcla inicial propuesta, no confirmada.",
    image: "material-lab/02-french-terry-green.webp",
    sourceName: "02.webp · referencia aportada",
    construction: "Punto French Terry con superficie exterior compacta y bucles interiores sin cepillar.",
    note: "El rango de gramaje corresponde a muestras a comparar para IPTCH, no a una medición de esta imagen."
  },
  {
    code: "03",
    name: "Melton forest",
    family: "VARSITY / BODY",
    application: "Cuerpo verde oscuro de la Varsity",
    target: "Melton lana/nylon 80/20 · referencia comercial 24 oz; g/m² por confirmar",
    composition: "Referencia principal: 80% lana / 20% nylon. Alternativa a muestrear: mezcla lana/poliéster 400–450 g/m².",
    image: "material-lab/03-melton-forest-green.webp",
    sourceName: "03.webp · referencia aportada",
    construction: "Melton de lana/nylon como referencia. Solicitar ficha que indique g/m² y base de medición de 24 oz; comparar mano, caída, pilling y estabilidad.",
    note: "La fotografía no confirma composición de fibras ni proveedor."
  },
  {
    code: "04",
    name: "Cream twill reference",
    family: "VARSITY / ALTERNATIVE REFERENCE",
    application: "Referencia textil alternativa; la especificación actual de mangas es PU mate tipo gamuza crema",
    target: "PU mate tipo gamuza · 0.8 mm de referencia; muestra pendiente",
    composition: "La imagen es sarga/twill y no representa el PU. Composición del PU y alternativa Melton crema por confirmar.",
    image: "material-lab/04-twill-cream.webp",
    sourceName: "04.webp · referencia aportada",
    construction: "La foto solo documenta sarga. No usarla como representación de la manga especificada; solicitar muestra de PU mate tipo gamuza crema de 0.8 mm o Melton crema alternativo.",
    note: "No presentar esta imagen como material aprobado de manga; la decisión actual es PU mate tipo gamuza, no sarga."
  },
  {
    code: "05",
    name: "Chenille",
    family: "VARSITY / GOTHIC I",
    application: "Referencia de técnica Chenille; la imagen contiene una letra S, no es el arte final de la I gótica",
    target: "Altura de pelo, densidad y borde por aprobar",
    composition: "Hilos, respaldo y entretela por especificar.",
    image: "material-lab/05-chenille-green-gold-cream.png",
    imageFit: "contain",
    sourceName: "05.png · referencia aportada",
    construction: "Aplicación de chenille de superficie elevada, con contorno bordado. Técnica decorativa distinta de Tackle Twill.",
    note: "Es una referencia de técnica; no representa un parche personal o académico oficial."
  },
  {
    code: "06",
    name: "Tackle Twill",
    family: "VARSITY / APPLIQUÉ",
    application: "CLASS OF 27 y letras aplicadas",
    target: "Capas, contorno y puntada por validar",
    composition: "Tejido de aplicación y soporte por especificar.",
    image: "material-lab/06-tackle-twill.jpg",
    sourceName: "06.jpg · referencia aportada",
    construction: "Piezas de tejido cortadas y aplicadas por capas, con contornos cosidos.",
    note: "Tackle Twill no es Chenille: no presenta el mismo pelo elevado ni la misma construcción."
  },
  {
    code: "07",
    name: "Rib 2×2 tricolor",
    family: "VARSITY / RIB",
    application: "Cuello, puños y cintura de Varsity",
    target: "Franjas verde, crema y dorado uniforme",
    composition: "Pendiente de proveedor y prueba de recuperación elástica.",
    image: "material-lab/07-rib-green-cream-gold.jpg",
    sourceName: "07.jpg · referencia aportada",
    construction: "Tejido de punto acanalado 2×2 con franjas integradas.",
    note: "Evaluar recuperación, torsión, unión a cuerpo y mangas y estabilidad tras lavado."
  },
  {
    code: "08",
    name: "Single Jersey ochre",
    family: "HOODIE / HOOD LINING",
    application: "Solo forro interior dorado de capucha",
    target: "160–190 GSM · objetivo de desarrollo",
    composition: "Pendiente de ficha técnica del proveedor.",
    image: "material-lab/08-single-jersey-ochre.jpg",
    sourceName: "08.jpg · referencia aportada",
    construction: "Punto Single Jersey ligero para forro. No es el tejido principal del Hoodie.",
    note: "No confundir con French Terry loopback ni transferir su gramaje al cuerpo de la prenda."
  },
  {
    code: "09",
    name: "Gold laurel embroidery",
    family: "DECORATION / GOLD THREAD",
    application: "Laureles dorados del Polo y la Varsity",
    target: "Prueba de puntada y legibilidad pendiente",
    composition: "Tipo de hilo, título, soporte y entretela por confirmar.",
    image: "material-lab/09-gold-laurel-embroidery.webp",
    sourceName: "09.webp · referencia aportada",
    construction: "Bordado dorado sobre tejido verde; evaluar densidad, dirección de puntada, relieve y reverso.",
    note: "La foto no demuestra composición de hilo, solidez de color ni aprobación de fabricación."
  }
];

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
      "(min-width: 900px)": { active: false }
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
            <span className="mono">MATERIAL STUDY / {active.code}</span>
            <span className="material-reference-label"><i/> VISUAL TEXTILE REFERENCE</span>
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
          <div className="material-feature-caption">
            <div>
              <p className="mono">{active.family}</p>
              <h3>{active.name}</h3>
              <span>{active.application}</span>
            </div>
            <div className="material-feature-actions">
              <span className="material-target">{active.target}</span>
              <button className="text-arrow" type="button" onClick={() => setDetailsOpen(true)}>TECHNICAL DETAILS <ArrowUpRight size={15}/></button>
            </div>
          </div>
        </div>

        <aside className="material-swatches-panel">
          <div className="material-swatches-head">
            <span className="eyebrow">SELECT A SURFACE</span>
            <span className="mono">01—09</span>
          </div>
          <div className="material-swatches-grid" ref={thumbRef}>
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
            <span className="mono">DRAG TO EXPLORE</span>
            <span className="mono">09 REFERENCES</span>
          </div>
        </aside>
      </div>

      <div className="material-status-footer">
        <span><i/> VISUAL TEXTILE REFERENCE</span>
        <span>PHYSICAL SAMPLE REQUEST / PENDING</span>
        <span>PRODUCTION APPROVAL / NOT APPROVED</span>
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
              <span>VISUAL TEXTILE REFERENCE</span>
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

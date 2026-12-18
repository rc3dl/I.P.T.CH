import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { GarmentFlat } from "../components/garments/GarmentFlat";
import { AnnotatedGarment } from "../components/garments/AnnotatedGarment";
import { PatchArtwork } from "../components/layout/PatchArtwork";
import { StatusTag } from "../components/ui/StatusTag";
import { products, assetUrl, type ProductId } from "../data/products";
import { materials } from "../data/materials";
import { personalPatches } from "../data/patches";
import { stages } from "../data/stages";

const rail: { id: ProductId; role: string }[] = [
  { id: "polo", role: "La prenda ligera del día a día" },
  { id: "varsity", role: "La pieza insignia" },
  { id: "hoodie", role: "Comodidad con identidad" }
];

function Hero() {
  return (
    <section className="hero theme-melton" aria-labelledby="hero-title" style={{ ["--hero-texture" as string]: `url(${assetUrl("material-lab/03-melton-forest-green.webp")})` }}>
      <div className="wrap">
        <div className="hero__top">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-line">Promoción</span>
            <span className="hero__year numerals" aria-label="2027">2027</span>
          </h1>
          <div className="hero__intro">
            <p className="lede">Tres prendas propias para la promoción que se gradúa del Instituto Profesional y Técnico de La Chorrera.</p>
            <p className="soft">Polo, Varsity y Hoodie están en etapa de diseño. Aquí verás cómo son, de qué estarían hechas y qué falta para fabricarlas.</p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="coleccion.html">Ver la colección</a>
              <a className="btn" href="transparencia.html">Qué está confirmado</a>
            </div>
          </div>
        </div>
        <ul className="hero__rail" aria-label="Las tres prendas">
          {rail.map((item, i) => {
            const product = products.find((p) => p.id === item.id)!;
            return (
              <li key={item.id} className={`hero__garment hero__garment--${item.id}`}>
                <a href={`${item.id}.html`} className="hero__garment-link">
                  <svg className="hero__hanger" viewBox="0 0 120 34" aria-hidden="true">
                    <path d="M60 18 V10 a5 5 0 1 1 5 -5" />
                    <path d="M8 32 L60 18 L112 32" />
                  </svg>
                  <span className="hero__flat" style={{ ["--flat-delay" as string]: `${i * 180}ms` }}>
                    <GarmentFlat garment={item.id} draw />
                  </span>
                  <span className="hero__label">
                    <strong>{product.name}</strong>
                    <span>{item.role}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="hero__note">Dibujos técnicos de la propuesta. Las líneas discontinuas marcan zonas cuyo arte o ubicación aún no está aprobado.</p>
      </div>
    </section>
  );
}

function GarmentReader() {
  const [tab, setTab] = useState<ProductId>("varsity");
  const reduce = useReducedMotion();
  return (
    <section className="reader theme-sleeve section" aria-labelledby="reader-title">
      <div className="wrap">
        <div className="reader__head">
          <h2 id="reader-title" className="h2">Lee cada prenda de cerca</h2>
          <p className="soft">Cada punto es una decisión de diseño. La etiqueta dice si ya está decidida o si todavía depende de una muestra o de una aprobación.</p>
        </div>
        <Tabs.Root value={tab} onValueChange={(value) => setTab(value as ProductId)}>
          <Tabs.List className="reader__tabs" aria-label="Elige una prenda">
            {products.map((product) => (
              <Tabs.Trigger key={product.id} value={product.id} className="reader__tab">{product.name}</Tabs.Trigger>
            ))}
          </Tabs.List>
          {products.map((product) => (
            <Tabs.Content key={product.id} value={product.id} className="reader__panel" forceMount hidden={tab !== product.id}>
              <AnimatePresence mode="wait" initial={false}>
                {tab === product.id && (
                  <motion.div
                    key={product.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(2px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduce ? { opacity: 0, transition: { duration: 0.12 } } : { opacity: 0, filter: "blur(2px)", transition: { duration: 0.14, ease: [0.23, 1, 0.32, 1] } }}
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <p className="reader__tagline">{product.tagline}</p>
                    <AnnotatedGarment garment={product.id} />
                    <a className="link-arrow" href={`${product.id}.html`}>Abrir la ficha completa de {product.name} <ArrowRight size={18} aria-hidden="true" /></a>
                  </motion.div>
                )}
              </AnimatePresence>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}

function Progress() {
  return (
    <section className="progress theme-melton-deep section" aria-labelledby="progress-title">
      <div className="wrap">
        <div className="progress__head">
          <h2 id="progress-title" className="h2">Dónde está el proyecto hoy</h2>
          <p className="lede">Las tres prendas siguen en la primera etapa. Ninguna se ha fabricado ni hay muestras físicas.</p>
        </div>
        <ol className="track" aria-label="Etapas de desarrollo">
          {stages.map((stage, i) => (
            <li key={stage.id} className={"track__stage" + (stage.current ? " is-current" : "")} aria-current={stage.current ? "step" : undefined}>
              <span className="track__num numerals">{i + 1}</span>
              <span className="track__name">{stage.name}</span>
              <span className="track__state">{stage.current ? "Aquí estamos" : stage.stateLabel}</span>
            </li>
          ))}
        </ol>
        <div className="progress__links">
          <a className="link-arrow" href="proceso.html">Cómo se pasa de una etapa a otra <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="link-arrow" href="transparencia.html">Registro de lo confirmado y lo pendiente <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function MaterialsStrip() {
  return (
    <section className="strip theme-sleeve-deep section" aria-labelledby="strip-title">
      <div className="wrap strip__head">
        <h2 id="strip-title" className="h2">Nueve telas de referencia</h2>
        <p className="soft">Fotografías aportadas para orientar el diseño. No son muestras recibidas: la composición y el gramaje se confirmarán con fichas técnicas.</p>
        <a className="link-arrow" href="materiales.html">Ver el muestrario <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <ul className="strip__row" aria-label="Referencias textiles">
        {materials.map((m) => (
          <li key={m.code} className="strip__item">
            <a href={`materiales.html#ref-${m.code}`}>
              <span className={"swatch" + (m.imageFit === "contain" ? " swatch--contain" : "")}>
                <img src={assetUrl(m.image)} alt="" loading="lazy" decoding="async" width={240} height={240} />
              </span>
              <span className="strip__name">{m.name}</span>
              <span className="strip__use">{m.products.map((p) => products.find((x) => x.id === p)!.name).join(" y ")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PatchesAndCommunity() {
  return (
    <section className="split theme-melton section" aria-label="Parches y Comunidad">
      <div className="wrap split__grid">
        <article className="split__patches">
          <h2 className="h2">Parches</h2>
          <p className="soft">Diez motivos personales y cinco programas académicos para la Varsity. Todos son propuestas: el arte final necesita aprobación.</p>
          <ul className="split__marks" aria-label="Motivos personales propuestos">
            {personalPatches.slice(0, 6).map((patch) => (
              <li key={patch.id}><PatchArtwork id={patch.id} kind="personal" /><span>{patch.label}</span></li>
            ))}
          </ul>
          <div className="split__foot">
            <StatusTag status="pendiente" label="Arte pendiente" />
            <a className="link-arrow" href="parches.html">Ver la galería de parches <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        </article>
        <article className="split__community theme-sleeve">
          <p className="split__grade numerals" aria-hidden="true">12°</p>
          <h2 className="h2">Comunidad</h2>
          <p>¿Tienes otra idea para una prenda o un detalle de la promoción? Prepara tu propuesta y revisa cómo se vería en la galería de compañeros.</p>
          <p className="soft">Por ahora la vista previa se queda en tu dispositivo: no se publica ni se envía.</p>
          <a className="btn btn--solid" href="comunidad.html">Preparar una propuesta</a>
        </article>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <PageFrame title="Inicio">
      <Hero />
      <GarmentReader />
      <Progress />
      <MaterialsStrip />
      <PatchesAndCommunity />
    </PageFrame>
  );
}


import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { PhotoInterlude } from "../components/ui/PhotoInterlude";
import { editorialImages, imageSrcSet, type EditorialSlot } from "../data/editorialImages";
import { AnnotatedGarment } from "../components/garments/AnnotatedGarment";
import { PatchArtwork } from "../components/layout/PatchArtwork";
import { StatusTag } from "../components/ui/StatusTag";
import { products, assetUrl, type ProductId } from "../data/products";
import { materials } from "../data/materials";
import { personalPatches } from "../data/patches";
import { stages } from "../data/stages";

const trio: { id: ProductId; slot: EditorialSlot; role: string }[] = [
  { id: "polo", slot: "render-polo", role: "La prenda ligera del día a día" },
  { id: "varsity", slot: "render-varsity", role: "La pieza insignia" },
  { id: "hoodie", slot: "render-hoodie", role: "Comodidad con identidad" }
];

function Hero() {
  const bg = editorialImages["hero-fondo"];
  return (
    <section className="opening theme-melton" aria-labelledby="hero-title">
      <div className="opening__bg" aria-hidden="true">
        <img src={assetUrl(bg.src)} srcSet={imageSrcSet(bg)} sizes="100vw" alt="" width={bg.width} height={bg.height} fetchPriority="high" decoding="async" style={{ objectPosition: bg.focus }} />
      </div>
      <div className="wrap opening__grid">
        <div className="opening__copy">
          <p className="eyebrow">Promoción 2027</p>
          <h1 id="hero-title" className="opening__title serif-display">
            <span className="opening__line"><span>Tres prendas.</span></span>
            <em className="opening__line"><span>Una generación.</span></em>
          </h1>
          <p className="opening__sub">Polo, Varsity y Hoodie: la colección propia de la promoción que se gradúa del Instituto Profesional y Técnico de La Chorrera. Hoy, en etapa de diseño.</p>
          <div className="opening__actions">
            <a className="btn btn--solid" href="coleccion.html">Ver la colección <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn" href="materiales.html">Conocer los materiales</a>
          </div>
          <a className="opening__cue" href="#explora"><span>Descubre más</span> <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <ul className="opening__trio" aria-label="Las tres prendas">
          {trio.map((item) => {
            const product = products.find((p) => p.id === item.id)!;
            const image = editorialImages[item.slot];
            return (
              <li key={item.id} className={`opening__piece opening__piece--${item.id}`}>
                <a href={`${item.id}.html`}>
                  <span className="opening__frame">
                    <img src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} decoding="async" style={{ objectPosition: image.focus }} />
                  </span>
                  <span className="opening__label">
                    <strong>{product.name}</strong>
                    <span>{item.role}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="wrap opening__note">
        <span>Renders conceptuales de la propuesta: ninguna prenda está fabricada todavía.</span>
        {bg.credit && <span>Fondo: Old Royal Naval College, Greenwich (no es el IPTCH) · <a href={bg.credit.page} target="_blank" rel="noopener">{bg.credit.author}</a>, {bg.credit.license}</span>}
      </p>
    </section>
  );
}

const doors: { href: string; slot: EditorialSlot; title: string; text: string }[] = [
  { href: "materiales.html", slot: "textil-melton", title: "Materiales", text: "Nueve telas de referencia, de la lana Melton al punto tricolor." },
  { href: "parches.html", slot: "textil-laurel", title: "Parches", text: "Diez motivos personales y cinco programas académicos." },
  { href: "comunidad.html", slot: "comunidad", title: "Comunidad", text: "Propuestas de la promoción de 12°, con vista previa local." }
];

function Doors() {
  return (
    <section id="explora" className="doors theme-sleeve" aria-label="Explora el proyecto">
      <ul className="wrap doors__row">
        {doors.map((door) => {
          const image = editorialImages[door.slot];
          return (
            <li key={door.href} className="door">
              <a href={door.href}>
                <span className="door__media">
                  <img src={assetUrl(image.src)} srcSet={imageSrcSet(image)} sizes="(min-width: 900px) 30vw, 90vw" alt="" width={image.width} height={image.height} loading="lazy" decoding="async" style={{ objectPosition: image.focus }} />
                </span>
                <span className="door__text">
                  <strong className="door__title">{door.title}</strong>
                  <span>{door.text}</span>
                </span>
                <span className="door__go" aria-hidden="true"><ArrowRight size={20} /></span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function GarmentReader() {
  const [tab, setTab] = useState<ProductId>("varsity");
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
              {tab === product.id && (
                  <div className="reader__body">
                    <p className="reader__tagline">{product.tagline}</p>
                    <AnnotatedGarment garment={product.id} />
                    <a className="link-arrow" href={`${product.id}.html`}>Abrir la ficha completa de {product.name} <ArrowRight size={18} aria-hidden="true" /></a>
                  </div>
                )}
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
      <Doors />
      <GarmentReader />
      <PhotoInterlude slot="territorio" title={<>Desde La Chorrera, <em>Panamá Oeste.</em></>} text="La colección nace en el instituto técnico de la ciudad y se piensa para quienes se gradúan en 2027." />
      <Progress />
      <MaterialsStrip />
      <PatchesAndCommunity />
    </PageFrame>
  );
}


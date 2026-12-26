import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { PhotoInterlude } from "../components/ui/PhotoInterlude";
import { EditorialPhoto } from "../components/ui/EditorialPhoto";
import { Flourish, Laurel } from "../components/ui/Laurel";
import { BlurText } from "../components/reactbits/BlurText";
import { TiltedCard } from "../components/reactbits/TiltedCard";
import { editorialImages, imageSrcSet, type EditorialSlot } from "../data/editorialImages";
import { AnnotatedGarment } from "../components/garments/AnnotatedGarment";
import { StatusTag } from "../components/ui/StatusTag";
import { products, assetUrl, type ProductId } from "../data/products";
import { materials } from "../data/materials";
import { personalPatches, academicEmblems } from "../data/patches";

const MODEL_NOTE = "Fotografías de la propuesta: modelos y prendas generados digitalmente. Ninguna prenda está fabricada todavía.";

function Hero() {
  const photo = editorialImages["modelo-varsity-frente-espalda-b"];
  return (
    <section className="opening theme-melton" aria-labelledby="hero-title">
      <div className="wrap opening__grid">
        <div className="opening__copy">
          <p className="opening__eyebrow"><Laurel size="sm" /> <span>Promoción 2027 · IPT de La Chorrera</span></p>
          <h1 id="hero-title" className="opening__title serif-display">
            <span className="opening__line"><BlurText text="Tres prendas." trigger="load" delay={90} stepDuration={0.42} blur={8} distance={28} direction="bottom" /></span>
            <em className="opening__line"><BlurText text="Una generación." trigger="load" delay={90} stepDuration={0.42} blur={8} distance={28} direction="bottom" staggerFrom="start" /></em>
          </h1>
          <p className="opening__sub">Polo, Varsity y Hoodie: la colección propia de la promoción que se gradúa del Instituto Profesional y Técnico de La Chorrera. Hoy, en etapa de diseño.</p>
          <div className="opening__actions">
            <a className="btn btn--solid" href="coleccion.html">Ver la colección <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn" href="materiales.html">Conocer los materiales</a>
          </div>
        </div>
        <figure className="opening__visual">
          <div className="opening__arch">
            <img
              src={assetUrl(photo.src)}
              srcSet={imageSrcSet(photo)}
              sizes="(min-width: 1021px) 46vw, 100vw"
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption className="opening__note">{MODEL_NOTE}</figcaption>
        </figure>
      </div>
      <a className="wrap opening__cue" href="#coleccion"><span>Descubre la colección</span> <ArrowDown size={18} aria-hidden="true" /></a>
    </section>
  );
}

const trio: { id: ProductId; slot: EditorialSlot; role: string }[] = [
  { id: "polo", slot: "modelo-polo-de-pie", role: "La prenda del día a día" },
  { id: "varsity", slot: "modelo-varsity-pareja", role: "La pieza insignia" },
  { id: "hoodie", slot: "modelo-hoodie-nombres", role: "Comodidad con identidad" }
];

function Collection() {
  return (
    <section id="coleccion" className="trio theme-sleeve section" aria-labelledby="trio-title">
      <div className="wrap">
        <div className="trio__head">
          <Flourish className="flourish--start" />
          <h2 id="trio-title" className="h2">La colección <em>de la Promoción 2027.</em></h2>
          <p className="soft">Tres prendas pensadas juntas, con los mismos colores y el mismo bordado. Toca una para ver su ficha completa.</p>
        </div>
        <ul className="opening__trio trio__row" aria-label="Las tres prendas">
          {trio.map((item) => {
            const product = products.find((p) => p.id === item.id)!;
            const image = editorialImages[item.slot];
            return (
              <li key={item.id} className={`trio__item trio__item--${item.id}`}>
                <a href={`${item.id}.html`}>
                  <TiltedCard
                    className="trio__card"
                    containerWidth="100%"
                    containerHeight="auto"
                    imageWidth="100%"
                    imageHeight="100%"
                    radius="999px 999px 6px 6px"
                    rotateAmplitude={7}
                    scaleOnHover={1.02}
                    glare={0.22}
                    glareColor="#dcbd70"
                    shadow={0.35}
                    parallax={0.6}
                    gyroscope={false}
                    intro={false}
                  >
                    <img
                      className="trio__img"
                      src={assetUrl(image.src)}
                      srcSet={imageSrcSet(image)}
                      sizes="(min-width: 860px) 31vw, 78vw"
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </TiltedCard>
                  <span className="trio__label">
                    <strong>{product.name}</strong>
                    <span>{item.role}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="trio__note">{MODEL_NOTE}</p>
      </div>
    </section>
  );
}

const doors: { href: string; slot: EditorialSlot; title: string; text: string }[] = [
  { href: "materiales.html", slot: "textil-melton", title: "Materiales", text: "Nueve telas de referencia, de la lana Melton al punto tricolor." },
  { href: "parches.html", slot: "parches", title: "Parches", text: "Diez motivos personales y un parche por especialidad." },
  { href: "comunidad.html", slot: "comunidad", title: "Comunidad", text: "Propuestas de la promoción de 12°, con vista previa local." }
];

function Doors() {
  return (
    <section id="explora" className="doors theme-melton-deep section-tight" aria-label="Explora el proyecto">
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
          <h2 id="reader-title" className="h2">Lee cada prenda <em>de cerca.</em></h2>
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

/** Las especialidades del instituto: solo sus nombres, tal como figuran en el registro del proyecto. */
function Especialidades() {
  return (
    <section className="bach theme-melton section" aria-labelledby="bach-title">
      <div className="wrap bach__grid">
        <EditorialPhoto slot="bachilleres-inicio" shape="arch" ratio="4 / 5" sizes="(min-width: 860px) 38vw, 90vw" className="bach__photo" />
        <div className="bach__copy">
          <Laurel size="md" />
          <h2 id="bach-title" className="h2">Doce especialidades, <em>una promoción.</em></h2>
          <p className="lede">La propuesta de la Varsity lleva un parche académico en la manga derecha: uno por cada especialidad.</p>
          <p className="soft">Los nombres exactos los confirmará el instituto.</p>
          <ol className="bach__list">
            {academicEmblems.map((program) => (
              <li key={program.id}>
                <span className="bach__num numerals" aria-hidden="true">{program.number}</span>
                <span className="bach__name">{program.label}</span>
              </li>
            ))}
          </ol>
          <a className="link-arrow" href="parches.html">Ver los parches por especialidad <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function MaterialsStrip() {
  return (
    <section className="strip theme-sleeve-deep section" aria-labelledby="strip-title">
      <div className="wrap strip__head">
        <h2 id="strip-title" className="h2">Nueve telas <em>de referencia.</em></h2>
        <p className="soft">Siete fotografías y dos detalles de nuestros renders para orientar el diseño. No son muestras recibidas: la composición y el gramaje se confirmarán con fichas técnicas.</p>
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
  const community = editorialImages["inicio-comunidad"];
  return (
    <section className="split theme-sleeve section" aria-label="Parches y Comunidad">
      <div className="wrap split__grid">
        <article className="split__patches">
          <h2 className="h2">Parches <em>que se eligen.</em></h2>
          <p className="soft">Diez motivos personales para el pecho de la Varsity y un parche por especialidad para la manga. El arte final todavía no existe: hasta que llegue, cada parche se muestra solo con su nombre.</p>
          <ul className="split__marks" aria-label="Motivos personales propuestos">
            {personalPatches.slice(0, 6).map((patch) => (
              <li key={patch.id}>
                <span className="patch-tile">
                  <span className="patch-tile__num">{patch.number}</span>
                  <span className="patch-tile__name">{patch.label}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="split__foot">
            <StatusTag status="pendiente" label="Arte por entregar" />
            <a className="link-arrow" href="parches.html">Ver la galería de parches <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        </article>
        <article className="split__community theme-melton">
          <div className="split__community-media" aria-hidden="true">
            <img src={assetUrl(community.src)} srcSet={imageSrcSet(community)} sizes="(min-width: 960px) 40vw, 100vw" alt="" width={community.width} height={community.height} loading="lazy" decoding="async" style={{ objectPosition: community.focus }} />
          </div>
          <p className="split__grade numerals" aria-hidden="true">12°</p>
          <h2 className="h2">Comunidad</h2>
          <p>¿Tienes otra idea para una prenda o un detalle de la promoción? Prepara tu propuesta y revisa cómo se vería en la galería de compañeros.</p>
          <p className="soft">Por ahora la vista previa se queda en tu dispositivo: no se publica ni se envía.</p>
          <a className="btn btn--solid" href="comunidad.html">Preparar una propuesta</a>
          <p className="split__credit">Foto de ambiente: {community.credit?.author}, {community.credit?.license}</p>
        </article>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <PageFrame title="Inicio">
      <Hero />
      <Collection />
      <Doors />
      <GarmentReader />
      <PhotoInterlude slot="territorio" title={<>Desde La Chorrera, <em>Panamá Oeste.</em></>} text="La colección nace en el instituto técnico de la ciudad y se piensa para quienes se gradúan en 2027." />
      <Especialidades />
      <MaterialsStrip />
      <PatchesAndCommunity />
    </PageFrame>
  );
}

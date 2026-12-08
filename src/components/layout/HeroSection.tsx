import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { assetUrl } from "../../data/products";

/**
 * Imagen opcional: mientras el archivo no exista se muestra el espacio vacío elegante.
 * Para activar una foto basta con copiarla en /assets/hero/ con el nombre indicado.
 */
function Slot({ file, alt, empty }: { file: string; alt: string; empty: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  return <>
    {!ready && empty}
    <img src={assetUrl(file)} alt={ready ? alt : ""} style={{ opacity: ready ? 1 : 0 }} onLoad={() => setReady(true)} onError={() => setReady(false)} decoding="async" />
  </>;
}

const cards = [
  { href: "materiales.html", title: "Material Lab", text: "Explora nuestras 9 referencias textiles", file: "hero/card-material-lab.webp", alt: "Textil verde bosque en detalle" },
  { href: "parches.html", title: "Parches", text: "Personaliza tu estilo", file: "hero/card-parches.webp", alt: "Parche bordado con laurel dorado" },
  { href: "configurador.html", title: "Configurador", text: "Diseña tu Varsity", file: "hero/card-configurador.webp", alt: "Puño de chaqueta Varsity con franjas" }
];

export function HeroSection() {
  return <section className="ed-hero" id="inicio">
    <div className="ed-photo">
      <Slot file="hero/hero-promocion-2027.webp" alt="Estudiantes de la Promoción 2027 con polo, Varsity y hoodie IPTCH"
        empty={<div className="ed-photo-empty"><span>Fotografía principal de la promoción · 2400 × 1600 · assets/hero/hero-promocion-2027.webp</span></div>} />
    </div>
    <div className="ed-copy ed-load">
      <p className="eyebrow">Promoción 2027</p>
      <h1><span>Más que</span><span>una generación.</span><em>Una identidad.</em></h1>
      <p className="ed-sub">Diseño. Calidad. Legado.</p>
      <div className="ed-actions">
        <a className="button-gold" href="coleccion.html">Explorar Colección <ArrowRight size={19}/></a>
        <a className="button-ghost" href="materiales.html">Conocer Materiales</a>
      </div>
    </div>
    <a className="ed-cue" href="coleccion.html"><i aria-hidden="true"/>Descubre más <b aria-hidden="true"/><ArrowRight size={17} style={{ transform: "rotate(90deg)" }}/></a>
    <nav className="ed-cards" aria-label="Explorar la colección">
      {cards.map(c => <a className="ed-card" href={c.href} key={c.href}>
        <Slot file={c.file} alt={c.alt} empty={<span className="ed-card-empty" aria-hidden="true"/>} />
        <span className="ed-card-copy"><strong>{c.title}</strong><span>{c.text}</span></span>
        <span className="ed-card-go" aria-hidden="true"><ArrowRight size={21}/></span>
      </a>)}
    </nav>
  </section>;
}

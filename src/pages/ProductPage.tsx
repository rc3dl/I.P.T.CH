import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { AnnotatedGarment } from "../components/garments/AnnotatedGarment";
import { StatusTag } from "../components/ui/StatusTag";
import { products, assetUrl, type ProductId } from "../data/products";
import { materials } from "../data/materials";
import type { EditorialSlot } from "../data/editorialImages";
import { Lookbook } from "../components/ui/Lookbook";
import { varsityPatchSlots, varsityDistributionNote } from "../data/garment-placement";

const headPhoto: Record<ProductId, EditorialSlot> = {
  polo: "modelo-polo-de-pie",
  varsity: "modelo-varsity-pareja",
  hoodie: "modelo-hoodie-boina"
};

const lookbook: Record<ProductId, EditorialSlot[]> = {
  polo: ["modelo-polo-sentados", "modelo-polo-de-pie"],
  varsity: ["modelo-varsity-frente-espalda", "modelo-varsity-frente-espalda-b", "modelo-varsity-pareja"],
  hoodie: ["modelo-hoodie-nombres", "modelo-hoodie-pareja", "modelo-hoodie-boina"]
};

const roles: Record<ProductId, string> = {
  polo: "La prenda del día a día.",
  varsity: "El centro de la colección.",
  hoodie: "Comodidad con identidad."
};

export function ProductPage({ id }: { id: ProductId }) {
  const index = products.findIndex((p) => p.id === id);
  const product = products[index];
  const prev = products[(index + products.length - 1) % products.length];
  const next = products[(index + 1) % products.length];
  const related = materials.filter((m) => m.products.includes(id));

  return (
    <PageFrame title={product.name}>
      <PageHead
        crumb={{ href: "coleccion.html", label: "Colección" }}
        image={headPhoto[id]}
        arch
        theme="melton-deep"
        eyebrow={`Prenda ${index + 1} de ${products.length}`}
        title={<>{product.name}<em>{roles[id]}</em></>}
        intro={<><p>{product.tagline}</p><p className="soft">{product.intendedUse}</p></>}
      />

      <Lookbook slots={lookbook[id]} name={product.name} />

      <section className="theme-sleeve section" aria-labelledby="drawing-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="drawing-title" className="h2">La prenda, <em>punto por punto.</em></h2>
            <p className="soft">Render frontal del diseño. Toca un número o una nota para ubicarla en la prenda.</p>
          </div>
          <AnnotatedGarment garment={id} />
        </div>
      </section>

      <section className="theme-sleeve-deep section" aria-labelledby="spec-title">
        <div className="wrap product-spec">
          <div className="product-spec__intro">
            <h2 id="spec-title" className="h2">Construcción propuesta</h2>
            <p>{product.description}</p>
            <StatusTag status="propuesta" label="Pendiente de ficha técnica y muestra" />
          </div>
          <dl className="spec-list">
            {product.construction.map((row) => (
              <div key={row.label} className="spec-list__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {id === "varsity" && (
        <section className="theme-melton section" aria-labelledby="placement-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="placement-title" className="h2">Dónde irían las insignias</h2>
              <p className="soft">{varsityDistributionNote}</p>
            </div>
            <ul className="placement">
              {varsityPatchSlots.map((slot) => (
                <li key={slot.id}>
                  <span className="placement__label">{slot.label}</span>
                  <span className="placement__where">{slot.description}</span>
                  <StatusTag status="pendiente" label="Por aprobar" />
                </li>
              ))}
            </ul>
            <a className="link-arrow" href="parches.html">Ver las propuestas de parches <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        </section>
      )}

      <section className="theme-sleeve section" aria-labelledby="materials-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="materials-title" className="h2">Telas de referencia</h2>
            <p className="soft">Fotografías aportadas para orientar el diseño. No son muestras recibidas ni aprobadas.</p>
          </div>
          <ul className="mini-swatches">
            {related.map((m) => (
              <li key={m.code}>
                <a href={`materiales.html#ref-${m.code}`}>
                  <span className={"swatch" + (m.imageFit === "contain" ? " swatch--contain" : "")}><img src={assetUrl(m.image)} alt="" loading="lazy" decoding="async" width={200} height={200} /></span>
                  <span className="mini-swatches__name">{m.name}</span>
                  <span className="mini-swatches__use">{m.application}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-melton-deep section" aria-labelledby="sheet-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="sheet-title" className="h2">Lámina de diseño</h2>
            <p className="soft">Visualización digital del diseño vigente, frente y espalda. Es un render conceptual: no es una fotografía de una prenda fabricada.</p>
          </div>
          <div className="design-sheet">
            <figure>
              <img src={assetUrl(product.front)} alt={`Render conceptual de ${product.name}, vista frontal`} loading="lazy" decoding="async" />
              <figcaption>Frente <StatusTag status="referencia" label="Render" /></figcaption>
            </figure>
            <figure>
              <img src={assetUrl(product.back)} alt={`Render conceptual de ${product.name}, vista posterior`} loading="lazy" decoding="async" />
              <figcaption>Espalda <StatusTag status="referencia" label="Render" /></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <nav className="garment-pager theme-melton" aria-label="Otras prendas">
        <div className="wrap garment-pager__row">
          <a href={`${prev.id}.html`}><ArrowLeft size={20} aria-hidden="true" /><span><small>Anterior</small>{prev.name}</span></a>
          <a href={`${next.id}.html`} className="garment-pager__next"><span><small>Siguiente</small>{next.name}</span><ArrowRight size={20} aria-hidden="true" /></a>
        </div>
      </nav>
    </PageFrame>
  );
}

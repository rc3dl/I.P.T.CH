import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { materials } from "../data/materials";
import { products, assetUrl } from "../data/products";

const garmentName = (id: string) => products.find((p) => p.id === id)?.name ?? id;

export function MaterialsPage() {
  const chenille = materials.find((m) => m.code === "05")!;
  const twill = materials.find((m) => m.code === "06")!;
  return (
    <PageFrame title="Materiales">
      <PageHead
        layout="cover"
        image="textil-melton"
        eyebrow="Materiales"
        title={<>El muestrario<em>de la colección.</em></>}
        intro={
          <>
            <p>Siete fotografías de telas y técnicas y dos detalles de nuestros renders que orientan el diseño de la colección.</p>
            <p className="soft">Son referencias visuales, no muestras recibidas. Una imagen no demuestra composición, gramaje ni solidez del color: eso lo confirmarán las fichas técnicas y las muestras físicas.</p>
          </>
        }
      >
        <div className="materials-head-tag"><StatusTag status="referencia" label="Las 9: referencia visual" /></div>
      </PageHead>

      <section className="theme-sleeve section" aria-label="Fichas del muestrario">
        <div className="wrap">
          <ol className="swatchbook">
            {materials.map((m) => (
              <li key={m.code} id={`ref-${m.code}`} className="sample">
                <span className={"swatch sample__swatch" + (m.imageFit === "contain" ? " swatch--contain" : "")}>
                  <img src={assetUrl(m.image)} alt={`Referencia visual: ${m.name}`} loading="lazy" decoding="async" width={480} height={480} />
                </span>
                <div className="sample__tag">
                  <p className="sample__code numerals">Ref. {m.code}</p>
                  <h2 className="sample__name">{m.name}</h2>
                  <p className="sample__for">{m.products.map(garmentName).join(" y ")} · {m.application}</p>
                  <dl className="sample__data">
                    <div><dt>Objetivo</dt><dd>{m.target}</dd></div>
                    <div><dt>Composición</dt><dd>{m.composition}</dd></div>
                    <div><dt>Construcción</dt><dd>{m.construction}</dd></div>
                  </dl>
                  <p className="sample__note">{m.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-melton section" aria-labelledby="techniques-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="techniques-title" className="h2">Chenille no es Tackle Twill</h2>
            <p className="soft">Las dos aparecen en la Varsity y se confunden a menudo. Son técnicas distintas, con construcción y acabado distintos.</p>
          </div>
          <div className="versus">
            {[chenille, twill].map((m) => (
              <article key={m.code} className="versus__item">
                <span className={"swatch" + (m.imageFit === "contain" ? " swatch--contain" : "")}><img src={assetUrl(m.image)} alt={`Referencia visual de ${m.name}`} loading="lazy" decoding="async" width={400} height={400} /></span>
                <h3 className="h3">{m.name}</h3>
                <p>{m.construction}</p>
                <p className="soft">{m.application}.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

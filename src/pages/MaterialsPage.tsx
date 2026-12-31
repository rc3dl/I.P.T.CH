import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { materials } from "../data/materials";
import { products, assetUrl } from "../data/products";

const garmentName = (id: string) => products.find((p) => p.id === id)?.name ?? id;

export function MaterialsPage() {
  return (
    <PageFrame title="Materiales">
      <PageHead
        layout="cover"
        image="textil-melton"
        eyebrow="Materiales"
        title={<>Las telas<em>que queremos probar.</em></>}
        intro={
          <>
            <p>Cinco fotos de telas y cuatro detalles de los diseños.</p>
            <p className="soft">Todavía no tenemos muestras en la mano. La tela, el peso y el color se confirman cuando lleguen.</p>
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
    </PageFrame>
  );
}

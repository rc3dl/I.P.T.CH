import { ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { EditorialPhoto } from "../components/ui/EditorialPhoto";
import type { EditorialSlot } from "../data/editorialImages";
import { PageHead } from "../components/ui/PageHead";
import { PhotoInterlude } from "../components/ui/PhotoInterlude";
import { StatusLegend, StatusTag } from "../components/ui/StatusTag";
import { products } from "../data/products";

const comparison: { label: string; values: Record<"polo" | "varsity" | "hoodie", string> }[] = [
  { label: "Uso previsto", values: { polo: "Diario, ligero.", varsity: "Ceremonias, espacios con aire acondicionado, noches y fotografías.", hoodie: "Diario, con foco en la comodidad." } },
  { label: "Tejido principal", values: { polo: "Poliéster 100 %, interlock o piqué fino apto para sublimación.", varsity: "Melton lana/nylon 80/20 en el cuerpo; mangas en PU mate tipo gamuza.", hoodie: "French Terry loopback sin cepillar, 80 % algodón / 20 % poliéster." } },
  { label: "Gramaje objetivo", values: { polo: "160–220 GSM.", varsity: "Referencia comercial 24 oz, sin conversión a g/m² confirmada. PU de 0,8 mm.", hoodie: "Cerca de 280 GSM; comparar 260, 280 y 300." } },
  { label: "Decoración", values: { polo: "Jaguar sublimado y bordado plano.", varsity: "Chenille, Tackle Twill y bordado plano.", hoodie: "Appliqué ligero y bordado." } },
  { label: "Insignias y parches", values: { polo: "Solo la insignia institucional.", varsity: "Insignia institucional, parche académico, parche personal y nombre.", hoodie: "Insignia institucional, 2027 vertical y nombre." } },
  { label: "Estado", values: { polo: "Sin ficha técnica ni muestra.", varsity: "Sin ficha técnica ni muestra.", hoodie: "Sin ficha técnica ni muestra." } }
];

export function CollectionPage() {
  return (
    <PageFrame title="Colección">
      <PageHead
        image="modelo-varsity-frente-espalda"
        arch
        eyebrow="La colección"
        title={<>Tres prendas,<em>una promoción.</em></>}
        intro={<p>Polo, Varsity y Hoodie comparten paleta, insignia y lenguaje. Cada una resuelve un momento distinto del año. Todas están en diseño: nada de esto se ha fabricado.</p>}
      />
      <section className="theme-sleeve section" aria-labelledby="lineup-title">
        <div className="wrap">
          <h2 id="lineup-title" className="sr-only">Las tres prendas</h2>
          <ul className="lineup">
            {products.map((product) => (
              <li key={product.id} className="lineup__item">
                <a href={`${product.id}.html`} className="lineup__link">
                  <EditorialPhoto slot={`render-${product.id}` as EditorialSlot} ratio="4 / 5" sizes="(min-width: 860px) 31vw, 92vw" credit="none" />
                  <span className="lineup__head">
                    <span className="lineup__name">{product.name}</span>
                  </span>
                  <span className="lineup__tagline">{product.tagline}</span>
                  <span className="lineup__summary">{product.summary}</span>
                  <span className="lineup__cta">Ver la ficha <ArrowRight size={18} aria-hidden="true" /></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="lineup__note">Imágenes: renders conceptuales del proyecto. No son fotografías de prendas fabricadas.</p>
        </div>
      </section>
      <PhotoInterlude
        slot="coleccion-clima"
        title={<>Pensadas para el calor <em>de Panamá.</em></>}
        text="El Polo es la prenda ligera de todos los días. La Varsity se reserva para ceremonias, noches, fotografías y espacios con aire acondicionado."
      />
      <section className="theme-sleeve-deep section" aria-labelledby="compare-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="compare-title" className="h2">Comparadas punto por punto</h2>
            <p className="soft">Todo lo que aparece en esta tabla es especificación de diseño. Composición, gramaje y tono se confirmarán con fichas técnicas y muestras físicas.</p>
          </div>
          <div className="table-wrap">
            <table className="table">
              <caption>Especificaciones propuestas de las tres prendas. Fuente: especificación técnica maestra del proyecto.</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Detalle</span></th>
                  {products.map((p) => <th key={p.id} scope="col">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {products.map((p) => <td key={p.id}>{row.values[p.id]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="collection-legend">
            <StatusTag status="propuesta" />
            <p className="soft">Así se marcan en toda la web las decisiones de diseño que aún no tienen ficha técnica ni muestra.</p>
          </div>
        </div>
      </section>
      <section className="theme-melton section-tight" aria-labelledby="legend-title">
        <div className="wrap">
          <h2 id="legend-title" className="h3 legend-title">Cómo leer las etiquetas</h2>
          <StatusLegend statuses={["confirmado", "propuesta", "referencia", "pendiente", "proveedor"]} />
        </div>
      </section>
    </PageFrame>
  );
}

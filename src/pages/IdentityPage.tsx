import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { assetUrl } from "../data/products";
import { EditorialPhoto } from "../components/ui/EditorialPhoto";
import { PhotoInterlude } from "../components/ui/PhotoInterlude";
import { Flourish } from "../components/ui/Laurel";
import { academicEmblems, personalPatches } from "../data/patches";

const palette = [
  { name: "Verde Melton", hex: "#123526", use: "Cuerpos de las tres prendas y superficie principal de la web." },
  { name: "Crema manga", hex: "#EEE5CF", use: "Mangas de la Varsity, rib y fondos de lectura." },
  { name: "Oro antiguo", hex: "#B98E3B", use: "Bordados, botones, vivos y detalles." },
  { name: "Negro Polo", hex: "#171918", use: "Mangas del Polo." }
];

const layers = [
  { title: "Promoción", mark: "2027", body: "La generación: «Class of 27» y «Promoción 2027» en espalda y pecho. El arte final está pendiente." },
  { title: "Institucional", mark: "IPTCH", body: "La insignia del instituto, siempre la original. Su digitalización para bordado está por validar." },
  { title: "Bachilleres", mark: `${academicEmblems.length}`, body: `Un parche por bachiller en la manga de la Varsity: ${academicEmblems.map((p) => p.label.replace(/^Bachiller (en )?/, "")).join(", ")}. Su arte necesita aprobación.` },
  { title: "Personal", mark: `${personalPatches.length}`, body: `${personalPatches.length} motivos personales en propuesta. Su arte necesita aprobación.` }
];

export function IdentityPage() {
  return (
    <PageFrame title="Identidad">
      <PageHead
        image="identidad"
        theme="melton-deep"
        eyebrow="Identidad"
        title={<>Cultura, Trabajo,<em>Progreso.</em></>}
        intro={
          <>
            <p>Los símbolos que comparten las tres prendas: la insignia del instituto, la promoción, los bachilleres y los motivos personales.</p>
            <p className="soft">Ninguno se presenta como oficial sin confirmación. No se dibujan escudos ni insignias nuevas.</p>
          </>
        }
      />
      <section className="theme-sleeve section" aria-labelledby="badge-title">
        <div className="wrap identity-badge">
          <figure className="identity-badge__figure">
            <img src={assetUrl("site_image_005.webp")} alt="Insignia del IPT de La Chorrera con el lema Cultura, Trabajo, Progreso" width={1200} height={896} loading="lazy" decoding="async" />
            <figcaption>Archivo de referencia de la insignia institucional.</figcaption>
          </figure>
          <div>
            <h2 id="badge-title" className="h2">La insignia institucional</h2>
            <p>El archivo de referencia muestra el nombre del IPT de La Chorrera y el lema «Cultura, Trabajo, Progreso». En la colección aparece una sola vez por prenda, en una manga.</p>
            <ul className="rules">
              <li>Usar únicamente la insignia oficial, sin redibujarla ni modificarla.</li>
              <li>Su versión para bordado necesita digitalización y validación del instituto.</li>
              <li>Ningún motivo de esta web sustituye a la insignia.</li>
            </ul>
            <StatusTag status="referencia" label="Archivo de referencia" />
          </div>
        </div>
      </section>
      <section className="theme-melton section" aria-labelledby="layers-title">
        <div className="wrap">
          <div className="section-head">
            <Flourish className="flourish--start" />
            <h2 id="layers-title" className="h2">Cuatro capas <em>de identidad.</em></h2>
            <p className="soft">La Varsity las reúne todas. El Polo y el Hoodie no llevan parches académicos ni personales.</p>
          </div>
          <ol className="layers">
            {layers.map((layer) => (
              <li key={layer.title} className="layers__item">
                <span className="layers__mark numerals" aria-hidden="true">{layer.mark}</span>
                <h3 className="h3">{layer.title}</h3>
                <p className="soft">{layer.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <PhotoInterlude
        slot="identidad-claustro"
        align="end"
        title={<>Tradición académica, <em>lenguaje propio.</em></>}
        text="La colección toma recursos clásicos de la vida escolar —el laurel, el arco, la serifa— y los cuenta con los colores de la promoción."
      />
      <section className="theme-sleeve-deep section" aria-labelledby="palette-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="palette-title" className="h2">Paleta</h2>
            <p className="soft">Valores digitales para pantalla. Los tonos físicos dependen de pruebas de color (lab dips) con el proveedor.</p>
          </div>
          <div className="palette-intro">
            <EditorialPhoto slot="identidad-verde" ratio="16 / 7" sizes="(min-width: 860px) 60vw, 100vw" />
            <p className="soft">El verde bosque guía toda la paleta, igual que el paño Melton guía las prendas.</p>
          </div>
          <ul className="palette">
            {palette.map((c) => (
              <li key={c.hex} className="palette__item">
                <span className="palette__chip" style={{ background: c.hex }} aria-hidden="true" />
                <strong>{c.name}</strong>
                <span className="numerals palette__hex">{c.hex}</span>
                <span className="soft">{c.use}</span>
              </li>
            ))}
          </ul>
          <div className="type-specimen">
            <div>
              <p className="type-specimen__big">Source Serif 4 <em>Display</em></p>
              <p className="soft">Titulares. La misma serifa del texto en su tamaño óptico grande; la segunda línea va en cursiva dorada.</p>
            </div>
            <div>
              <p className="type-specimen__athletic">Big Shoulders Display</p>
              <p className="soft">Etiquetas, navegación, botones y números. Tiene el corte de las letras atléticas de las chaquetas universitarias.</p>
            </div>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

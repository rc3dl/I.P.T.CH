import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { assetUrl } from "../data/products";
import { academicEmblems, personalPatches } from "../data/patches";

const palette = [
  { name: "Esmeralda", hex: "#0B7A52", use: "Raso de los estandartes, títulos y la hora del Polo." },
  { name: "Verde profundo", hex: "#0A4A33", use: "Marca, botones y navegación." },
  { name: "Oro amarillo", hex: "#F8CE0E", use: "Botón principal, filos y piezas pequeñas." },
  { name: "Crema de paño", hex: "#F1E6CC", use: "Las mangas de la Varsity." },
  { name: "Celeste", hex: "#C9E6FC", use: "La camisa de 7.º a 9.º y la hora del Hoodie." },
  { name: "Marino", hex: "#16304F", use: "Texto y botones sobre celeste." }
];

const layers = [
  { title: "Promoción", mark: "2027", body: "La generación: «Class of 27» y «Promoción 2027» en espalda y pecho. El arte final está pendiente." },
  { title: "Institucional", mark: "IPTCH", body: "La insignia del instituto, siempre la original. El diseño del Polo y el del Hoodie la llevan; en la Varsity está por decidir." },
  { title: "Especialidades", mark: `${academicEmblems.length}`, body: "Un parche por especialidad en la manga de la Varsity. Hay una propuesta digital de cada uno; falta aprobarla." },
  { title: "Personal", mark: `${personalPatches.length}`, body: `${personalPatches.length} motivos personales en propuesta. Su arte necesita aprobación.` }
];

export function IdentityPage() {
  return (
    <PageFrame title="Identidad">
      <PageHead
        media={<img className="head-badge" src="vivo/img/insignia-iptch.webp" alt="Insignia del IPT de La Chorrera con el lema Cultura, Trabajo, Progreso" width={960} height={960} fetchPriority="high" decoding="async" />}
        theme="melton-deep"
        eyebrow="Identidad"
        title={<>Cultura, Trabajo,<em>Progreso.</em></>}
        intro={
          <>
            <p>Los símbolos de la colección: la insignia del instituto, la promoción, las especialidades y los motivos personales.</p>
            <p className="soft">Ninguno se presenta como oficial sin confirmación. No se dibujan escudos ni insignias nuevas.</p>
          </>
        }
      />
      <section className="theme-sleeve section" aria-labelledby="badge-title">
        <div className="wrap identity-badge">
          <figure className="identity-badge__figure">
            <img src={assetUrl("parches/insignia-bordada-640.webp")} alt="La insignia bordada en oro sobre la manga verde del Hoodie" width={640} height={640} loading="lazy" decoding="async" />
            <figcaption>Así se vería en la manga del Hoodie. Es una imagen digital y simplifica la insignia: el bordado debe salir del archivo original.</figcaption>
          </figure>
          <div>
            <h2 id="badge-title" className="h2">La insignia, en la manga</h2>
            <p>La insignia es del colegio. El Polo y el Hoodie la llevan una sola vez, en una manga. En la Varsity está por decidir. Falta el permiso del colegio para usarla.</p>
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
            <h2 id="layers-title" className="h2">Cuatro capas <em>de identidad.</em></h2>
            <p className="soft">Los parches de especialidad y los personales se proponen solo para la Varsity. El Polo y el Hoodie no los llevan.</p>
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
      <section className="theme-sleeve-deep section" aria-labelledby="palette-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="palette-title" className="h2">Paleta</h2>
            <p className="soft">Valores digitales para pantalla. Los tonos físicos dependen de pruebas de color (lab dips) con el proveedor.</p>
          </div>
          <p className="soft palette-lead">El color sale de lo que se lleva y se cuelga: el raso del estandarte, el paño de la Varsity y la camisa del colegio.</p>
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
              <p className="type-specimen__big">Aleo</p>
              <p className="soft">Títulos y nombres. Una letra de bloque, como la de un rótulo de colegio o el número de una camiseta.</p>
            </div>
            <div>
              <p className="type-specimen__text">Hanken Grotesk</p>
              <p className="soft">Texto, botones y formularios. Se lee bien en el teléfono.</p>
            </div>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

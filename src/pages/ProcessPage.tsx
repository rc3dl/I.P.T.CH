import { ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { stages } from "../data/stages";

const qualityGate = [
  { title: "Materiales", body: "Comprobar composición declarada, gramaje, color, encogimiento y recuperación del rib con ficha del proveedor y muestra identificada de cada tejido." },
  { title: "Construcción", body: "Revisar medidas, tolerancias, resistencia de costuras, refuerzos de bolsillos, uniones de mangas, broches, forro y acabados interiores." },
  { title: "Ensayos", body: "Solidez al lavado y al frote, pilling, resistencia de costuras, adherencia de aplicaciones y cambios dimensionales después del lavado." },
  { title: "Aprobación", body: "La muestra maestra queda firmada y documentada. Ninguna fotografía de referencia, render ni ficha preliminar sustituye la aprobación física." }
];

const isoMethods = [
  { code: "ISO 5077", what: "Cambios dimensionales tras lavado y secado" },
  { code: "ISO 105-C06", what: "Solidez del color al lavado" },
  { code: "ISO 12945-2", what: "Tendencia a formar pilling" },
  { code: "ISO 13934-1", what: "Tracción de tejidos de calada, cuando aplique" }
];

export function ProcessPage() {
  return (
    <PageFrame title="Proceso">
      <PageHead
        image="proceso"
        eyebrow="Proceso"
        title={<>Del concepto<em>a la muestra.</em></>}
        intro={
          <>
            <p>Para que una prenda pase del papel a la mano hay cinco etapas. Esta página explica qué pide cada una.</p>
            <p className="soft">Hoy el proyecto está en la primera. No hay fichas técnicas, muestras ni prototipos todavía.</p>
          </>
        }
      />
      <section className="theme-sleeve section" aria-labelledby="stages-title">
        <div className="wrap">
          <h2 id="stages-title" className="sr-only">Etapas</h2>
          <ol className="stage-list">
            {stages.map((stage, i) => (
              <li key={stage.id} className={"stage" + (stage.current ? " is-current" : "")} aria-current={stage.current ? "step" : undefined}>
                <span className="stage__num numerals" aria-hidden="true">{i + 1}</span>
                <div className="stage__main">
                  <div className="stage__title-row">
                    <h3 className="stage__name">{stage.name}</h3>
                    <StatusTag status={stage.status} label={stage.current ? "Aquí estamos" : stage.stateLabel} />
                  </div>
                  <p>{stage.summary}</p>
                </div>
                <div className="stage__needs">
                  <p className="stage__needs-title">{stage.current ? "Lo que ya existe" : "Lo que hace falta"}</p>
                  <ul>{stage.needs.map((need) => <li key={need}>{need}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="theme-melton section" aria-labelledby="gate-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="gate-title" className="h2">Ninguna producción sin una muestra aprobada</h2>
            <p className="soft">Antes de fabricar en serie, cada prenda debería pasar estos cuatro controles.</p>
          </div>
          <div className="gate">
            {qualityGate.map((item) => (
              <article key={item.title} className="gate__item">
                <h3 className="h3">{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="iso">
            <h3 className="iso__title">Métodos de ensayo de referencia</h3>
            <ul>
              {isoMethods.map((m) => <li key={m.code}><strong>{m.code}</strong><span>{m.what}</span></li>)}
            </ul>
            <p className="soft">Son métodos que se pueden pedir en un laboratorio. No son certificaciones obtenidas: no se declara cumplimiento sin informes de ensayo.</p>
          </div>
          <a className="link-arrow" href="herramientas.html">Lleva la cuenta en la lista de controles del Taller <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </section>
    </PageFrame>
  );
}

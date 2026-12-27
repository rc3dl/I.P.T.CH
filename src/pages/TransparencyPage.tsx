import { ArrowRight } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { editorialImages } from "../data/editorialImages";
import { PageHead } from "../components/ui/PageHead";
import { StatusLegend, StatusTag } from "../components/ui/StatusTag";
import { decisionItems } from "../data/decisions";
import { projectStatusRecords, type ProjectStatus } from "../data/projectStatus";
import { sourceRecords } from "../data/sources";
import type { Status } from "../data/garmentNotes";

const columns: { title: string; lead: string; statuses: Status[] }[] = [
  { title: "Hechos", lead: "Decisiones del proyecto confirmadas.", statuses: ["confirmado"] },
  { title: "Propuestas y referencias", lead: "Dirección de diseño y material de apoyo, sin validar.", statuses: ["propuesta", "referencia"] },
  { title: "Pendientes", lead: "Lo que falta documentar, probar o aprobar.", statuses: ["pendiente", "no-aprobado"] }
];

const registerStatus: Record<ProjectStatus, Status> = {
  "Por confirmar": "pendiente",
  "Pendiente de muestra": "pendiente",
  "Pendiente de aprobación": "pendiente",
  "Declaración del proveedor": "proveedor"
};

const photoCredits = Object.entries(editorialImages).filter(([, image]) => image.credit);

export function TransparencyPage() {
  return (
    <PageFrame title="Transparencia">
      <PageHead
        image="transparencia"
        theme="melton-deep"
        eyebrow="Transparencia"
        title={<>Qué es real<em>y qué falta.</em></>}
        intro={
          <>
            <p>Esta página separa lo confirmado de lo propuesto y de lo pendiente. Se actualiza solo con evidencia nueva.</p>
            <p className="soft">Última revisión documental del registro: 7 de diciembre de 2026.</p>
          </>
        }
      />
      <section className="theme-sleeve section" aria-labelledby="ledger-title">
        <div className="wrap">
          <h2 id="ledger-title" className="sr-only">Decisiones por certeza</h2>
          <div className="ledger">
            {columns.map((col) => (
              <section key={col.title} className="ledger__col" aria-labelledby={`col-${col.statuses[0]}`}>
                <h3 id={`col-${col.statuses[0]}`} className="ledger__title">{col.title}</h3>
                <p className="soft ledger__lead">{col.lead}</p>
                <ul>
                  {decisionItems.filter((d) => col.statuses.includes(d.status)).map((d) => (
                    <li key={d.label} className="ledger__item">
                      <strong>{d.label}</strong>
                      <span>{d.detail}</span>
                      <StatusTag status={d.status} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section className="theme-sleeve-deep section" aria-labelledby="register-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="register-title" className="h2">Quién debe confirmar qué</h2>
            <p className="soft">No se asignan fechas límite que no hayan sido confirmadas.</p>
          </div>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabla de decisiones pendientes">
            <table className="table">
              <caption>Estado, responsable y evidencia necesaria para cada decisión pendiente.</caption>
              <thead><tr><th scope="col">Tema</th><th scope="col">Estado</th><th scope="col">Responsable</th><th scope="col">Evidencia requerida</th></tr></thead>
              <tbody>
                {projectStatusRecords.map((r) => (
                  <tr key={r.id}>
                    <th scope="row">{r.subject}</th>
                    <td><StatusTag status={registerStatus[r.status]} label={r.status} /></td>
                    <td>{r.responsible}</td>
                    <td>{r.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="theme-melton section" aria-labelledby="sources-title">
        <div className="wrap transparency-sources">
          <div>
            <h2 id="sources-title" className="h2">Fuentes</h2>
            <p className="soft">Cada fuente con su límite: lo que sostiene y lo que no.</p>
            <a className="link-arrow" href="fabricante.html">Revisión del fabricante candidato <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
          <ul className="source-list">
            {sourceRecords.filter((s) => s.sourceType !== "academic" && s.sourceType !== "historical").map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="source-list__pub">{s.publisher}. Consultado el {s.accessedOn}.</span>
                <span className="soft">{s.limitations}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="theme-sleeve section-tight" aria-labelledby="credits-title">
        <div className="wrap transparency-sources">
          <div>
            <h2 id="credits-title" className="h2">Créditos fotográficos</h2>
            <p className="soft">Las fotografías de ambiente son temporales y vienen de bancos con licencia libre. No muestran el instituto, a sus estudiantes ni prendas de la colección; se sustituirán por fotos propias con autorización.</p>
          </div>
          <ul className="source-list">
            {photoCredits.map(([slot, image]) => (
              <li key={slot}>
                <a href={image.credit!.page} target="_blank" rel="noreferrer">{image.credit!.author}</a>
                <span className="source-list__pub">{image.credit!.source} · {image.credit!.license}{image.temporary ? " · temporal" : ""}</span>
                <span className="soft">{image.role}.</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="theme-melton-deep section-tight" aria-labelledby="legend-title">
        <div className="wrap">
          <h2 id="legend-title" className="h3 legend-title">Cómo leer las etiquetas</h2>
          <StatusLegend statuses={["confirmado", "propuesta", "referencia", "pendiente", "proveedor", "no-aprobado"]} />
        </div>
      </section>
    </PageFrame>
  );
}

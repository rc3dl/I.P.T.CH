import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { PatchArtwork } from "../components/layout/PatchArtwork";
import { StatusTag } from "../components/ui/StatusTag";
import { academicEmblems, personalPatches, type PatchOption } from "../data/patches";
import { academicPrograms, type AcademicProgramStatus } from "../data/academicPrograms";
import { sourceRecords } from "../data/sources";
import type { Status } from "../data/garmentNotes";

type Filter = "todos" | "personal" | "academic";

const programStatus: Record<AcademicProgramStatus, { label: string; status: Status }> = {
  "recently-reported": { label: "Mención pública 2025", status: "referencia" },
  "pending-school-confirmation": { label: "Por confirmar con el plantel", status: "pendiente" },
  "historical-unconfirmed": { label: "Histórico no confirmado", status: "pendiente" },
  "officially-confirmed": { label: "Confirmado por el instituto", status: "confirmado" }
};

/** El dibujo académico se identifica por programa (PatchArtwork). */
const artId = (patch: PatchOption) => (patch.type === "academic" ? patch.programId ?? patch.id : patch.id);

function placementFor(patch: PatchOption) {
  return patch.type === "academic"
    ? "Varsity, manga derecha. Distribución provisional."
    : "Varsity, pecho derecho, tamaño pequeño. Distribución provisional.";
}

export function PatchesPage() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [selectedId, setSelectedId] = useState<string>(personalPatches[0].id);
  const reduce = useReducedMotion();
  const all = useMemo(() => [...personalPatches, ...academicEmblems], []);
  const visible = all.filter((p) => filter === "todos" || p.type === filter);
  const selected = all.find((p) => p.id === selectedId) ?? all[0];
  const historical = academicPrograms.filter((p) => !p.visible);
  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "todos", label: "Todos", count: all.length },
    { id: "personal", label: "Motivos personales", count: personalPatches.length },
    { id: "academic", label: "Programas académicos", count: academicEmblems.length }
  ];

  return (
    <PageFrame title="Parches">
      <PageHead
        image="parches"
        eyebrow="Parches"
        title={<>Motivos y programas<em>para la Varsity.</em></>}
        intro={
          <>
            <p>Una galería de propuestas para la identidad de la promoción: diez motivos personales y cinco programas académicos.</p>
            <p className="soft">Ningún parche está aprobado. Los nombres de programas salen de fuentes públicas y debe confirmarlos el instituto. Esta página no personaliza prendas.</p>
          </>
        }
      />
      <section className="theme-sleeve section" aria-labelledby="gallery-title">
        <div className="wrap">
          <h2 id="gallery-title" className="sr-only">Galería de parches</h2>
          <div className="filter-bar" role="group" aria-label="Filtrar parches">
            {filters.map((f) => (
              <button key={f.id} type="button" className="filter-bar__btn" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label} <span className="numerals">{f.count}</span>
              </button>
            ))}
          </div>
          <div className="patch-layout">
            <ul className="patch-grid" aria-label="Parches propuestos">
              <AnimatePresence initial={false}>
                {visible.map((patch) => (
                  <motion.li
                    key={patch.id}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button type="button" className="patch-card" aria-pressed={selected.id === patch.id} onClick={() => setSelectedId(patch.id)}>
                      <PatchArtwork id={artId(patch)} kind={patch.type} />
                      <span className="patch-card__name">{patch.type === "academic" ? academicPrograms.find((a) => a.id === patch.programId)?.shortName : patch.label}</span>
                      <span className="patch-card__kind">{patch.type === "academic" ? "Programa académico" : "Motivo personal"}</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <aside className="patch-detail" aria-live="polite" aria-label="Parche seleccionado">
              <div className="patch-detail__art"><PatchArtwork id={artId(selected)} kind={selected.type} /></div>
              <p className="patch-detail__kind">{selected.type === "academic" ? "Programa académico" : `Motivo personal ${selected.number}`}</p>
              <h3 className="patch-detail__name">{selected.label}</h3>
              <dl className="patch-detail__data">
                <div><dt>Arte</dt><dd><StatusTag status="pendiente" label="Diseño pendiente" /></dd></div>
                {selected.type === "academic" && selected.programStatus && (
                  <div><dt>Programa</dt><dd><StatusTag status={programStatus[selected.programStatus].status} label={programStatus[selected.programStatus].label} /><span className="patch-detail__source">Fuente: {selected.sourceLabel}</span></dd></div>
                )}
                <div><dt>Ubicación</dt><dd>{placementFor(selected)}</dd></div>
              </dl>
              <p className="soft patch-detail__note">El dibujo es un marcador conceptual. El arte final necesita vector, tamaño mínimo de bordado y aprobación del instituto.</p>
            </aside>
          </div>
        </div>
      </section>
      <section className="theme-sleeve-deep section" aria-labelledby="programs-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="programs-title" className="h2">De dónde salen los programas</h2>
            <p className="soft">Ninguna fuente confirma por sí sola la oferta académica de 2026/2027. Los nombres exactos debe confirmarlos el plantel.</p>
          </div>
          <div className="table-wrap">
            <table className="table">
              <caption>Programas académicos mencionados en fuentes públicas y su estado.</caption>
              <thead><tr><th scope="col">Programa</th><th scope="col">Estado</th><th scope="col">Fuente</th></tr></thead>
              <tbody>
                {[...academicPrograms.filter((p) => p.visible), ...historical].map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.officialName}</th>
                    <td><StatusTag status={programStatus[p.status].status} label={programStatus[p.status].label} /></td>
                    <td>{p.sourceLabel}{p.historicalNames ? `. Denominación anterior: ${p.historicalNames.join(", ")}.` : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="source-links">
            {sourceRecords.filter((s) => s.sourceType === "academic" || s.sourceType === "historical").map((s) => (
              <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> <span className="soft">{s.publisher}, {s.publicationDate}. {s.limitations}</span></li>
            ))}
          </ul>
        </div>
      </section>
    </PageFrame>
  );
}

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { EditorialPhoto } from "../components/ui/EditorialPhoto";
import { PhotoInterlude } from "../components/ui/PhotoInterlude";
import { StatusTag } from "../components/ui/StatusTag";
import { academicEmblems, personalPatches, type PatchOption } from "../data/patches";

type Filter = "todos" | "personal" | "academic";

const kindLabel = (patch: PatchOption) => (patch.type === "academic" ? "Bachiller" : "Motivo personal");

function placementFor(patch: PatchOption) {
  return patch.type === "academic"
    ? "Varsity, manga derecha. Distribución provisional."
    : "Varsity, pecho derecho, tamaño pequeño. Distribución provisional.";
}

/**
 * Marcador provisional: número y nombre dentro de un contorno. No dibuja el parche:
 * el arte lo entregará el equipo y sustituirá a esta tesela.
 */
function PatchTile({ patch, large = false }: { patch: PatchOption; large?: boolean }) {
  return (
    <span className={`patch-tile${patch.type === "academic" ? " patch-tile--academic" : ""}${large ? " patch-tile--lg" : ""}`} data-patch-id={patch.id}>
      <span className="patch-tile__num">{patch.type === "academic" ? "BACHILLER" : `Nº ${patch.number}`}</span>
      <span className="patch-tile__name">{patch.type === "academic" ? patch.label.replace(/^Bachiller (en )?/, "") : patch.label}</span>
      <span className="patch-tile__state">Arte por entregar</span>
    </span>
  );
}

export function PatchesPage() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [selectedId, setSelectedId] = useState<string>(personalPatches[0].id);
  const reduce = useReducedMotion();
  const all = useMemo(() => [...personalPatches, ...academicEmblems], []);
  const visible = all.filter((p) => filter === "todos" || p.type === filter);
  const selected = all.find((p) => p.id === selectedId) ?? all[0];
  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "todos", label: "Todos", count: all.length },
    { id: "personal", label: "Motivos personales", count: personalPatches.length },
    { id: "academic", label: "Bachilleres", count: academicEmblems.length }
  ];

  return (
    <PageFrame title="Parches">
      <PageHead
        image="parches"
        eyebrow="Parches"
        title={<>Motivos y bachilleres<em>para la Varsity.</em></>}
        intro={
          <>
            <p>Una galería de propuestas para la identidad de la promoción: diez motivos personales y un parche por cada bachiller.</p>
            <p className="soft">Ningún parche está aprobado y el arte final todavía no existe: mientras llega, cada parche se muestra solo con su nombre. Esta página no personaliza prendas.</p>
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
                      <span aria-hidden="true" className="patch-card__art"><PatchTile patch={patch} /></span>
                      <span className="sr-only">{patch.label}, {kindLabel(patch)}</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <aside className="patch-detail" aria-live="polite" aria-label="Parche seleccionado">
              <div className="patch-detail__art"><PatchTile patch={selected} large /></div>
              <p className="patch-detail__kind">{selected.type === "academic" ? "Bachiller" : `Motivo personal ${selected.number}`}</p>
              <h3 className="patch-detail__name">{selected.label}</h3>
              <dl className="patch-detail__data">
                <div><dt>Arte</dt><dd><StatusTag status="pendiente" label="Diseño pendiente" /></dd></div>
                <div><dt>Ubicación</dt><dd>{placementFor(selected)}</dd></div>
              </dl>
              <p className="soft patch-detail__note">La tesela es un marcador provisional, no el diseño. El arte final necesita vector, tamaño mínimo de bordado y aprobación del instituto.</p>
            </aside>
          </div>
        </div>
      </section>
      <PhotoInterlude
        slot="bachilleres"
        title={<>Un parche <em>por bachiller.</em></>}
        text="La propuesta reserva la manga derecha de la Varsity para el parche del bachiller de cada estudiante."
      />
      <section className="theme-melton section" aria-labelledby="where-title">
        <div className="wrap patches-where">
          <EditorialPhoto slot="modelo-varsity-frente-espalda" shape="arch" ratio="1 / 1" sizes="(min-width: 860px) 44vw, 92vw" className="patches-where__photo" />
          <div className="patches-where__copy">
            <h2 id="where-title" className="h2">Dónde irían <em>en la Varsity.</em></h2>
            <p className="lede">El motivo personal, pequeño, en el pecho derecho. El parche del bachiller, en la manga derecha.</p>
            <p className="soft">La distribución es provisional y necesita aprobación. Los parches que se ven en la foto con modelos son una visualización digital, no el arte definitivo.</p>
            <ul className="patches-where__list" aria-label="Bachilleres">
              {academicEmblems.map((p) => <li key={p.id}>{p.label}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

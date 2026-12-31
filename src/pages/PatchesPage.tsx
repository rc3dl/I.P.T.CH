import { useMemo, useRef, useState } from "react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { EditorialPhoto } from "../components/ui/EditorialPhoto";
import { StatusTag } from "../components/ui/StatusTag";
import { imageSrcSet } from "../data/editorialImages";
import { assetUrl } from "../data/products";
import { academicEmblems, personalPatches, type PatchOption } from "../data/patches";

type Filter = "todos" | "personal" | "academic";

const kindLabel = (patch: PatchOption) => (patch.type === "academic" ? "Especialidad" : "Motivo personal");

function placementFor(patch: PatchOption) {
  return patch.type === "academic"
    ? "Varsity, en una manga. El lado está por decidir."
    : "Varsity, tamaño pequeño. El lugar está por decidir.";
}

/** El arte del parche o, si todavía no existe, una tesela con su número y su nombre. */
function PatchTile({ patch, large = false }: { patch: PatchOption; large?: boolean }) {
  if (patch.art) {
    return (
      <img
        key={patch.id}
        className="patch-art"
        data-patch-id={patch.id}
        src={assetUrl(patch.art.src)}
        srcSet={imageSrcSet(patch.art)}
        sizes={large ? "(min-width: 960px) 300px, 70vw" : "(min-width: 960px) 150px, 28vw"}
        width={640}
        height={640}
        alt={large ? `Parche de ${patch.label}: ${patch.art.motif.toLowerCase()}, dentro de un engranaje con laurel y el año 2027.` : ""}
        loading={large ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }
  return (
    <span className={`patch-tile${large ? " patch-tile--lg" : ""}`} data-patch-id={patch.id}>
      <span className="patch-tile__num">Nº {patch.number}</span>
      <span className="patch-tile__name">{patch.label}</span>
      <span className="patch-tile__state">Arte por entregar</span>
    </span>
  );
}

export function PatchesPage() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [selectedId, setSelectedId] = useState<string>(academicEmblems[0].id);
  const detail = useRef<HTMLElement>(null);
  /* En pantallas estrechas la ficha queda encima de la galería: se lleva la vista hasta ella */
  const choose = (id: string) => {
    setSelectedId(id);
    const box = detail.current?.getBoundingClientRect();
    if (box && box.top < 0) detail.current?.scrollIntoView?.({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const all = useMemo(() => [...academicEmblems, ...personalPatches], []);
  const visible = all.filter((p) => filter === "todos" || p.type === filter);
  const selected = all.find((p) => p.id === selectedId) ?? all[0];
  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "todos", label: "Todos", count: all.length },
    { id: "academic", label: "Especialidades", count: academicEmblems.length },
    { id: "personal", label: "Motivos personales", count: personalPatches.length }
  ];

  return (
    <PageFrame title="Parches">
      <PageHead
        theme="melton-deep"
        media={
          <div className="head-patches">
            {["maritimo", "electronica", "soldadura"].map((id) => {
              const patch = academicEmblems.find((p) => p.programId?.endsWith(id))!;
              return <img key={id} src={assetUrl(patch.art!.src)} srcSet={imageSrcSet(patch.art!)} sizes="(min-width: 860px) 320px, 52vw" alt={`Parche de ${patch.label}`} width={640} height={640} decoding="async" />;
            })}
          </div>
        }
        eyebrow="Parches"
        title={<>Un parche para cada<em>especialidad.</em></>}
        intro={
          <>
            <p>Doce parches para la manga de la Varsity, con su mismo verde, oro y crema. El engranaje tiene doce dientes y cada especialidad lleva el suyo en crema: juntas completan la rueda.</p>
            <p className="soft">Son una propuesta digital: no están fabricados ni son oficiales, y el colegio debe confirmar los nombres de las especialidades.</p>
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
              {visible.map((patch) => (
                <li key={patch.id} className="patch-grid__item">
                  <button type="button" className="patch-card" aria-pressed={selected.id === patch.id} onClick={() => choose(patch.id)}>
                    <span aria-hidden="true" className="patch-card__art"><PatchTile patch={patch} /></span>
                    {patch.art
                      ? <span className="patch-card__name">{patch.label}</span>
                      : <span className="sr-only">{patch.label}, {kindLabel(patch)}</span>}
                  </button>
                </li>
              ))}
            </ul>
            <aside ref={detail} className="patch-detail" aria-live="polite" aria-label="Parche seleccionado">
              <div className="patch-detail__art"><PatchTile patch={selected} large /></div>
              <p className="patch-detail__kind">{selected.type === "academic" ? "Especialidad" : `Motivo personal ${selected.number}`}</p>
              <h3 className="patch-detail__name">{selected.label}</h3>
              <dl className="patch-detail__data">
                <div><dt>Arte</dt><dd><StatusTag status={selected.art ? "propuesta" : "pendiente"} label={selected.status} /></dd></div>
                {selected.art && <div><dt>Motivo</dt><dd>{selected.art.motif}</dd></div>}
                <div><dt>Ubicación</dt><dd>{placementFor(selected)}</dd></div>
              </dl>
              <p className="soft patch-detail__note">
                {selected.art
                  ? "Imagen digital con aspecto de bordado, pensada para unos 9 cm. Antes de fabricarlo hacen falta una muestra y la aprobación del instituto."
                  : "Este motivo todavía no tiene dibujo: solo se muestra su nombre."}
              </p>
            </aside>
          </div>
        </div>
      </section>
      <section className="theme-melton section" aria-labelledby="where-title">
        <div className="wrap patches-where">
          <EditorialPhoto slot="varsity-con-parche" shape="arch" sizes="(min-width: 860px) 44vw, 92vw" className="patches-where__photo" />
          <div className="patches-where__copy">
            <h2 id="where-title" className="h2">Dónde irían <em>en la Varsity.</em></h2>
            <p className="lede">El parche de la especialidad iría en una manga. El motivo personal sería pequeño y su lugar está por decidir. La imagen es solo un ejemplo.</p>
            <p className="soft">La distribución es provisional: falta decidir qué lleva cada manga.</p>
            <a className="btn btn--solid" href="index.html#varsity">Ver la Varsity</a>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

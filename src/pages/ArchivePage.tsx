import { useCallback, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageFrame } from "../app/PageFrame";
import { PageHead } from "../components/ui/PageHead";
import { StatusTag } from "../components/ui/StatusTag";
import { archiveSections, type ArchiveItem } from "../data/archive";

const base = import.meta.env.BASE_URL;
const url = (path: string) => base + path;

const sectionNote: Record<string, string> = {
  modelos: "Imágenes generadas con IA. No son estudiantes del IPTCH ni muestran prendas fabricadas.",
  parches: "Conceptos de parche. Ninguno es oficial ni está aprobado."
};

export function ArchivePage() {
  const [open, setOpen] = useState<{ section: number; index: number } | null>(null);
  const current: ArchiveItem | null = open ? archiveSections[open.section].items[open.index] : null;
  const total = open ? archiveSections[open.section].items.length : 0;
  const step = useCallback((delta: number) => {
    setOpen((o) => (o ? { ...o, index: (o.index + delta + archiveSections[o.section].items.length) % archiveSections[o.section].items.length } : o));
  }, []);
  const count = archiveSections.reduce((n, s) => n + s.items.length, 0);

  return (
    <PageFrame title="Archivo visual">
      <PageHead
        crumb={{ href: "transparencia.html", label: "Registro" }}
        image="archivo"
        title={<>Archivo<em>visual.</em></>}
        intro={
          <>
            <p>{count} imágenes de trabajo: renders, exploraciones anteriores y tableros de las primeras versiones.</p>
            <p className="soft">Nada de este archivo es una fotografía de prendas fabricadas ni un diseño aprobado. Algunas imágenes incluyen textos de prueba que no son oficiales.</p>
          </>
        }
      >
        <nav className="archive-nav" aria-label="Secciones del archivo">
          {archiveSections.map((s) => <a key={s.id} href={`#archivo-${s.id}`}>{s.title} <span className="numerals">{s.items.length}</span></a>)}
        </nav>
      </PageHead>
      {archiveSections.map((section, si) => (
        <section key={section.id} id={`archivo-${section.id}`} className={(si % 2 ? "theme-sleeve-deep" : "theme-sleeve") + " section-tight"} aria-labelledby={`h-${section.id}`}>
          <div className="wrap">
            <div className="section-head">
              <h2 id={`h-${section.id}`} className="h2">{section.title}</h2>
              <div>
                <p className="soft">{section.intro}</p>
                {sectionNote[section.id] && <p><StatusTag status="referencia" label={sectionNote[section.id]} /></p>}
              </div>
            </div>
            <ul className="archive-grid">
              {section.items.map((item, i) => (
                <li key={item.thumb + i}>
                  <button type="button" className="archive-item" onClick={() => setOpen({ section: si, index: i })} aria-label={`${item.ref} ${item.caption}. Ampliar`}>
                    <img src={url(item.thumb)} alt={item.alt} loading="lazy" decoding="async" width={item.width ?? undefined} height={item.height ?? undefined} />
                    <span className="archive-item__cap"><span className="numerals">{item.ref}</span> {item.caption}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="viewer-overlay" />
          <Dialog.Content
            className="viewer"
            aria-describedby={undefined}
            onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          >
            {current && (
              <>
                <Dialog.Title className="viewer__title"><span className="numerals">{current.ref}</span> {current.caption}</Dialog.Title>
                <img className="viewer__img" src={url(current.full)} alt={current.alt} />
                <div className="viewer__bar">
                  <button type="button" onClick={() => step(-1)} aria-label="Imagen anterior"><ChevronLeft size={22} /></button>
                  <span className="numerals">{(open?.index ?? 0) + 1} de {total}</span>
                  <button type="button" onClick={() => step(1)} aria-label="Imagen siguiente"><ChevronRight size={22} /></button>
                  <a href={url(current.full)} target="_blank" rel="noreferrer">Abrir original</a>
                </div>
                <Dialog.Close className="viewer__close" aria-label="Cerrar"><X size={22} /></Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </PageFrame>
  );
}

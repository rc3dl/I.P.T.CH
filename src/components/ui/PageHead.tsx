import type { ReactNode } from "react";
import { editorialImages, imageSrcSet, type EditorialSlot } from "../../data/editorialImages";
import { assetUrl } from "../../data/products";
import { EditorialPhoto, PhotoCredit } from "./EditorialPhoto";

interface PageHeadProps {
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: string;
  crumb?: { href: string; label: string };
  theme?: "melton" | "sleeve" | "melton-deep" | "sleeve-deep";
  /** Foto de la cabecera (slot del registro editorial). */
  image?: EditorialSlot;
  /** Piezas de la propuesta junto al título, cuando no es una sola foto. */
  media?: ReactNode;
  /** split: texto y foto lado a lado · cover: foto a sangre detrás del título · type: solo tipografía. */
  layout?: "type" | "split" | "cover";
  /** En la composición split, la foto va en un marco de arco con filete dorado. */
  arch?: boolean;
  children?: ReactNode;
}

/**
 * Cabecera de las páginas interiores. Tres composiciones para que las páginas no se repitan;
 * la identidad la ponen el titular serif con segunda línea dorada y el antetítulo con filete.
 */
export function PageHead({ title, intro, eyebrow, crumb, theme = "melton", image, media, layout = image || media ? "split" : "type", arch = false, children }: PageHeadProps) {
  const head = (
    <>
      {crumb && (
        <p className="page-head__crumb">
          <a href={crumb.href}>{crumb.label}</a>
        </p>
      )}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    </>
  );

  if (layout === "cover" && image) {
    const img = editorialImages[image];
    return (
      <section className="page-head page-head--cover">
        <div className="page-head__cover-media" aria-hidden="true">
          <img src={assetUrl(img.src)} srcSet={imageSrcSet(img)} sizes="100vw" alt="" width={img.width} height={img.height} fetchPriority="high" decoding="async" style={{ objectPosition: img.focus }} />
        </div>
        <div className="wrap">
          {head}
          <div className="page-head__grid">
            <h1 className="page-head__title">{title}</h1>
            {intro && <div className="page-head__intro">{intro}</div>}
          </div>
          {children}
          <div className="page-head__credit"><PhotoCredit slot={image} overlay /></div>
        </div>
      </section>
    );
  }

  if (layout === "split" && (image || media)) {
    return (
      <section className={`page-head page-head--split theme-${theme}${arch ? " page-head--arch" : ""}`}>
        <div className="wrap page-head__media-grid">
          <div className="page-head__copy">
            {head}
            <h1 className="page-head__title">{title}</h1>
            {intro && <div className="page-head__intro">{intro}</div>}
            {children}
          </div>
          {media ? <div className="page-head__media">{media}</div> : image && <EditorialPhoto slot={image} priority shape={arch ? "arch" : "rect"} sizes="(min-width: 860px) 50vw, 100vw" />}
        </div>
      </section>
    );
  }

  return (
    <section className={`page-head theme-${theme}`}>
      <div className="wrap">
        {head}
        <div className="page-head__grid">
          <h1 className="page-head__title">{title}</h1>
          {intro && <div className="page-head__intro">{intro}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

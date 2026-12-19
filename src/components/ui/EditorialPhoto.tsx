import type { CSSProperties } from "react";
import { editorialImages, imageSrcSet, type EditorialSlot } from "../../data/editorialImages";
import { assetUrl } from "../../data/products";

interface EditorialPhotoProps {
  slot: EditorialSlot;
  /** Proporción del marco, p. ej. "4 / 5". Por defecto, la de la imagen. */
  ratio?: string;
  className?: string;
  /** Tamaños para srcset. */
  sizes?: string;
  /** Imagen principal de la página: carga prioritaria y sin revelado al hacer scroll. */
  priority?: boolean;
  /** Muestra la línea de crédito bajo la foto. */
  credit?: "below" | "overlay" | "none";
  /** Revela la foto con una máscara al entrar en pantalla (CSS, sin JavaScript). */
  reveal?: boolean;
  /** arch: marco en arco con un filete dorado fino alrededor (fotografías de la propuesta y aperturas). */
  shape?: "rect" | "arch";
}

/**
 * Foto editorial con crédito. La ruta, el texto alternativo y la licencia viven en
 * src/data/editorialImages.ts: para sustituir una foto temporal por la definitiva solo se edita ese registro.
 */
export function EditorialPhoto({ slot, ratio, className = "", sizes = "100vw", priority = false, credit = "below", reveal = true, shape = "rect" }: EditorialPhotoProps) {
  const image = editorialImages[slot];
  const style = { aspectRatio: ratio ?? `${image.width} / ${image.height}`, ["--focus" as string]: image.focus ?? "50% 50%" } as CSSProperties;
  return (
    <figure className={`photo ${shape === "arch" ? "photo--arch" : ""} ${reveal && !priority ? "reveal" : ""} ${className}`.replace(/\s+/g, " ").trim()} data-slot={slot}>
      <div className="photo__frame" style={style}>
        <img
          src={assetUrl(image.src)}
          srcSet={imageSrcSet(image)}
          sizes={sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
        />
      </div>
      {credit !== "none" && <PhotoCredit slot={slot} overlay={credit === "overlay"} />}
    </figure>
  );
}

export function PhotoCredit({ slot, overlay = false }: { slot: EditorialSlot; overlay?: boolean }) {
  const image = editorialImages[slot];
  const { credit } = image;
  return (
    <figcaption className={"photo__credit" + (overlay ? " photo__credit--overlay" : "")}>
      <span>{image.role}</span>
      {credit && (
        <>
          {" · "}
          <a href={credit.page} rel="noopener" target="_blank">{credit.author}</a>, {credit.source}
        </>
      )}
    </figcaption>
  );
}

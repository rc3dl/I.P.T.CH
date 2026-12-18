import type { ReactNode } from "react";
import { editorialImages, imageSrcSet, type EditorialSlot } from "../../data/editorialImages";
import { assetUrl } from "../../data/products";
import { PhotoCredit } from "./EditorialPhoto";

interface PhotoInterludeProps {
  slot: EditorialSlot;
  title: ReactNode;
  text?: ReactNode;
  /** Alineación del texto sobre la foto. */
  align?: "start" | "end";
}

/**
 * Franja fotográfica a sangre entre secciones. La imagen se desplaza un poco más despacio que la página
 * (parallax suave con CSS scroll-driven, desactivado con movimiento reducido).
 */
export function PhotoInterlude({ slot, title, text, align = "start" }: PhotoInterludeProps) {
  const image = editorialImages[slot];
  return (
    <section className={`interlude interlude--${align}`} aria-label={typeof title === "string" ? title : undefined}>
      <div className="interlude__media">
        <img src={assetUrl(image.src)} srcSet={imageSrcSet(image)} sizes="100vw" alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" style={{ objectPosition: image.focus }} />
      </div>
      <div className="wrap interlude__copy">
        <h2 className="h2">{title}</h2>
        {text && <p className="interlude__text">{text}</p>}
      </div>
      <div className="wrap interlude__credit"><PhotoCredit slot={slot} overlay /></div>
    </section>
  );
}

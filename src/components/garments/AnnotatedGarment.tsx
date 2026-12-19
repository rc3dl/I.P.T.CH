import { useState } from "react";
import type { ProductId } from "../../data/products";
import { garmentNotes } from "../../data/garmentNotes";
import { editorialImages, type EditorialSlot } from "../../data/editorialImages";
import { assetUrl } from "../../data/products";
import { StatusTag } from "../ui/StatusTag";

const renderSlot: Record<ProductId, EditorialSlot> = { polo: "render-polo", varsity: "render-varsity", hoodie: "render-hoodie" };

/**
 * Render frontal de la prenda con puntos numerados encima y la lista de notas al lado.
 * La prenda es la imagen del proyecto tal cual: no se dibuja nada sobre ella salvo los puntos.
 * Pasar el puntero o el foco por una nota resalta su punto, y viceversa.
 */
export function AnnotatedGarment({ garment }: { garment: ProductId }) {
  const [active, setActive] = useState<number | null>(null);
  const notes = garmentNotes[garment];
  const image = editorialImages[renderSlot[garment]];
  const toggle = (i: number) => setActive(active === i ? null : i);
  return (
    <div className="annotated">
      <figure className="annotated__figure">
        <div className="annotated__media" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
          <img src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
          {notes.map((note, i) => (
            <button
              key={note.title}
              type="button"
              className={"hotspot" + (active === i ? " is-active" : "")}
              data-status={note.status}
              style={{ left: `${note.x}%`, top: `${note.y}%` }}
              aria-label={`${i + 1}. ${note.title}`}
              aria-pressed={active === i}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onClick={() => toggle(i)}
            >
              <span aria-hidden="true">{i + 1}</span>
            </button>
          ))}
        </div>
        <figcaption className="annotated__caption">{image.role}</figcaption>
      </figure>
      <ol className="notes annotated__notes">
        {notes.map((note, i) => (
          <li key={note.title}>
            <button
              type="button"
              className={"notes__btn" + (active === i ? " is-active" : "")}
              data-status={note.status}
              aria-pressed={active === i}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => toggle(i)}
            >
              <span className="notes__title">{note.title}</span>
              <span className="notes__detail">{note.detail}</span>
              <StatusTag status={note.status} />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

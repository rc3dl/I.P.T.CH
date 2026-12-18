import { useState } from "react";
import type { ProductId } from "../../data/products";
import { garmentNotes } from "../../data/garmentNotes";
import { GarmentFlat } from "./GarmentFlat";
import { StatusTag } from "../ui/StatusTag";

/**
 * Dibujo técnico con puntos numerados y su lista de notas.
 * Pasar el puntero o el foco por una nota resalta su punto en el dibujo, y viceversa.
 */
export function AnnotatedGarment({ garment, variant = "colour" }: { garment: ProductId; variant?: "colour" | "line" }) {
  const [active, setActive] = useState<number | null>(null);
  const notes = garmentNotes[garment];
  return (
    <div className="annotated">
      <div className="annotated__drawing">
        <GarmentFlat garment={garment} variant={variant} markers activeMarker={active} onMarker={setActive} />
      </div>
      <ol className="notes annotated__notes">
        {notes.map((note, i) => (
          <li key={note.title}>
            <button
              type="button"
              className={"notes__btn" + (active === i ? " is-active" : "")}
              data-status={note.status}
              aria-pressed={active === i}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(active === i ? null : i)}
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

import { useState } from "react";
import { Stack } from "../reactbits/Stack";
import { editorialImages, imageSrcSet, type EditorialSlot } from "../../data/editorialImages";
import { assetUrl } from "../../data/products";

/**
 * Fotos de la propuesta con modelos, en una pila que se pasa con el dedo, el ratón o el teclado
 * (Stack, de React Bits). Debajo, el texto alternativo de la foto de arriba para quien no la ve.
 */
export function Lookbook({ slots, name }: { slots: EditorialSlot[]; name: string }) {
  const [top, setTop] = useState(0);
  const current = editorialImages[slots[top]];
  return (
    <section className="lookbook theme-melton section" aria-labelledby="lookbook-title">
      <div className="wrap lookbook__grid">
        <div className="lookbook__copy">
          <h2 id="lookbook-title" className="h2">{name}, <em>puesta.</em></h2>
          <p className="lede">Así se vería la propuesta en el día a día de la promoción.</p>
          <p className="soft">Modelos y prendas generados digitalmente a partir del diseño. Ninguna prenda está fabricada todavía.</p>
          <p className="lookbook__hint">Desliza la foto de arriba o pulsa la flecha derecha para ver la siguiente · {top + 1} de {slots.length}</p>
          <p className="lookbook__alt" aria-live="polite">{current.alt}</p>
        </div>
        <div className="lookbook__stack">
          <Stack
            layout="deck"
            visible={3}
            radius={18}
            frame={8}
            frameColor="#eee5cf"
            tilt={12}
            spread={0.35}
            ariaLabel={`Fotos de ${name} con modelos: arrastra la de arriba o usa las flechas del teclado`}
            onChange={setTop}
            cards={slots.map((slot) => {
              const image = editorialImages[slot];
              return (
                <img
                  key={slot}
                  src={assetUrl(image.src)}
                  srcSet={imageSrcSet(image)}
                  sizes="(min-width: 860px) 40vw, 86vw"
                  alt=""
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ objectPosition: image.focus }}
                />
              );
            })}
          />
        </div>
      </div>
    </section>
  );
}

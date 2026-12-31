/**
 * Registro central de imágenes grandes. Cada página pide una por su «slot», nunca por su ruta.
 *
 * Regla (31-12-2026): una imagen entra si enseña algo de la propuesta. No se usan fotos de banco para ambientar;
 * si una página no tiene nada propio que mostrar, va sin foto.
 * Los modelos y las prendas de las fotos están generados digitalmente: nunca se presentan como estudiantes
 * reales ni como prendas fabricadas.
 */
export type EditorialSlot =
  | "modelo-polo-de-pie"
  | "varsity-con-parche"
  | "textil-melton";

export interface EditorialImage {
  src: string;
  /** Anchos disponibles de `src` con sufijo -<ancho>.webp; el primero es el más pequeño. */
  widths?: number[];
  width: number;
  height: number;
  alt: string;
  /** Qué es la imagen, dicho al lector. */
  role: string;
  /** Punto focal para object-position. */
  focus?: string;
}

export const editorialImages: Record<EditorialSlot, EditorialImage> = {
  "modelo-polo-de-pie": {
    src: "modelos/polo-de-pie-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 22%",
    alt: "Dos modelos con el Polo IPTCH frente a un edificio escolar, uno apoyado en el hombro del otro.",
    role: "Modelos y prendas generados digitalmente"
  },
  "varsity-con-parche": {
    src: "parches/chaqueta-1200.webp", widths: [640, 1200], width: 1200, height: 1344, focus: "50% 50%",
    alt: "La Varsity de frente: «Class of 27» en el pecho derecho, la I gótica en el izquierdo y, en una manga, el parche de Soldadura bajo el escudo «Promoción 2027».",
    role: "Ejemplo de cómo se vería. Montaje digital: ni la prenda ni el parche están fabricados"
  },
  "textil-melton": {
    src: "material-lab/03-melton-forest-green.webp", width: 1312, height: 1199,
    alt: "Paño Melton verde bosque en primer plano.", role: "Referencia textil"
  }
};

export function imageSrcSet(image: Pick<EditorialImage, "src" | "widths">): string | undefined {
  if (!image.widths?.length) return undefined;
  const base = (import.meta.env.BASE_URL ?? "/") + "assets/";
  const stem = image.src.replace(/-\d+\.webp$/, "");
  return image.widths.map((w) => `${base}${stem}-${w}.webp ${w}w`).join(", ");
}

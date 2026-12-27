/**
 * Registro central de imágenes editoriales.
 *
 * - Cada página pide una imagen por su «slot», nunca por su ruta.
 * - Para sustituir una foto temporal por la definitiva: copia el archivo a assets/editorial/,
 *   cambia `src`, `width`, `height`, `alt` y `credit` aquí, y pon `temporary: false`.
 * - Las fotos de stock son de AMBIENTE: no muestran el IPTCH, a sus estudiantes ni prendas fabricadas.
 *   Los renders son conceptos del proyecto, no prendas fabricadas.
 * - Las fotos de modelos son imágenes de la propuesta aportadas por el equipo: rostros y prendas
 *   generados digitalmente. Se usan tal cual (sin retocar rostros ni prendas) y nunca como prendas fabricadas.
 * - Inventario con licencias: docs/gestion/IMAGENES-PENDIENTES.md
 */
export type ModelSlot =
  | "modelo-varsity-frente-espalda"
  | "modelo-hoodie-pareja";

export type AmbientSlot =
  | "parches"
  | "comunidad"
  | "comunidad-propuesta"
  | "transparencia"
  | "archivo"
  | "fabricante"
  | "herramientas"
  | "identidad-verde";

export type EditorialSlot =
  | ModelSlot
  | AmbientSlot
  | "textil-melton";

export interface EditorialImage {
  src: string;
  /** Anchos disponibles de `src` con sufijo -<ancho>.webp; el primero es el más pequeño. */
  widths?: number[];
  width: number;
  height: number;
  alt: string;
  /** Qué es la imagen, dicho al lector (se muestra en el crédito). */
  role: string;
  /** Punto focal para object-position. */
  focus?: string;
  temporary: boolean;
  credit?: { author: string; source: string; page: string; license: string };
}

export const editorialImages: Record<EditorialSlot, EditorialImage> = {
  // Fotos de la propuesta aportadas por el equipo (assets/modelos/, originales en recursos/).
  "modelo-varsity-frente-espalda": {
    src: "modelos/varsity-frente-espalda-1312.webp", widths: [640, 960, 1312], width: 1312, height: 1199, focus: "50% 28%", temporary: false,
    alt: "Varsity Jacket de frente y de espaldas: «Class of 27» con laureles, la I gótica y la espalda con «Promoción 2027» y laurel dorado.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "textil-melton": {
    src: "material-lab/03-melton-forest-green.webp", width: 1312, height: 1199, temporary: false,
    alt: "Paño Melton verde bosque en primer plano.", role: "Referencia textil aportada"
  },
  // Fotografías externas de AMBIENTE (temporales, licencia verificada en la API de Commons el 18 y el 19-12-2026).
  // No muestran el IPTCH, a sus estudiantes ni prendas: complementan, nunca sustituyen, los recursos propios.
  "parches": {
    src: "parches/en-la-varsity-1200.webp", widths: [640, 1200], width: 1200, height: 1200, focus: "60% 60%", temporary: false,
    alt: "Detalle de la Varsity: la inicial gótica en el pecho y, en la manga, el escudo «Promoción 2027» sobre el parche de Soldadura.",
    role: "Ejemplo de cómo se vería en una manga. Montaje digital: ni la prenda ni el parche están fabricados"
  },
  "modelo-hoodie-pareja": {
    src: "modelos/hoodie-pareja-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 30%", temporary: false,
    alt: "Dos modelos abrazados con el Hoodie IPTCH verde oscuro, cordones crema y «2027» en la manga.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "comunidad": {
    src: "editorial/graduacion-birretes-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1127, focus: "50% 40%", temporary: true,
    alt: "Cientos de birretes lanzados al aire en una ceremonia de graduación, vista desde atrás.",
    role: "Imagen de ambiente: otra graduación, no la del IPTCH",
    credit: { author: "AKS.9955", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Square_academic_cap_(graduation_hats).JPG" }
  },
  "comunidad-propuesta": {
    src: "editorial/cuaderno-pinceles-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1313, focus: "40% 50%", temporary: true,
    alt: "Cuaderno en blanco junto a pinceles y una paleta de acuarelas sobre una mesa de madera.",
    role: "Imagen de ambiente",
    credit: { author: "Tim Arterbury", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:A_notebook_with_paint_brushes.jpg" }
  },
  "transparencia": {
    src: "editorial/cajas-archivo-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1472, focus: "50% 45%", temporary: true,
    alt: "Cajas de documentos numeradas en estanterías de un archivo.",
    role: "Imagen de ambiente (Archivos Nacionales del Reino Unido)",
    credit: { author: "The National Archives (Reino Unido)", source: "Wikimedia Commons", license: "CC BY 3.0", page: "https://commons.wikimedia.org/wiki/File:Boxes_of_documents_on_repository_shelving_at_The_National_Archives.jpg" }
  },
  "archivo": {
    src: "editorial/papel-antiguo-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "50% 50%", temporary: true,
    alt: "Hoja de papel antiguo, arrugada y de tono sepia.",
    role: "Imagen de ambiente: textura de papel",
    credit: { author: "Pink Sherbet Photography", source: "Wikimedia Commons", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Dark_Damaged_Old_Vintage_Book_Paper_Pages_Free_High_Resolution_Wallpaper_Texture_Creative_Commons_(8077075546).jpg" }
  },
  "fabricante": {
    src: "editorial/maquina-de-coser-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "35% 55%", temporary: true,
    alt: "Aguja y prensatelas de una máquina de coser en penumbra.",
    role: "Imagen de ambiente: no es la fábrica de Selmond",
    credit: { author: "Théotime (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Sewing_machine_(Unsplash).jpg" }
  },
  "herramientas": {
    src: "editorial/carretes-hilo-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "40% 55%", temporary: true,
    alt: "Carretes de madera con hilo granate, gris, negro y beige.",
    role: "Imagen de ambiente",
    credit: { author: "W.carter", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Wooden_spools_of_sewing_thread_in_different_colors_4.jpg" }
  },
  "identidad-verde": {
    src: "editorial/helecho-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1461, focus: "40% 50%", temporary: true,
    alt: "Hoja de helecho verde en primer plano sobre un suelo de hojas secas.",
    role: "Imagen de ambiente",
    credit: { author: "larsjuh", source: "Wikimedia Commons", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Fern_(5165279802).jpg" }
  },
};

export function imageSrcSet(image: Pick<EditorialImage, "src" | "widths">): string | undefined {
  if (!image.widths?.length) return undefined;
  const base = (import.meta.env.BASE_URL ?? "/") + "assets/";
  const stem = image.src.replace(/-\d+\.webp$/, "");
  return image.widths.map((w) => `${base}${stem}-${w}.webp ${w}w`).join(", ");
}

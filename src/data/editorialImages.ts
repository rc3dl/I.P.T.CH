/**
 * Registro central de imágenes editoriales.
 *
 * - Cada página pide una imagen por su «slot», nunca por su ruta.
 * - Para sustituir una foto temporal por la definitiva: copia el archivo a assets/editorial/,
 *   cambia `src`, `width`, `height`, `alt` y `credit` aquí, y pon `temporary: false`.
 * - Las fotos de stock son de AMBIENTE: no muestran el IPTCH, a sus estudiantes ni prendas fabricadas.
 *   Los renders son conceptos del proyecto, no prendas fabricadas.
 * - Inventario con licencias: docs/gestion/IMAGENES-PENDIENTES.md
 */
export type EditorialSlot =
  | "hero-fondo"
  | "materiales"
  | "parches"
  | "proceso"
  | "taller"
  | "comunidad"
  | "territorio"
  | "coleccion"
  | "identidad"
  | "render-polo"
  | "render-varsity"
  | "render-hoodie"
  | "textil-melton"
  | "textil-laurel"
  | "textil-rib";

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
  "render-polo": {
    src: "site_image_008.webp", width: 832, height: 1199, focus: "50% 30%", temporary: false,
    alt: "Render conceptual del Polo IPTCH: cuerpo verde con jaguar tono sobre tono, mangas negras y ribetes dorados.",
    role: "Render conceptual del proyecto"
  },
  "render-varsity": {
    src: "site_image_010.webp", width: 706, height: 796, focus: "50% 40%", temporary: false,
    alt: "Render conceptual de la Varsity Jacket: cuerpo verde, mangas crema, «Class of 27» y letra I bordada.",
    role: "Render conceptual del proyecto"
  },
  "render-hoodie": {
    src: "site_image_012.webp", width: 704, height: 782, focus: "50% 40%", temporary: false,
    alt: "Render conceptual del Hoodie IPTCH: verde oscuro, capucha forrada en dorado y «IPTCH» en el pecho.",
    role: "Render conceptual del proyecto"
  },
  "textil-melton": {
    src: "material-lab/03-melton-forest-green.webp", width: 1312, height: 1199, temporary: false,
    alt: "Paño Melton verde bosque en primer plano.", role: "Referencia textil aportada"
  },
  "textil-laurel": {
    src: "material-lab/09-gold-laurel-embroidery.webp", width: 1312, height: 1199, temporary: false,
    alt: "Bordado de laurel en hilo dorado sobre tela verde.", role: "Referencia textil aportada"
  },
  "textil-rib": {
    src: "material-lab/07-rib-green-cream-gold.jpg", width: 1312, height: 1199, temporary: false,
    alt: "Punto elástico tricolor verde, crema y dorado.", role: "Referencia textil aportada"
  },
  // Fotografías de ambiente: TEMPORALES, con licencia verificada en Commons el 18-12-2026.
  "hero-fondo": {
    src: "editorial/arquitectura-columnas-cupula-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "70% 40%", temporary: true,
    alt: "Fachada neoclásica con columnas y una cúpula bajo un cielo nublado.",
    role: "Imagen de ambiente (Old Royal Naval College, Greenwich; no es el IPTCH)",
    credit: { author: "Pixel.la Free Stock Photos", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Greenwich_Hospital_-_Royal_Naval_College_(23698680824).jpg" }
  },
  materiales: {
    src: "editorial/punto-lana-verde-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "60% 50%", temporary: true,
    alt: "Punto de lana verde bosque en primer plano.",
    role: "Imagen de ambiente: jersey de lana de museo, no es una tela de la colección",
    credit: { author: "Auckland War Memorial Museum (AM 1982.276-7)", source: "Wikimedia Commons", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Pullover_(AM_1982.276-7).jpg" }
  },
  parches: {
    src: "editorial/bordado-hilo-oro-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1650, focus: "50% 50%", temporary: true,
    alt: "Bordado con hilo de oro y plata en primer plano.",
    role: "Imagen de ambiente: bordado japonés, no es un parche del proyecto",
    credit: { author: "Ineffablebookkeeper", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Japanese_gold_and_silver_embroidery.jpg" }
  },
  proceso: {
    src: "editorial/maniqui-sastre-cinta-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "78% 50%", temporary: true,
    alt: "Maniquí de sastre con paño de raya diplomática y una cinta métrica al cuello.",
    role: "Imagen de ambiente de un taller de sastrería",
    credit: { author: "Igor Ovsyannykov (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Igor_Ovsyannykov_2017-05-08_(Unsplash).jpg" }
  },
  taller: {
    src: "editorial/maquina-de-coser-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "35% 55%", temporary: true,
    alt: "Aguja y prensatelas de una máquina de coser en penumbra.",
    role: "Imagen de ambiente: no es la fábrica de Selmond",
    credit: { author: "Théotime (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Sewing_machine_(Unsplash).jpg" }
  },
  comunidad: {
    src: "editorial/graduacion-birretes-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1127, focus: "50% 40%", temporary: true,
    alt: "Cientos de birretes lanzados al aire en una ceremonia de graduación, vista desde atrás.",
    role: "Imagen de ambiente: otra graduación, no la del IPTCH",
    credit: { author: "AKS.9955", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Square_academic_cap_(graduation_hats).JPG" }
  },
  territorio: {
    src: "editorial/la-chorrera-atardecer-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1238, focus: "50% 60%", temporary: true,
    alt: "Atardecer en Costa Verde, La Chorrera: un árbol grande en silueta y las luces del barrio.",
    role: "La Chorrera, Panamá Oeste (Costa Verde, al anochecer)",
    credit: { author: "George Lou", source: "Wikimedia Commons", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Dusk_in_Costa_Verde_area_of_La_Chorrera,_Panama_West.jpg" }
  },
  coleccion: {
    src: "editorial/chaquetas-perchero-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "50% 50%", temporary: true,
    alt: "Fila de chaquetas en perchas doradas con luz cálida.",
    role: "Imagen de ambiente: no son prendas de la colección",
    credit: { author: "Igor Ovsyannykov (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Blazer_Jackets_on_Rack_(Unsplash).jpg" }
  },
  identidad: {
    src: "editorial/biblioteca-clasica-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "50% 40%", temporary: true,
    alt: "Biblioteca clásica con estanterías de madera y techo artesonado.",
    role: "Imagen de ambiente (biblioteca del castillo de Chantilly; no es el IPTCH)",
    credit: { author: "Gabriel Ghnassia (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Chantilly_library_study_(Unsplash).jpg" }
  },
};

export function imageSrcSet(image: EditorialImage): string | undefined {
  if (!image.widths?.length) return undefined;
  const base = (import.meta.env.BASE_URL ?? "/") + "assets/";
  const stem = image.src.replace(/-\d+\.webp$/, "");
  return image.widths.map((w) => `${base}${stem}-${w}.webp ${w}w`).join(", ");
}

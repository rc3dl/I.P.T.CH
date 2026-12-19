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
  | "modelo-varsity-pareja"
  | "modelo-varsity-frente-espalda"
  | "modelo-varsity-frente-espalda-b"
  | "modelo-polo-sentados"
  | "modelo-polo-de-pie"
  | "modelo-hoodie-pareja"
  | "modelo-hoodie-boina"
  | "modelo-hoodie-nombres";

export type AmbientSlot =
  | "territorio"
  | "inicio-comunidad"
  | "bachilleres-inicio"
  | "bachilleres"
  | "parches"
  | "identidad"
  | "identidad-claustro"
  | "comunidad"
  | "comunidad-propuesta"
  | "transparencia"
  | "archivo"
  | "fabricante"
  | "herramientas"
  | "coleccion-clima"
  | "identidad-verde";

export type EditorialSlot =
  | ModelSlot
  | AmbientSlot
  | "render-polo"
  | "render-varsity"
  | "render-hoodie"
  | "textil-melton"
  | "textil-laurel";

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
  "modelo-varsity-pareja": {
    src: "modelos/varsity-pareja-1312.webp", widths: [640, 960, 1312], width: 1312, height: 1199, focus: "50% 30%", temporary: false,
    alt: "Dos modelos con la Varsity Jacket verde de mangas crema: ella de frente con «Class of 27» y él de espaldas con «Promoción 2027» y una rama de laurel.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-varsity-frente-espalda": {
    src: "modelos/varsity-frente-espalda-1312.webp", widths: [640, 960, 1312], width: 1312, height: 1199, focus: "50% 28%", temporary: false,
    alt: "Varsity Jacket de frente y de espaldas: «Class of 27» con laureles, la I gótica y la espalda con «Promoción 2027» y laurel dorado.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-varsity-frente-espalda-b": {
    src: "modelos/varsity-frente-espalda-b-1312.webp", widths: [640, 960, 1312], width: 1312, height: 1199, focus: "50% 28%", temporary: false,
    alt: "Dos modelos con la Varsity Jacket frente al edificio: parche IPTCH en la manga, «Class of 27» y la espalda «Promoción 2027».",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-polo-sentados": {
    src: "modelos/polo-sentados-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 30%", temporary: false,
    alt: "Dos modelos sentados con el Polo IPTCH verde de jaguar, mangas negras y ribetes dorados.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-polo-de-pie": {
    src: "modelos/polo-de-pie-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 30%", temporary: false,
    alt: "Dos modelos de pie con el Polo IPTCH: jaguar verde tono sobre tono, «IPTCH» con laureles e insignia en la manga.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-hoodie-pareja": {
    src: "modelos/hoodie-pareja-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 30%", temporary: false,
    alt: "Dos modelos abrazados con el Hoodie IPTCH verde oscuro, cordones crema y «2027» en la manga.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-hoodie-boina": {
    src: "modelos/hoodie-boina-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 30%", temporary: false,
    alt: "Dos modelos con el Hoodie IPTCH y pantalón blanco; ella lleva boina negra. «IPTCH» en el pecho y «2027» en la manga.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
  "modelo-hoodie-nombres": {
    src: "modelos/hoodie-nombres-1199.webp", widths: [640, 960, 1199], width: 1199, height: 1312, focus: "50% 30%", temporary: false,
    alt: "Dos modelos con el Hoodie IPTCH personalizado con su nombre bordado junto al bolsillo.",
    role: "Fotografía de la propuesta con modelos generados digitalmente; ninguna prenda está fabricada todavía"
  },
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
  // Fotografías externas de AMBIENTE (temporales, licencia verificada en la API de Commons el 18 y el 19-12-2026).
  // No muestran el IPTCH, a sus estudiantes ni prendas: complementan, nunca sustituyen, los recursos propios.
  "territorio": {
    src: "editorial/la-chorrera-atardecer-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1238, focus: "50% 60%", temporary: true,
    alt: "Atardecer en Costa Verde, La Chorrera: un árbol grande en silueta y las luces del barrio.",
    role: "La Chorrera, Panamá Oeste (Costa Verde, al anochecer)",
    credit: { author: "George Lou", source: "Wikimedia Commons", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Dusk_in_Costa_Verde_area_of_La_Chorrera,_Panama_West.jpg" }
  },
  "inicio-comunidad": {
    src: "editorial/bosque-luz-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1238, focus: "40% 50%", temporary: true,
    alt: "Bosque verde atravesado por rayos de sol entre los árboles.",
    role: "Imagen de ambiente (jardín botánico de Bangladés)",
    credit: { author: "Mahbub Hasan Mreedul", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Sunbeams_Filtering_Through_the_Forest_Canopy_at_National_Botanical_Garden,_Bangladesh.jpg" }
  },
  "bachilleres-inicio": {
    src: "editorial/libros-estanteria-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "60% 50%", temporary: true,
    alt: "Lomos de libros antiguos de tela con letras doradas en una estantería.",
    role: "Imagen de ambiente",
    credit: { author: "Clem Onojeghuo (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Old_books_on_bookshelf._(Unsplash).jpg" }
  },
  "bachilleres": {
    src: "editorial/libro-abierto-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1469, focus: "50% 55%", temporary: true,
    alt: "Libro abierto delante de una estantería de biblioteca.",
    role: "Imagen de ambiente",
    credit: { author: "Shixart1985", source: "Wikimedia Commons", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:An_open_book_is_placed_in_front_of_a_library_shelf.jpg" }
  },
  "parches": {
    src: "editorial/laurel-hojas-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "45% 45%", temporary: true,
    alt: "Rama de laurel con hojas verdes y frutos oscuros.",
    role: "Imagen de ambiente: laurel natural (Laurus nobilis), no es un parche del proyecto",
    credit: { author: "Petro Stelte", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Laurus-nobilis-Sitia-Crete.jpg" }
  },
  "identidad": {
    src: "editorial/biblioteca-clasica-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "50% 40%", temporary: true,
    alt: "Biblioteca clásica con estanterías de madera y techo artesonado.",
    role: "Imagen de ambiente (biblioteca del castillo de Chantilly; no es el IPTCH)",
    credit: { author: "Gabriel Ghnassia (Unsplash)", source: "Wikimedia Commons", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Chantilly_library_study_(Unsplash).jpg" }
  },
  "identidad-claustro": {
    src: "editorial/claustro-gotico-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1467, focus: "50% 50%", temporary: true,
    alt: "Claustro de arcos góticos iluminado por el sol.",
    role: "Imagen de ambiente (claustro europeo; no es el IPTCH)",
    credit: { author: "Michael Gaylard", source: "Wikimedia Commons", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Sunlit_Gothic_Cloister_Walkway_with_Visitors_(55248518427).jpg" }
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
  "coleccion-clima": {
    src: "editorial/calzada-amador-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1238, focus: "50% 55%", temporary: true,
    alt: "Atardecer naranja en la Calzada de Amador, Panamá, con una palmera en silueta.",
    role: "Imagen de ambiente: Calzada de Amador, ciudad de Panamá",
    credit: { author: "Edwinosb", source: "Wikimedia Commons", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Causeway_de_Amador_17-12-14.jpg" }
  },
  "identidad-verde": {
    src: "editorial/helecho-2200.webp", widths: [800, 1400, 2200], width: 2200, height: 1461, focus: "40% 50%", temporary: true,
    alt: "Hoja de helecho verde en primer plano sobre un suelo de hojas secas.",
    role: "Imagen de ambiente",
    credit: { author: "larsjuh", source: "Wikimedia Commons", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Fern_(5165279802).jpg" }
  },
};

export function imageSrcSet(image: EditorialImage): string | undefined {
  if (!image.widths?.length) return undefined;
  const base = (import.meta.env.BASE_URL ?? "/") + "assets/";
  const stem = image.src.replace(/-\d+\.webp$/, "");
  return image.widths.map((w) => `${base}${stem}-${w}.webp ${w}w`).join(", ");
}

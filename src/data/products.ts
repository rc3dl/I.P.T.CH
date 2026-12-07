export type ProductView = "front" | "back" | "detail";
export type ProductId = "polo" | "varsity" | "hoodie";

export interface Product {
  id: ProductId;
  number: string;
  name: string;
  englishName: string;
  tagline: string;
  description: string;
  image: string;
  front: string;
  back: string;
  detail: string;
  lookbook: string;
  material: string;
  summary: string;
  specifications: { label: string; value: string; note?: string }[];
  features: string[];
  construction: { label: string; value: string }[];
}

export const products: Product[] = [
  {
    id: "polo",
    number: "01",
    name: "Polo IPTCH",
    englishName: "Institutional polo",
    tagline: "El carácter del jaguar, tejido para todos los días.",
    description: "Polo de cuerpo verde institucional en piqué y mangas cortas charcoal/negro. Mantiene cuello verde con línea dorada, tapeta con botones dorados, ribetes verde/dorado, jaguar tonal de gran formato y PROMOCIÓN 2027 en espalda. IPTCH y laureles se resuelven con bordado plano.",
    image: "site_image_003.webp",
    front: "site_image_008.webp",
    back: "site_image_009.webp",
    detail: "material-pique-concept.svg",
    lookbook: "modelos_polo.png",
    material: "Piqué 200–220 GSM · rango inicial",
    summary: "Piqué verde, mangas charcoal, jaguar tonal y bordado plano institucional.",
    specifications: [
      { label: "Tejido", value: "Piqué", note: "No Single Jersey" },
      { label: "Gramaje", value: "200–220 GSM", note: "Muestras iniciales" },
      { label: "Mangas", value: "Charcoal", note: "Contraste oscuro" }
    ],
    features: [
      "Cuerpo verde y mangas charcoal/negro en piqué; composición por confirmar.",
      "Cuello verde con línea dorada, botones dorados y ribete verde/dorado en ambas mangas.",
      "Jaguar tonal mediante impresión localizada; comparar impresión pigmentaria y serigrafía base agua en muestra.",
      "IPTCH y laureles en bordado plano; una insignia institucional fija en manga izquierda. Sin parches personales ni académicos."
    ],
    construction: [
      { label: "Composición", value: "Por confirmar. Alternativa inicial: 60–65% algodón / 35–40% poliéster; no seleccionada." },
      { label: "Jaguar", value: "Impresión tonal localizada. Comparar pigmentaria y serigrafía base agua compatibles con piqué; probar tacto, adherencia, elasticidad y lavado." },
      { label: "Bordado", value: "Hilo poliéster, relleno tatami, contornos satinados y entretela adecuada. Sin chenille grueso." },
      { label: "Espalda", value: "PROMOCIÓN 2027 dorado mediante aplicación ligera o impresión con contorno definido, sujeto a muestra física." },
      { label: "Insignia", value: "Una insignia IPTCH fija en manga izquierda. Manga contraria solo conserva diseño tonal. Sin parches personales ni académicos." }
    ]
  },
  {
    id: "varsity",
    number: "02",
    name: "Varsity Jacket",
    englishName: "Letterman jacket",
    tagline: "Una pieza insignia. Tres capas de identidad.",
    description: "Cuerpo verde oscuro y mangas textiles crema, con cuello, puños y cintura en rib tricolor verde/crema/dorado. El frente combina I gótica en chenille, CLASS OF 27 en Tackle Twill con laureles, nombre cursivo e insignia institucional. La espalda conserva PROMOCIÓN 2027 y laurel dorado inferior; las mangas llevan franjas diagonales cosidas y sistema de insignias institucional, académico y personal.",
    image: "site_image_002.webp",
    front: "site_image_010.webp",
    back: "site_image_011.webp",
    detail: "material-chenille-concept.svg",
    lookbook: "modelos_varsity.png",
    material: "Melton-look 320–360 GSM · sarga 240–280 GSM",
    summary: "Cuerpo Melton-look verde, mangas crema, rib tricolor, Chenille y Tackle Twill.",
    specifications: [
      { label: "Cuerpo", value: "320–360 GSM", note: "Melton-look" },
      { label: "Mangas", value: "240–280 GSM", note: "Sarga crema" },
      { label: "Rib", value: "2×2", note: "Tricolor" }
    ],
    features: [
      "Cuerpo Melton-look compacto; poliéster como construcción principal inicial.",
      "Mangas textiles de sarga crema poliéster/algodón, mate y flexible; no cuero ni PU brillante.",
      "I gótica en chenille con borde satinado; CLASS OF 27 y espalda en Tackle Twill / appliqué.",
      "Manga derecha del estudiante: insignia institucional. Manga izquierda: emblema académico arriba y parche personal abajo."
    ],
    construction: [
      { label: "Cuerpo principal", value: "Melton-look compacto, poliéster 100% como alternativa sintética inicial; mate, 320–360 GSM." },
      { label: "Premium", value: "Melton 80% lana / 20% poliamida (nylon); cotización independiente." },
      { label: "Mangas", value: "Sarga crema; propuesta inicial 65% poliéster / 35% algodón, 240–280 GSM, mate y flexible." },
      { label: "Frente", value: "I gótica: chenille con borde satinado. CLASS OF 27: Tackle Twill. Laureles: bordado plano. Nombre: bordado cursivo." },
      { label: "Espalda", value: "PROMOCIÓN 2027 en Tackle Twill o appliqué multicapa; contornos satinados. Laurel inferior bordado plano." },
      { label: "Construcción", value: "Rib 2×2 con franjas uniformes, broches metálicos, bolsillos diagonales reforzados, forro ligero de poliéster y costuras interiores limpias." }
    ]
  },
  {
    id: "hoodie",
    number: "03",
    name: "Hoodie IPTCH",
    englishName: "Pullover hoodie",
    tagline: "Comfort de colección, con detalles que hablan por sí solos.",
    description: "Hoodie pullover sin cremallera, de cuerpo verde institucional en French Terry loopback sin cepillar. Mantiene exterior de capucha verde e interior dorado ligero, cordones crema con terminales metálicas dorado antiguo, bolsillo canguro con vivo textil dorado, IPTCH en el pecho, insignia institucional en una manga, 2027 vertical en la opuesta, nombre cursivo y PROMOCIÓN 2027 en espalda.",
    image: "site_image_004.webp",
    front: "site_image_012.webp",
    back: "site_image_013.webp",
    detail: "material-french-terry-loopback.svg",
    lookbook: "modelos_hoodie.png",
    material: "French Terry loopback · objetivo ~280 GSM",
    summary: "French Terry sin cepillar, capucha forrada en dorado y bolsillo con vivo cosido.",
    specifications: [
      { label: "Objetivo", value: "~280 GSM", note: "Comparar 260 / 280 / 300" },
      { label: "Mezcla", value: "80 / 20", note: "Propuesta inicial" },
      { label: "Interior", value: "Loopback", note: "Sin cepillar" }
    ],
    features: [
      "French Terry 80% algodón / 20% poliéster como mezcla inicial a cotizar; objetivo cercano a 280 GSM.",
      "Comparar muestras 260 / 280 / 300 GSM. Interior loopback visible, sin fleece cepillado salvo aprobación expresa.",
      "Capucha: exterior French Terry verde; forro Single Jersey dorado de 160–190 GSM.",
      "Bolsillo canguro reforzado con vivo dorado cosido; nombre cursivo, insignia institucional y detalles textiles cosidos."
    ],
    construction: [
      { label: "Composición", value: "80% algodón / 20% poliéster propuesto, no confirmado. 95/5 algodón/elastano queda como alternativa." },
      { label: "Gramaje", value: "Objetivo aproximado 280 GSM; comparar muestras 260, 280 y 300 GSM." },
      { label: "Capucha", value: "Exterior French Terry verde. Forro Single Jersey dorado antiguo 160–190 GSM, ligero." },
      { label: "Bolsillo", value: "Canguro de doble entrada en tejido principal; esquinas superiores reforzadas, puntadas de seguridad y vivo/cinta dorada cosida." },
      { label: "Decoración", value: "IPTCH: appliqué ligero con borde bordado. 2027 vertical: aplicación ligera. Nombre: bordado plano cursivo. Espalda: aplicación ligera o bordado sujeto a muestra." },
      { label: "Cierre", value: "Pullover, sin cremallera. Cualquier elasticidad transversal se documentará solo si el fabricante la confirma en su ficha textil." }
    ]
  }
];

export const assetUrl = (name: string) => import.meta.env.BASE_URL + "assets/" + name;
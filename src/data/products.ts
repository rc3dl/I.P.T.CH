export type ProductView = "front" | "back" | "detail";
export type ProductId = "polo" | "varsity" | "hoodie";

export interface Product {
  id: ProductId;
  sourceId: string;
  number: string;
  name: string;
  englishName: string;
  tagline: string;
  description: string;
  intendedUse: string;
  detailNote: string;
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
    sourceId: "iptch-master-brief",
    number: "01",
    name: "Polo IPTCH",
    englishName: "Institutional polo",
    tagline: "El carácter del jaguar, tejido para todos los días.",
    description: "Polo de cuerpo verde en poliéster 100% apto para sublimación, con jaguar de gran formato sublimado, mangas negras, franja dorada en puños, cuello rib rayado verde/dorado y botones dorado antiguo. IPTCH y laureles se resuelven con bordado plano.",
    intendedUse: "Prenda ligera para uso cotidiano, sujeta a validar el tejido, el gramaje y el color mediante ficha técnica y muestra física.",
    detailNote: "La imagen ampliada es una referencia de textura textil; no demuestra la construcción final del Polo ni el resultado de sublimación.",
    image: "site_image_003.webp",
    front: "site_image_008.webp",
    back: "site_image_009.webp",
    detail: "material-lab/01-pique-forest-green.avif",
    lookbook: "modelos_polo.webp",
    material: "Poliéster 100% · interlock o piqué fino para sublimación · 160–220 GSM",
    summary: "Poliéster verde sublimado con jaguar, mangas negras y detalles institucionales bordados.",
    specifications: [
      { label: "Tejido", value: "Poliéster 100%", note: "Interlock o piqué fino apto para sublimación" },
      { label: "Gramaje", value: "160–220 GSM", note: "Objetivo; confirmar ficha técnica" },
      { label: "Mangas", value: "Negras", note: "Franja dorada en puños" }
    ],
    features: [
      "Cuerpo de poliéster 100%, interlock o piqué fino apto para sublimación; tipo y gramaje por confirmar.",
      "Jaguar de gran formato sublimado sobre poliéster; solicitar strike-off de color y estabilidad.",
      "Mangas negras con franja dorada en puños; cuello rib rayado verde/dorado y botones dorado antiguo.",
      "IPTCH y laureles en bordado plano; una insignia institucional fija en manga izquierda."
    ],
    construction: [
      { label: "Composición", value: "Poliéster 100%; interlock o piqué fino compatible con sublimación. Confirmar construcción y gramaje de 160–220 g/m²." },
      { label: "Jaguar", value: "Sublimación de gran formato sobre poliéster. Solicitar strike-off de color, definición y estabilidad tras lavado." },
      { label: "Bordado", value: "Hilo poliéster, relleno tatami, contornos satinados y entretela adecuada. Sin chenille grueso." },
      { label: "Espalda", value: "PROMOCIÓN 2027 dorado mediante aplicación ligera o impresión con contorno definido, sujeto a muestra física." },
      { label: "Insignia", value: "Una insignia IPTCH fija en manga izquierda. No añadir parches personales ni académicos al Polo." }
    ]
  },
  {
    id: "varsity",
    sourceId: "iptch-master-brief",
    number: "02",
    name: "Varsity Jacket",
    englishName: "Letterman jacket",
    tagline: "Una pieza insignia. Tres capas de identidad.",
    description: "Cuerpo verde bosque en Melton de lana/nylon 80/20 como referencia principal y mangas crema en PU mate tipo gamuza de 0.8 mm (alternativa a muestrear: Melton crema), con rib tricolor verde/crema/dorado. El frente combina I gótica en chenille, CLASS OF 27 en Tackle Twill con laureles, nombre cursivo e insignia institucional. La espalda conserva PROMOCIÓN 2027 y laurel dorado inferior; las mangas llevan franjas diagonales cosidas y sistema de insignias institucional, académico y personal.",
    intendedUse: "Prenda para ceremonias, espacios con aire acondicionado, noches y fotografías. El peso y la caída definitivos dependen de la muestra física.",
    detailNote: "La referencia de Chenille muestra una letra S y documenta la técnica; no es el arte final de la I gótica de la promoción.",
    image: "site_image_002.webp",
    front: "site_image_010.webp",
    back: "site_image_011.webp",
    detail: "material-lab/05-chenille-green-gold-cream.webp",
    lookbook: "modelos_varsity.webp",
    material: "Melton lana/nylon 80/20 (ref. comercial 24 oz) · mangas PU mate tipo gamuza 0.8 mm",
    summary: "Cuerpo Melton verde, mangas crema mate tipo gamuza, rib tricolor, Chenille y Tackle Twill.",
    specifications: [
      { label: "Cuerpo", value: "Melton 80/20", note: "Lana/nylon; referencia comercial 24 oz" },
      { label: "Mangas", value: "PU mate", note: "Tipo gamuza crema · 0.8 mm" },
      { label: "Rib", value: "2×2", note: "Tricolor" }
    ],
    features: [
      "Cuerpo Melton 80% lana / 20% nylon; solicitar gramaje exacto en g/m² y base de medición de la referencia 24 oz.",
      "Mangas PU mate tipo gamuza crema, espesor de referencia 0.8 mm; alternativa a muestrear: Melton crema. No es cuero genuino ni sarga.",
      "I gótica en chenille con borde satinado; CLASS OF 27 y espalda en Tackle Twill / appliqué.",
      "Insignia institucional en manga izquierda, parche académico en manga derecha y parche personal pequeño en pecho derecho; distribución provisional."
    ],
    construction: [
      { label: "Cuerpo principal", value: "Melton 80% lana / 20% nylon. Solicitar gramaje en g/m² y base de medición de la referencia comercial 24 oz." },
      { label: "Alternativa", value: "Mezcla lana/poliéster 400–450 g/m², sujeta a ficha técnica y muestra." },
      { label: "Mangas", value: "PU mate tipo gamuza crema, 0.8 mm de referencia; alternativa: Melton crema. Confirmar sustrato y desempeño." },
      { label: "Frente", value: "I gótica: chenille con borde satinado. CLASS OF 27: Tackle Twill. Laureles: bordado plano. Nombre: bordado cursivo." },
      { label: "Espalda", value: "PROMOCIÓN 2027 en Tackle Twill o appliqué multicapa; contornos satinados. Laurel inferior bordado plano." },
      { label: "Construcción", value: "Rib 2×2 con franjas uniformes, broches metálicos, bolsillos diagonales reforzados, forro ligero de poliéster y costuras interiores limpias." }
    ]
  },
  {
    id: "hoodie",
    sourceId: "iptch-master-brief",
    number: "03",
    name: "Hoodie IPTCH",
    englishName: "Pullover hoodie",
    tagline: "Comfort de colección, con detalles que hablan por sí solos.",
    description: "Hoodie pullover sin cremallera, de cuerpo verde institucional en French Terry loopback sin cepillar. Mantiene exterior de capucha verde e interior dorado ligero, cordones crema con terminales metálicas dorado antiguo solo en tallas donde resulte apropiado; omitirlos en tallas infantiles o juveniles por prudencia, bolsillo canguro con vivo textil dorado, IPTCH en el pecho, insignia institucional en una manga, 2027 vertical en la opuesta, nombre cursivo y PROMOCIÓN 2027 en espalda.",
    intendedUse: "Prenda de uso cotidiano, condicionada a validar el gramaje, la caída y la comodidad en Panamá.",
    detailNote: "La referencia visual muestra Single Jersey dorado para el forro interior de capucha; no es una muestra física aprobada.",
    image: "site_image_004.webp",
    front: "site_image_012.webp",
    back: "site_image_013.webp",
    detail: "material-lab/02-french-terry-green.webp",
    lookbook: "modelos_hoodie.webp",
    material: "French Terry loopback · objetivo 280–300 GSM",
    summary: "French Terry sin cepillar, capucha forrada en dorado y bolsillo con vivo cosido.",
    specifications: [
      { label: "Objetivo", value: "280–300 GSM", note: "Comparar muestras físicas" },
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
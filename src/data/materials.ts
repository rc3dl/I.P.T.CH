import type { ProductId } from "./products";
export type MaterialReference = {
  code: string;
  name: string;
  family: string;
  application: string;
  target: string;
  composition: string;
  image: string;
  imageFit?: "cover" | "contain";
  products: ProductId[];
  sourceIds: string[];
  status: "visual-reference" | "physical-sample-pending" | "approved";
  isPhysicalSample: boolean;
  sourceName: string;
  construction: string;
  note: string;
};

export const materials: MaterialReference[] = [
  {
    code: "01",
    name: "Piqué forest",
    family: "POLO / MAIN BODY",
    products: ["polo"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Cuerpo verde del Polo institucional",
    target: "160–220 GSM · objetivo para poliéster sublimado",
    composition: "Poliéster 100%; interlock o piqué fino apto para sublimación. Confirmar construcción exacta.",
    image: "material-lab/01-pique-forest-green.avif",
    sourceName: "01.avif · referencia aportada",
    construction: "Referencia de superficie. El Polo requiere poliéster 100% compatible con sublimación; validar si el proveedor ofrece interlock o piqué fino.",
    note: "No describir el Polo como piqué de algodón sublimado. La sublimación de la propuesta requiere sustrato de poliéster."
  },
  {
    code: "02",
    name: "French Terry",
    family: "HOODIE / LOOPBACK",
    products: ["hoodie"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Cuerpo y exterior de capucha del Hoodie",
    target: "Comparar muestras 260 / 280 / 300 GSM",
    composition: "80% algodón / 20% poliéster · mezcla inicial propuesta, no confirmada.",
    image: "material-lab/02-french-terry-green.webp",
    sourceName: "02.webp · referencia aportada",
    construction: "Punto French Terry con superficie exterior compacta y bucles interiores sin cepillar.",
    note: "El rango de gramaje corresponde a muestras a comparar para IPTCH, no a una medición de esta imagen."
  },
  {
    code: "03",
    name: "Melton forest",
    family: "VARSITY / BODY",
    products: ["varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Cuerpo verde oscuro de la Varsity",
    target: "Melton lana/nylon 80/20 · referencia comercial 24 oz; g/m² por confirmar",
    composition: "Referencia principal: 80% lana / 20% nylon. Alternativa a muestrear: mezcla lana/poliéster 400–450 g/m².",
    image: "material-lab/03-melton-forest-green.webp",
    sourceName: "03.webp · referencia aportada",
    construction: "Melton de lana/nylon como referencia. Solicitar ficha que indique g/m² y base de medición de 24 oz; comparar mano, caída, pilling y estabilidad.",
    note: "La fotografía no confirma composición de fibras ni proveedor."
  },
  {
    code: "04",
    name: "Cream twill reference",
    family: "VARSITY / ALTERNATIVE REFERENCE",
    products: ["varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Referencia textil alternativa; la especificación actual de mangas es PU mate tipo gamuza crema",
    target: "PU mate tipo gamuza · 0.8 mm de referencia; muestra pendiente",
    composition: "La imagen es sarga/twill y no representa el PU. Composición del PU y alternativa Melton crema por confirmar.",
    image: "material-lab/04-twill-cream.webp",
    sourceName: "04.webp · referencia aportada",
    construction: "La foto solo documenta sarga. No usarla como representación de la manga especificada; solicitar muestra de PU mate tipo gamuza crema de 0.8 mm o Melton crema alternativo.",
    note: "No presentar esta imagen como material aprobado de manga; la decisión actual es PU mate tipo gamuza, no sarga."
  },
  {
    code: "05",
    name: "Chenille",
    family: "VARSITY / GOTHIC I",
    products: ["varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Referencia de técnica Chenille; la imagen contiene una letra S, no es el arte final de la I gótica",
    target: "Altura de pelo, densidad y borde por aprobar",
    composition: "Hilos, respaldo y entretela por especificar.",
    image: "material-lab/05-chenille-green-gold-cream.webp",
    imageFit: "contain",
    sourceName: "05.png · referencia aportada",
    construction: "Aplicación de chenille de superficie elevada, con contorno bordado. Técnica decorativa distinta de Tackle Twill.",
    note: "Es una referencia de técnica; no representa un parche personal o académico oficial."
  },
  {
    code: "06",
    name: "Tackle Twill",
    family: "VARSITY / APPLIQUÉ",
    products: ["varsity", "hoodie"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "CLASS OF 27 y letras aplicadas",
    target: "Capas, contorno y puntada por validar",
    composition: "Tejido de aplicación y soporte por especificar.",
    image: "material-lab/06-render-class-of-27.webp",
    sourceName: "Detalle del render de la Varsity · diseño propio",
    construction: "Piezas de tejido cortadas y aplicadas por capas, con contornos cosidos.",
    note: "La imagen es un detalle del render de la Varsity: enseña dónde van las letras y cómo se superponen las capas, no la textura real del twill. Tackle Twill no es Chenille: no tiene el mismo pelo elevado."
  },
  {
    code: "07",
    name: "Rib 2×2 tricolor",
    family: "VARSITY / RIB",
    products: ["varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Cuello, puños y cintura de Varsity",
    target: "Franjas verde, crema y dorado uniforme",
    composition: "Pendiente de proveedor y prueba de recuperación elástica.",
    image: "material-lab/07-rib-green-cream-gold.jpg",
    sourceName: "07.jpg · referencia aportada",
    construction: "Tejido de punto acanalado 2×2 con franjas integradas.",
    note: "Evaluar recuperación, torsión, unión a cuerpo y mangas y estabilidad tras lavado."
  },
  {
    code: "08",
    name: "Single Jersey ochre",
    family: "HOODIE / HOOD LINING",
    products: ["hoodie"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Solo forro interior dorado de capucha",
    target: "160–190 GSM · objetivo de desarrollo",
    composition: "Pendiente de ficha técnica del proveedor.",
    image: "material-lab/08-single-jersey-ochre.jpg",
    sourceName: "08.jpg · referencia aportada",
    construction: "Punto Single Jersey ligero para forro. No es el tejido principal del Hoodie.",
    note: "No confundir con French Terry loopback ni transferir su gramaje al cuerpo de la prenda."
  },
  {
    code: "09",
    name: "Gold laurel embroidery",
    family: "DECORATION / GOLD THREAD",
    products: ["polo", "varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Laureles dorados del Polo y la Varsity",
    target: "Prueba de puntada y legibilidad pendiente",
    composition: "Tipo de hilo, título, soporte y entretela por confirmar.",
    image: "material-lab/09-render-laurel.webp",
    sourceName: "Detalle del render de la Varsity · diseño propio",
    construction: "Bordado dorado sobre tejido verde; evaluar densidad, dirección de puntada, relieve y reverso.",
    note: "La imagen es un detalle del render de la Varsity, no un bordado hecho. El hilo, el color y la puntada dependen de una prueba."
  }
];

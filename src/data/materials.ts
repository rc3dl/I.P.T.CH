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
    name: "Piqué verde bosque",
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
    note: "La foto enseña el tejido; el verde del Hoodie es más oscuro. El gramaje corresponde a muestras por comparar, no a esta imagen."
  },
  {
    code: "03",
    name: "Melton verde bosque",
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
    name: "Manga crema",
    family: "VARSITY / ALTERNATIVE REFERENCE",
    products: ["varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "Mangas de la Varsity",
    target: "PU mate tipo gamuza · 0.8 mm de referencia; muestra pendiente",
    composition: "PU mate tipo gamuza o, como alternativa, Melton crema. Por confirmar.",
    image: "material-lab/04-render-manga.webp",
    sourceName: "Detalle del render de la Varsity",
    construction: "Hay que pedir una muestra de PU mate tipo gamuza crema de 0.8 mm y otra de Melton crema para comparar.",
    note: "La imagen es un detalle del render de la Varsity: enseña el color buscado, no la textura real del material."
  },
  {
    code: "05",
    name: "Chenille",
    family: "VARSITY / GOTHIC I",
    products: ["varsity"],
    sourceIds: ["iptch-master-brief"],
    status: "visual-reference",
    isPhysicalSample: false,
    application: "La I gótica del pecho",
    target: "Altura de pelo, densidad y borde por aprobar",
    composition: "Hilos, respaldo y entretela por especificar.",
    image: "material-lab/05-render-chenille.webp",
    sourceName: "Detalle del render de la Varsity",
    construction: "Aplicación de chenille de superficie elevada, con contorno bordado. Técnica decorativa distinta de Tackle Twill.",
    note: "La imagen es un detalle del render de la Varsity, no una aplicación hecha. El pelo y el borde dependen de una prueba."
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
    note: "La foto enseña el tejido, no los tonos finales. Hay que evaluar recuperación, torsión y estabilidad tras el lavado."
  },
  {
    code: "08",
    name: "Jersey ocre",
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
    name: "Laurel bordado en oro",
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

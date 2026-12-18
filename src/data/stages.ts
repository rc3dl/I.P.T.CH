import type { Status } from "./garmentNotes";

/** Etapas de desarrollo de la colección. Solo la primera está en curso (revisión documental 2026-12-07). */
export interface Stage {
  id: string;
  name: string;
  current: boolean;
  stateLabel: string;
  status: Status;
  summary: string;
  needs: string[];
}

export const stages: Stage[] = [
  {
    id: "concepto",
    name: "Concepto y especificación",
    current: true,
    stateLabel: "En curso",
    status: "propuesta",
    summary: "Diseño de las tres prendas, materiales objetivo, técnicas de decoración y ubicación de insignias.",
    needs: ["Láminas de diseño de Polo, Varsity y Hoodie", "Especificación técnica maestra", "Nueve referencias textiles", "Propuestas de parches"]
  },
  {
    id: "fichas",
    name: "Fichas técnicas",
    current: false,
    stateLabel: "Pendiente",
    status: "pendiente",
    summary: "El proveedor documenta composición, gramaje, construcción y tabla de tallas de cada prenda.",
    needs: ["Composición y gramaje en g/m²", "Tabla graduada de tallas con tolerancias", "Digitalización de bordados y aplicaciones"]
  },
  {
    id: "muestras",
    name: "Muestras físicas",
    current: false,
    stateLabel: "Pendiente",
    status: "pendiente",
    summary: "Una muestra de cada tejido y un prototipo de cada prenda, revisados también después del lavado.",
    needs: ["Muestras textiles identificadas y lab dips", "Strike-off de sublimación del jaguar", "Prototipo de Polo, Varsity y Hoodie"]
  },
  {
    id: "aprobacion",
    name: "Aprobación escrita",
    current: false,
    stateLabel: "Pendiente",
    status: "pendiente",
    summary: "El instituto y el equipo de promoción aprueban por escrito la muestra maestra, el arte y la distribución.",
    needs: ["Arte final de parches e insignias", "Distribución de insignias en la Varsity", "Firma de la muestra maestra"]
  },
  {
    id: "produccion",
    name: "Producción",
    current: false,
    stateLabel: "No aprobada",
    status: "no-aprobado",
    summary: "Fabricación en serie. No se autoriza antes de aprobar muestras y prototipos.",
    needs: ["Proveedor verificado y contratado", "Inspección antes del envío"]
  }
];

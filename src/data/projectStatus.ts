export type ProjectStatus = "Por confirmar" | "Pendiente de muestra" | "Pendiente de aprobación" | "Declaración del proveedor";

export interface ProjectStatusRecord {
  id: string;
  subject: string;
  status: ProjectStatus;
  responsible: string;
  evidence: string;
  updated: string;
}

export const projectStatusRecords: ProjectStatusRecord[] = [
  {
    id: "academic-offer",
    subject: "Oferta académica de la Promoción 2027",
    status: "Por confirmar",
    responsible: "Instituto",
    evidence: "Documento institucional actualizado con nombres y programas vigentes para 2026/2027.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "academic-emblems",
    subject: "Nombres y artes de parches académicos",
    status: "Pendiente de aprobación",
    responsible: "Instituto y equipo de promoción",
    evidence: "Nomenclatura oficial por programa y aprobación escrita de cada arte final.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "personal-patches",
    subject: "Diez motivos personales",
    status: "Pendiente de aprobación",
    responsible: "Instituto y equipo de promoción",
    evidence: "Vector final, tamaño mínimo de bordado y aprobación institucional.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "varsity-placements",
    subject: "Ubicación de insignia y parches Varsity",
    status: "Pendiente de aprobación",
    responsible: "Instituto y equipo de promoción",
    evidence: "Aprobación escrita de lo que lleva cada manga y del lugar del parche personal.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "badge-permission",
    subject: "Permiso para usar la insignia del colegio en esta web",
    status: "Por confirmar",
    responsible: "Instituto",
    evidence: "Autorización escrita del instituto y archivo vigente de la insignia.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "textiles",
    subject: "Composición, gramaje y tono de textiles",
    status: "Pendiente de muestra",
    responsible: "Proveedor por elegir e Instituto",
    evidence: "Fichas técnicas, muestras identificadas, lab dips y pruebas físicas.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "garment-samples",
    subject: "Prototipos físicos de Polo, Varsity y Hoodie",
    status: "Pendiente de muestra",
    responsible: "Proveedor por elegir",
    evidence: "Una muestra física por prenda, ficha de construcción y controles posteriores al lavado.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "size-chart",
    subject: "Tabla graduada de tallas",
    status: "Por confirmar",
    responsible: "Proveedor por elegir",
    evidence: "Hoja oficial de medidas por talla, con unidad, tolerancias y fecha.",
    updated: "31 de diciembre de 2026 · revisión documental"
  },
  {
    id: "supplier-audit",
    subject: "Identidad legal, fábrica y certificaciones del proveedor",
    status: "Declaración del proveedor",
    responsible: "Equipo del proyecto, con documentos de Selmond (candidato)",
    evidence: "Razón social, registro, dirección de planta, certificados completos y referencias verificables.",
    updated: "31 de diciembre de 2026 · revisión documental"
  }
];

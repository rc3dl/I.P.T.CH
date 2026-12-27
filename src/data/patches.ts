import { academicPrograms, type AcademicProgramStatus } from "./academicPrograms";

/** Arte de un parche: propuesta digital con aspecto de bordado (assets/parches/). No está fabricado ni es oficial. */
export interface PatchArt { src: string; widths: number[]; motif: string }

export interface PatchOption {
  id: string;
  number: string;
  label: string;
  type: "personal" | "academic";
  status: "Diseño pendiente" | "Propuesta digital";
  art?: PatchArt;
  programId?: string;
  programStatus?: AcademicProgramStatus;
  sourceLabel?: string;
}

const personalMotifs = ["Laurel", "Estrella", "Engranaje", "Libro", "Átomo", "Llave inglesa", "Rueda alada", "Martillo", "Compás", "Antorcha"];

export const personalPatches: PatchOption[] = personalMotifs.map((label, i) => {
  const number = String(i + 1).padStart(2, "0");
  return { id: `personal-${number}`, number, label, type: "personal", status: "Diseño pendiente" };
});

/** Motivo de cada parche, por id de academicPrograms. */
const motifs: Record<string, string> = {
  electronica: "Un chip con sus pistas",
  "tecnologia-mecanica": "Un calibrador que mide un engranaje",
  refrigeracion: "Un copo de nieve",
  maritimo: "Un ancla y un timón",
  informatica: "Una portátil con código",
  electricidad: "Una bombilla con un rayo",
  construccion: "Un casco sobre ladrillos",
  autotronica: "Un carro con su circuito",
  "perito-fontaneria": "Una llave de agua",
  "perito-soldadura": "Una careta y un electrodo",
  "perito-ebanisteria": "Un cepillo con su viruta",
  "perito-chapisteria": "Un martillo de chapa y una carrocería"
};

export const academicEmblems: PatchOption[] = academicPrograms.filter((p) => p.visible).map((p, i) => ({
  id: `academic-${p.id}`,
  number: String(i + 1).padStart(2, "0"),
  label: p.shortName,
  type: "academic",
  status: "Propuesta digital",
  art: { src: `parches/${p.id.replace("perito-", "")}-640.webp`, widths: [320, 640], motif: motifs[p.id] },
  programId: p.id,
  programStatus: p.status,
  sourceLabel: p.sourceLabel
}));

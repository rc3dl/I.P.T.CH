export interface PatchOption {
  id: string;
  number: string;
  label: string;
  type: "personal" | "academic";
  status: "Diseño pendiente";
}

export const personalPatches: PatchOption[] = Array.from({ length: 10 }, (_, index) => ({
  id: "personal-" + String(index + 1).padStart(2, "0"),
  number: String(index + 1).padStart(2, "0"),
  label: "Diseño pendiente",
  type: "personal",
  status: "Diseño pendiente"
}));

export const academicEmblems: PatchOption[] = Array.from({ length: 9 }, (_, index) => ({
  id: "academic-" + String(index + 1).padStart(2, "0"),
  number: String(index + 1).padStart(2, "0"),
  label: "Emblema académico pendiente",
  type: "academic",
  status: "Diseño pendiente"
}));
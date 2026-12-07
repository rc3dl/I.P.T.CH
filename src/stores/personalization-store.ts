import { create } from "zustand";
import { persist } from "zustand/middleware";
import { academicEmblems, personalPatches } from "../data/patches";

export type ActiveView = "front" | "back" | "detail";
export type PreviewMode = "technical" | "reference";

interface PersonalizationState {
  selectedAcademicId: string | null;
  selectedPersonalPatchId: string | null;
  studentName: string;
  activeView: ActiveView;
  previewMode: PreviewMode;
  selectAcademic: (id: string | null) => void;
  selectPersonalPatch: (id: string | null) => void;
  setStudentName: (name: string) => void;
  setActiveView: (view: ActiveView) => void;
  setPreviewMode: (mode: PreviewMode) => void;
  resetConfiguration: () => void;
  getSummary: () => string;
}

const initialState = {
  selectedAcademicId: null,
  selectedPersonalPatchId: null,
  studentName: "",
  activeView: "front" as ActiveView,
  previewMode: "technical" as PreviewMode
};

export const usePersonalizationStore = create<PersonalizationState>()(
  persist(
    (set, get) => ({
      ...initialState,
      selectAcademic: (id) => set({ selectedAcademicId: id }),
      selectPersonalPatch: (id) => set({ selectedPersonalPatchId: id }),
      setStudentName: (name) => set({ studentName: name.slice(0, 24) }),
      setActiveView: (view) => set({ activeView: view }),
      setPreviewMode: (mode) => set({ previewMode: mode }),
      resetConfiguration: () => set({ ...initialState }),
      getSummary: () => {
        const state = get();
        return [
          "IPTCH · PROMOCIÓN 2027",
          "Nombre: " + (state.studentName.trim() || "Sin definir"),
          "Emblema académico: " + (academicEmblems.find(item => item.id === state.selectedAcademicId)?.label ?? "Pendiente de elegir"),
          "Parche personal: " + (personalPatches.find(item => item.id === state.selectedPersonalPatchId)?.label ?? "Pendiente de elegir"),
          "Configuración: simulación local; insignias oficiales pendientes"
        ].join("\n");
      }
    }),
    {
      name: "iptch-personalization-v1",
      version: 1,
      partialize: (state) => ({ ...state, studentName: "" })
    }
  )
);
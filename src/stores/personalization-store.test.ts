import { beforeEach, describe, expect, it } from "vitest";
import { usePersonalizationStore } from "./personalization-store";

describe("personalization store", () => {
  beforeEach(() => {
    localStorage.clear();
    usePersonalizationStore.getState().resetConfiguration();
  });

  it("stores one academic emblem, one personal patch and the student name", () => {
    const store = usePersonalizationStore.getState();
    store.selectAcademic("academic-tecnologia-mecanica");
    store.selectPersonalPatch("personal-07");
    store.setStudentName("ANA DE LEÓN");

    const state = usePersonalizationStore.getState();
    expect(state.selectedAcademicId).toBe("academic-tecnologia-mecanica");
    expect(state.selectedPersonalPatchId).toBe("personal-07");
    expect(state.studentName).toBe("ANA DE LEÓN");
  });

  it("does not persist the student name in localStorage", () => {
    usePersonalizationStore.getState().setStudentName("IPTCH 2027");
    expect(localStorage.getItem("iptch-personalization-v1")).not.toContain("IPTCH 2027");
  });

  it("resets selections and name", () => {
    usePersonalizationStore.getState().selectAcademic("academic-electronica");
    usePersonalizationStore.getState().selectPersonalPatch("personal-01");
    usePersonalizationStore.getState().setStudentName("ESTUDIANTE");
    usePersonalizationStore.getState().resetConfiguration();

    expect(usePersonalizationStore.getState().selectedAcademicId).toBeNull();
    expect(usePersonalizationStore.getState().selectedPersonalPatchId).toBeNull();
    expect(usePersonalizationStore.getState().studentName).toBe("");
  });
});
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { PatchGalleries } from "./PatchGalleries";
import { usePersonalizationStore } from "../../stores/personalization-store";

describe("patch galleries", () => {
  beforeEach(() => {
    localStorage.clear();
    usePersonalizationStore.getState().resetConfiguration();
  });

  it("renders ten personal and nine academic pending placeholders", () => {
    render(<PatchGalleries />);
    expect(screen.getAllByRole("button", { name: /Elegir parche personal/i })).toHaveLength(10);
    expect(screen.getAllByRole("button", { name: /Elegir emblema académico/i })).toHaveLength(9);
    expect(screen.getAllByText("PLACEHOLDER").length).toBe(19);
  });

  it("selects one personal patch and one academic emblem in the shared store", () => {
    render(<PatchGalleries />);
    fireEvent.click(screen.getAllByRole("button", { name: /Elegir parche personal 03/i })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: /Elegir emblema académico 02/i })[0]);
    expect(usePersonalizationStore.getState().selectedPersonalPatchId).toBe("personal-03");
    expect(usePersonalizationStore.getState().selectedAcademicId).toBe("academic-02");
  });
});
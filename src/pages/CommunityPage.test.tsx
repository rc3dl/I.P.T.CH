import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CommunityPage, COMMUNITY_GRADE } from "./CommunityPage";

describe("Comunidad", () => {
  it("fija el grado en 12° sin selector ni control editable", () => {
    const { container } = render(<CommunityPage open />);
    expect(COMMUNITY_GRADE).toBe("12°");
    expect(screen.getByTestId("community-grade")).toHaveTextContent("12°");
    expect(container.querySelector("select")).toBeNull();
    expect(screen.queryByRole("combobox")).toBeNull();
    expect(screen.queryByText(/10\.?º|11\.?º|10°|11°/)).toBeNull();
  });

  it("acepta grupo o sección como texto libre", () => {
    render(<CommunityPage open />);
    const group = screen.getByLabelText(/Grupo o sección/i) as HTMLInputElement;
    expect(group.type).toBe("text");
    fireEvent.change(group, { target: { value: "Electrónica B (tarde)" } });
    expect(group.value).toBe("Electrónica B (tarde)");
  });

  it("muestra el grupo escrito en la vista previa local, marcada como no publicada", () => {
    render(<CommunityPage open />);
    fireEvent.change(screen.getByLabelText(/Grupo o sección/i), { target: { value: "C" } });
    expect(screen.getByText("12°, grupo C")).toBeInTheDocument();
    expect(screen.getByText("No publicada")).toBeInTheDocument();
  });

  it("no guarda nada en el navegador", () => {
    localStorage.clear();
    render(<CommunityPage open />);
    fireEvent.change(screen.getByLabelText(/Grupo o sección/i), { target: { value: "A" } });
    expect(localStorage.length).toBe(0);
  });

  it("explica el error si se intenta preparar sin imagen", () => {
    render(<CommunityPage open />);
    fireEvent.click(screen.getByRole("button", { name: "Preparar vista previa" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Elige primero la imagen");
  });

  it("por defecto está cerrado: ni campos ni botones activos", () => {
    const { container } = render(<CommunityPage />);
    expect(screen.getByRole("button", { name: "Propuestas cerradas" })).toBeDisabled();
    expect(screen.getByLabelText(/Grupo o sección/i)).toBeDisabled();
    expect(container.querySelector('input[type="file"]')).toBeDisabled();
    expect(screen.queryByRole("link", { name: "Preparar mi propuesta" })).toBeNull();
  });
});

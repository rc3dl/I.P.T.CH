import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { PatchesPage } from "./PatchesPage";

describe("Parches", () => {
  it("es una galería de 10 motivos personales y 5 programas académicos", () => {
    render(<PatchesPage />);
    const grid = screen.getByRole("list", { name: "Parches propuestos" });
    expect(within(grid).getAllByRole("button")).toHaveLength(15);
  });

  it("filtra por tipo sin personalizar ninguna prenda", () => {
    const { container } = render(<PatchesPage />);
    fireEvent.click(screen.getByRole("button", { name: /Programas académicos/ }));
    const grid = screen.getByRole("list", { name: "Parches propuestos" });
    expect(within(grid).getAllByText("Programa académico").length).toBeGreaterThan(0);
    expect(container.querySelector('a[href*="configurador"]')).toBeNull();
    expect(screen.queryByRole("button", { name: /personaliza|añadir a mi|aplicar a la chaqueta/i })).toBeNull();
  });

  it("al elegir un programa muestra su estado y su fuente", () => {
    render(<PatchesPage />);
    fireEvent.click(screen.getByRole("button", { name: /Informática/ }));
    const detail = screen.getByRole("complementary", { name: "Parche seleccionado" });
    expect(within(detail).getByText("Por confirmar con el plantel")).toBeInTheDocument();
    expect(detail.querySelector('[data-artwork-id="informatica"]')).not.toBeNull();
  });
});

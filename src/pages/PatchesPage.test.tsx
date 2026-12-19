import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { PatchesPage } from "./PatchesPage";

describe("Parches", () => {
  it("es una galería de 10 motivos personales y 5 bachilleres", () => {
    render(<PatchesPage />);
    const grid = screen.getByRole("list", { name: "Parches propuestos" });
    expect(within(grid).getAllByRole("button")).toHaveLength(15);
  });

  it("filtra por tipo sin personalizar ninguna prenda", async () => {
    const { container } = render(<PatchesPage />);
    fireEvent.click(screen.getByRole("button", { name: /^Bachilleres/ }));
    const grid = screen.getByRole("list", { name: "Parches propuestos" });
    await waitFor(() => expect(within(grid).getAllByRole("button")).toHaveLength(5));
    expect(container.querySelector('a[href*="configurador"]')).toBeNull();
    expect(screen.queryByRole("button", { name: /personaliza|añadir a mi|aplicar a la chaqueta/i })).toBeNull();
  });

  it("al elegir un bachiller muestra su ubicación, sin fuentes ni dibujos inventados", () => {
    const { container } = render(<PatchesPage />);
    fireEvent.click(screen.getByRole("button", { name: /Bachiller en Informática/ }));
    const detail = screen.getByRole("complementary", { name: "Parche seleccionado" });
    expect(within(detail).getByText(/manga derecha/)).toBeInTheDocument();
    expect(detail.querySelector('[data-patch-id="academic-informatica"]')).not.toBeNull();
    expect(container.querySelector("svg[data-artwork-id]")).toBeNull();
    expect(screen.queryByText(/Fuente:/)).toBeNull();
  });
});

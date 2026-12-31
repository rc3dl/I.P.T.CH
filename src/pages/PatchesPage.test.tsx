import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { PatchesPage } from "./PatchesPage";

describe("Parches", () => {
  it("es una galería de las 12 especialidades", () => {
    render(<PatchesPage />);
    const grid = screen.getByRole("list", { name: "Parches propuestos" });
    expect(within(grid).getAllByRole("button")).toHaveLength(12);
  });

  it("no personaliza ninguna prenda ni ofrece motivos personales", () => {
    const { container } = render(<PatchesPage />);
    expect(container.querySelector('a[href*="configurador"]')).toBeNull();
    expect(screen.queryByRole("button", { name: /personaliza|añadir a mi|aplicar a la chaqueta/i })).toBeNull();
    expect(screen.queryByText(/motivo personal/i)).toBeNull();
  });

  it("al elegir una especialidad muestra su ubicación, su propuesta digital y sin fuentes", () => {
    const { container } = render(<PatchesPage />);
    fireEvent.click(screen.getByRole("button", { name: /^Informática/ }));
    const detail = screen.getByRole("complementary", { name: "Parche seleccionado" });
    expect(within(detail).getByText(/en una manga/)).toBeInTheDocument();
    expect(detail.querySelector('img[data-patch-id="academic-informatica"]')).not.toBeNull();
    expect(within(detail).getByText("Propuesta digital")).toBeInTheDocument();
    expect(container.querySelector("svg[data-artwork-id]")).toBeNull();
    expect(screen.queryByText(/Fuente:/)).toBeNull();
  });
});

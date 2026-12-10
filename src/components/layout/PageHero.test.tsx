import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import type { PageHeroConfig } from "../../data/pageHeroes";
import { PageHero } from "./PageHero";

const withImage: PageHeroConfig = {
  kicker: "Material Lab",
  title: "Materiales",
  emphasis: "Calidad en cada fibra.",
  lead: "Nueve referencias textiles.",
  cta: { label: "Explorar referencias", href: "#materiales" },
  image: { src: "/assets/hero.webp", alt: "Referencia textil", status: "provisional" }
};

const pending: PageHeroConfig = {
  kicker: "El proceso",
  title: "De la idea",
  emphasis: "a la realidad.",
  lead: "Un recorrido creativo.",
  pendingImage: "Manos dibujando el patrón de una chaqueta"
};

afterEach(() => cleanup());

describe("PageHero", () => {
  it("renders a single level-1 heading with the title and its emphasis", () => {
    render(<PageHero config={withImage} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Materiales Calidad en cada fibra.");
    expect(screen.getByRole("link", { name: "Explorar referencias" })).toHaveAttribute("href", "#materiales");
  });

  it("shows the labelled placeholder while the definitive image is pending", () => {
    const { container } = render(<PageHero config={pending} />);
    expect(screen.getByText("[IMAGEN PENDIENTE: Manos dibujando el patrón de una chaqueta]")).toBeInTheDocument();
    expect(container.querySelector("[data-pending-image]")).not.toBeNull();
    expect(container.querySelector("section")).toHaveAttribute("data-image-status", "pending");
  });
});

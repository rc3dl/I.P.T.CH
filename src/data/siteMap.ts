/** Mapa único de páginas: alimenta la cabecera, el índice y el pie. */
export interface SitePage {
  href: string;
  label: string;
  description: string;
}

export interface SiteGroup {
  title: string;
  pages: SitePage[];
}

export const siteGroups: SiteGroup[] = [
  {
    title: "La colección",
    pages: [
      { href: "index.html#coleccion", label: "Colección", description: "Las tres prendas juntas, comparadas punto por punto." },
      { href: "index.html#polo", label: "Polo IPTCH", description: "La prenda diaria, con el jaguar como protagonista." },
      { href: "index.html#varsity", label: "Varsity Jacket", description: "La pieza insignia de la promoción." },
      { href: "index.html#hoodie", label: "Hoodie IPTCH", description: "Pullover cómodo con capucha forrada en dorado." },
      { href: "index.html#participar", label: "Participar", description: "Cómo proponemos elegir el nombre de la promoción." }
    ]
  },
  {
    title: "El proyecto",
    pages: [
      { href: "materiales.html", label: "Materiales", description: "Nueve referencias textiles y lo que todavía hay que probar." },
      { href: "parches.html", label: "Parches", description: "Motivos personales y programas académicos en propuesta." },
      { href: "comunidad.html", label: "Comunidad", description: "Propuestas de compañeros de 12°." },
      { href: "identidad.html", label: "Identidad", description: "Los símbolos de la promoción y cómo se usan." }
    ]
  },
  {
    title: "Registro",
    pages: [
      { href: "transparencia.html", label: "Transparencia", description: "Qué está confirmado, qué es propuesta y qué falta." },
      { href: "fabricante.html", label: "Fabricante", description: "Selmond: candidato evaluado, no contratado." },
      { href: "herramientas.html", label: "Taller", description: "Estimador de presupuesto y lista de controles de calidad." },
      { href: "galerias.html", label: "Archivo visual", description: "Renders y exploraciones anteriores, etiquetados." }
    ]
  }
];

export const primaryNav: SitePage[] = ["polo", "varsity", "hoodie", "participar"].map((id) => ({
  ...siteGroups[0].pages.find((page) => page.href === `index.html#${id}`)!,
  label: id[0].toUpperCase() + id.slice(1)
}));

export const allPages: SitePage[] = siteGroups.flatMap((group) => group.pages);

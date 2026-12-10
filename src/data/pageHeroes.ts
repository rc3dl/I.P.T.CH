import { assetUrl } from "./products";

export interface PageHeroImage {
  src: string;
  alt: string;
  position?: string;
  status: "provisional" | "final";
}

export interface PageHeroConfig {
  kicker: string;
  title: string;
  emphasis?: string;
  lead: string;
  cta?: { label: string; href: string };
  image?: PageHeroImage;
  pendingImage?: string;
}

export const pageHeroes: Record<string, PageHeroConfig> = {
  "materiales.html": {
    kicker: "Material Lab",
    title: "Materiales",
    emphasis: "Calidad en cada fibra.",
    lead: "Nueve referencias textiles para explorar el color, la textura y la caída de cada prenda.",
    cta: { label: "Explorar referencias", href: "#materiales" },
    // Imagen provisional registrada como HERO-MAT-01 en docs/gestion/IMAGENES-PENDIENTES.md.
    image: {
      src: assetUrl("material-lab/03-melton-forest-green.webp"),
      alt: "Referencia textil: melton verde bosque",
      position: "50% 50%",
      status: "provisional"
    }
  },
  "parches.html": {
    kicker: "Parches",
    title: "Personaliza",
    emphasis: "tu estilo.",
    lead: "Diseños conceptuales para que hagas tuya la colección.",
    cta: { label: "Ver parches", href: "#parches" },
    // Imagen provisional registrada como HERO-PAR-01 en docs/gestion/IMAGENES-PENDIENTES.md.
    image: {
      src: assetUrl("galeria/g082-sudadera-universitaria-verde-con-bordados-y-parches.webp"),
      alt: "Sudadera universitaria verde con bordados y parches dorados, referencia conceptual",
      position: "60% 40%",
      status: "provisional"
    }
  },
  "proceso.html": {
    kicker: "El proceso",
    title: "De la idea",
    emphasis: "a la realidad.",
    lead: "Un recorrido creativo que da vida a nuestra colección.",
    cta: { label: "Conocer el proceso", href: "#proceso" },
    // Fotografía pendiente registrada como HERO-PRO-01 en docs/gestion/IMAGENES-PENDIENTES.md.
    pendingImage:
      "Manos dibujando a lápiz el patrón de una chaqueta varsity sobre papel; luz cálida, verde bosque y dorado"
  },
  "identidad.html": {
    kicker: "Identidad",
    title: "Identidad",
    emphasis: "Lo que nos define.",
    lead: "Insignia institucional, parche académico y parche personal: las capas que cuentan la historia de la promoción.",
    cta: { label: "Explorar parches", href: "parches.html" },
    // Imagen provisional registrada como HERO-ID-01 en docs/gestion/IMAGENES-PENDIENTES.md.
    image: {
      src: assetUrl("galeria/g031-identidad-colegial-iptch-2027.webp"),
      alt: "Referencia conceptual de la identidad colegial IPTCH 2027",
      position: "50% 35%",
      status: "provisional"
    }
  }
};

export function getPageHero(fileName: string): PageHeroConfig | undefined {
  const key = fileName.toLowerCase();
  return Object.hasOwn(pageHeroes, key) ? pageHeroes[key] : undefined;
}

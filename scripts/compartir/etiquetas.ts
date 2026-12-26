import type { HtmlTagDescriptor, Plugin } from "vite";

/** WhatsApp y las redes exigen direcciones absolutas. */
const SITE = "https://rc3dl.github.io/I.P.T.CH/";

const cards: Record<string, { image: string; alt: string }> = {
  "polo.html": { image: "polo", alt: "Polo IPTCH, propuesta de la Promoción 2027, con dos modelos digitales." },
  "varsity.html": { image: "varsity", alt: "Varsity Jacket, propuesta de la Promoción 2027, con dos modelos digitales." },
  "hoodie.html": { image: "hoodie", alt: "Hoodie IPTCH, propuesta de la Promoción 2027, con dos modelos digitales." }
};
const defaultCard = { image: "inicio", alt: "IPTCH, Promoción 2027: Polo, Varsity y Hoodie, con dos modelos digitales." };

/** Etiquetas de vista previa a partir del título y la descripción que ya tiene la página. */
export function shareTags(file: string, html: string): HtmlTagDescriptor[] {
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  // Sin descripción no hay nada que compartir (configurador.html solo redirige).
  if (!title || !description) return [];
  const card = cards[file] ?? defaultCard;
  const og: Record<string, string> = {
    "og:type": "website",
    "og:site_name": "IPTCH · Promoción 2027",
    "og:locale": "es_PA",
    "og:title": title,
    "og:description": description,
    "og:url": SITE + (file === "index.html" ? "" : file),
    "og:image": `${SITE}assets/compartir/${card.image}.jpg`,
    "og:image:type": "image/jpeg",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": card.alt
  };
  return [
    ...Object.entries(og).map(([property, content]) => ({ tag: "meta", attrs: { property, content }, injectTo: "head" as const })),
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" }, injectTo: "head" }
  ];
}

export function etiquetasCompartir(): Plugin {
  return {
    name: "iptch-etiquetas-compartir",
    transformIndexHtml: (html, ctx) => shareTags(ctx.path.split("/").pop() || "index.html", html)
  };
}

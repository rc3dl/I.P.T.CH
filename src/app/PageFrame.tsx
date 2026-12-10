import type { ReactNode } from "react";
import { SiteHeader } from "../components/layout/SiteHeader";
import { PageHero } from "../components/layout/PageHero";
import { getPageHero } from "../data/pageHeroes";

interface FooterGroup {
  title: string;
  links: readonly (readonly [label: string, href: string])[];
}

const footerGroups: readonly FooterGroup[] = [
  {
    title: "Colección",
    links: [
      ["Colección", "coleccion.html"],
      ["Polo", "polo.html"],
      ["Varsity", "varsity.html"],
      ["Hoodie", "hoodie.html"],
      ["Configurador", "configurador.html"]
    ]
  },
  {
    title: "Explorar",
    links: [
      ["Inicio", "index.html"],
      ["Materiales", "materiales.html"],
      ["Galería", "galerias.html"],
      ["Parches", "parches.html"],
      ["Proceso", "proceso.html"],
      ["Identidad", "identidad.html"]
    ]
  },
  {
    title: "Proyecto",
    links: [
      ["Mi Kit", "herramientas.html"],
      ["Fabricante", "fabricante.html"],
      ["Transparencia", "transparencia.html"],
      ["Comunidad", "comunidad.html"]
    ]
  }
];

export function PageFrame({ children, title }: { children: ReactNode; title: string }) {
  const current = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const isHome = title === "Inicio";
  const hero = isHome ? undefined : getPageHero(current);
  const mainClass = "route-page" + (isHome ? " route-home" : "") + (hero ? " route-page--hero" : "");

  return (
    <>
      <SiteHeader />
      <main id="main-content" className={mainClass}>
        {hero ? <PageHero config={hero} /> : null}
        <div className="route-breadcrumb">
          <a href="index.html">IPTCH</a>
          <span>/</span>
          <span>{title}</span>
        </div>
        {children}
      </main>
      <footer className="ip-footer">
        <div className="ip-footer__inner">
          <div className="ip-footer__brand">
            <p className="ip-footer__name">IPTCH · Promoción 2027</p>
            <p className="ip-footer__school">Instituto Profesional y Técnico de La Chorrera</p>
            <p className="ip-footer__motto">IPTCH... soy yo.</p>
            <p className="ip-footer__values">Cultura · Trabajo · Progreso</p>
          </div>
          <nav className="ip-footer__nav" aria-label="Navegación secundaria">
            {footerGroups.map((group) => (
              <div className="ip-footer__group" key={group.title}>
                <h2 className="ip-footer__group-title">{group.title}</h2>
                <ul>
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <a href={href} aria-current={current === href ? "page" : undefined}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="ip-footer__legal">
          Catálogo conceptual · Prendas aún no fabricadas · Materiales y acabados por validar.
        </p>
      </footer>
    </>
  );
}

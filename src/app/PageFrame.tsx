import { useEffect, type ReactNode } from "react";
import { SiteHeader } from "../components/layout/SiteHeader";
import { siteGroups } from "../data/siteMap";

export function SiteFooter() {
  return (
    <footer className="site-footer theme-melton-deep">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <p className="site-footer__mark" aria-label="IPTCH, Promoción 2027">IPTCH<span>Clase 27</span></p>
          </div>
          {siteGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.pages.map((page) => <li key={page.href}><a href={page.href}>{page.label}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="site-footer__note">
          <p>Proyecto creativo de estudiantes de la Promoción 2027 del Instituto Profesional y Técnico de La Chorrera, Panamá. No es la web oficial del instituto ni una tienda: aquí no se vende ni se reserva nada.</p>
          <p>Ninguna prenda está fabricada ni aprobada todavía.</p>
        </div>
      </div>
    </footer>
  );
}

interface PageFrameProps {
  title: string;
  children: ReactNode;
}

export function PageFrame({ title, children }: PageFrameProps) {
  useEffect(() => {
    document.title = title === "Inicio" ? "IPTCH · Promoción 2027" : `${title} · IPTCH Promoción 2027`;
  }, [title]);
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>{children}</main>
      <div className="rib" aria-hidden="true" />
      <SiteFooter />
    </>
  );
}

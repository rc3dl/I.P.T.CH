import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { assetUrl } from "../../data/products";
import "../../styles/home-page.css";

const homeLinks = [
  ["Inicio", "index.html"],
  ["Materiales", "materiales.html"],
  ["Parches", "parches.html"],
  ["Galería", "galerias.html"],
  ["Proceso", "proceso.html"],
  ["Identidad", "identidad.html"],
] as const;

const allMobileLinks = [
  ["Inicio", "index.html"],
  ["Colección", "coleccion.html"],
  ["Polo", "polo.html"],
  ["Varsity", "varsity.html"],
  ["Hoodie", "hoodie.html"],
  ["Materiales", "materiales.html"],
  ["Parches", "parches.html"],
  ["Galería", "galerias.html"],
  ["Proceso", "proceso.html"],
  ["Identidad", "identidad.html"],
  ["Mi Kit", "herramientas.html"],
  ["Fabricante", "fabricante.html"],
  ["Transparencia", "transparencia.html"],
  ["Comunidad", "comunidad.html"]
] as const;

const legacyLinks = [
  ["Colección", "coleccion.html"],
  ["Materiales", "materiales.html"],
  ["Galería", "galerias.html"],
  ["Parches", "parches.html"],
  ["Proceso", "proceso.html"],
  ["Identidad", "identidad.html"],
  ["Comunidad", "comunidad.html"]
] as const;

function LaurelMark() {
  return (
    <svg className="home-brand-emblem" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 61 C22 54 14 40 14 23" />
        <path d="M37 61 C50 54 58 40 58 23" />
        <path d="M17 29 C10 27 8 22 9 17 C15 18 19 21 20 27" />
        <path d="M20 39 C12 39 8 35 7 30 C14 29 19 32 22 37" />
        <path d="M26 49 C18 51 13 48 11 43 C18 40 24 43 28 47" />
        <path d="M31 57 C24 61 19 60 15 56 C21 51 27 52 33 55" />
        <path d="M55 29 C62 27 64 22 63 17 C57 18 53 21 52 27" />
        <path d="M52 39 C60 39 64 35 65 30 C58 29 53 32 50 37" />
        <path d="M46 49 C54 51 59 48 61 43 C54 40 48 43 44 47" />
        <path d="M41 57 C48 61 53 60 57 56 C51 51 45 52 39 55" />
        <path d="M36 59 L36 14" />
        <path d="M30 17 L36 10 L42 17" />
      </g>
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const current = window.location.pathname.split("/").pop() || "index.html";
  const isHome = current === "index.html" || current === "";
  const headerClass = "site-header" + (isHome ? " site-header--home" : "");

  return (
    <>
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      <header className={headerClass}>
        <div className="nav-shell">
          <a className="brand-lockup" href="index.html" aria-label="IPTCH Promoción 2027, inicio">
            {isHome ? (
              <>
                <LaurelMark />
                <span className="home-brand-type">
                  <strong>IPTCH</strong>
                  <small>PROMOCIÓN 2027</small>
                </span>
              </>
            ) : (
              <>
                <img src={assetUrl("site_image_001.webp")} alt="" />
                <span>
                  <strong>IPTCH</strong>
                  <small>PROMOCIÓN 2027</small>
                </span>
              </>
            )}
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {isHome ? (
              <>
                <a href="index.html" aria-current={current === "index.html" ? "page" : undefined}>Inicio</a>
                <div className="home-collection-dropdown">
                  <a href="coleccion.html">
                    Colección <ChevronDown size={15} aria-hidden="true" />
                  </a>
                  <div className="home-collection-menu">
                    <a href="coleccion.html">Ver colección</a>
                    <a href="polo.html">Polo</a>
                    <a href="varsity.html">Varsity</a>
                    <a href="hoodie.html">Hoodie</a>
                  </div>
                </div>
                {homeLinks.slice(1).map(([label, href]) => (
                  <a href={href} key={href}>{label}</a>
                ))}
              </>
            ) : (
              <>
                {legacyLinks.map(([label, href]) => (
                  <a href={href} key={href} aria-current={current === href ? "page" : undefined}>
                    {label}
                  </a>
                ))}
              </>
            )}
          </nav>

          <a className="header-cta" href={isHome ? "herramientas.html" : "configurador.html"}>
            {isHome ? "Mi Kit" : "Personaliza Varsity"}
            {isHome ? <ShoppingBag size={17} strokeWidth={1.6} /> : <ArrowUpRight size={14} />}
          </a>

          <Dialog.Root modal={false} open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button className="mobile-menu-button" aria-label="Abrir menú">
                <Menu size={21} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="radix-overlay" />
              <Dialog.Content className="mobile-menu-sheet">
                <div className="sheet-head">
                  <span className="eyebrow">IPTCH · MENÚ</span>
                  <Dialog.Close asChild>
                    <button className="icon-button" aria-label="Cerrar menú"><X /></button>
                  </Dialog.Close>
                </div>
                <Dialog.Title className="sr-only">Navegación principal</Dialog.Title>
                <nav className="mobile-nav" aria-label="Navegación móvil">
                  {allMobileLinks.map(([label, href]) => (
                    <a
                      href={href}
                      key={href}
                      aria-current={current === href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {label}<ArrowUpRight size={15} />
                    </a>
                  ))}
                </nav>
                <p className="mono muted tiny">IPTCH... SOY YO.</p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  );
}

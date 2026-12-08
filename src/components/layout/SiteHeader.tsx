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
  ["Comunidad", "comunidad.html"]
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
                <svg className="home-brand-laurel" viewBox="0 0 64 72" aria-hidden="true">
                  <path d="M29 64C17 54 11 39 12 17M35 64C47 54 53 39 52 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <g fill="currentColor">
                    <path d="M13 22C5 20 4 12 6 7C13 9 17 15 13 22Z" />
                    <path d="M16 33C8 33 4 27 5 21C13 21 18 26 16 33Z" />
                    <path d="M20 44C12 46 7 41 6 35C14 33 20 37 20 44Z" />
                    <path d="M25 54C18 58 12 54 10 49C17 45 23 48 25 54Z" />
                    <path d="M51 22C59 20 60 12 58 7C51 9 47 15 51 22Z" />
                    <path d="M48 33C56 33 60 27 59 21C51 21 46 26 48 33Z" />
                    <path d="M44 44C52 46 57 41 58 35C50 33 44 37 44 44Z" />
                    <path d="M39 54C46 58 52 54 54 49C47 45 41 48 39 54Z" />
                  </g>
                </svg>
                <span>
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

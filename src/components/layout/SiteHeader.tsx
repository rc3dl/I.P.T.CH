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
                <span
                  className="home-brand-wordmark"
                  role="img"
                  aria-label="IPTCH · Promoción 2027"
                  style={{ backgroundImage: `url(${assetUrl("homepage-reference.webp")})` }}
                />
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

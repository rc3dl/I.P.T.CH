import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ChevronDown, Menu, ShoppingBag, X } from "lucide-react";

type NavLink = readonly [label: string, href: string];

const primaryLinks: readonly NavLink[] = [
  ["Materiales", "materiales.html"],
  ["Parches", "parches.html"],
  ["Galería", "galerias.html"],
  ["Proceso", "proceso.html"],
  ["Identidad", "identidad.html"]
];

const collectionLinks: readonly NavLink[] = [
  ["Ver colección", "coleccion.html"],
  ["Polo", "polo.html"],
  ["Varsity", "varsity.html"],
  ["Hoodie", "hoodie.html"],
  ["Configurador", "configurador.html"]
];

const collectionPages = collectionLinks.map(([, href]) => href);

interface MobileGroup {
  title?: string;
  links: readonly NavLink[];
}

const mobileGroups: readonly MobileGroup[] = [
  { links: [["Inicio", "index.html"]] },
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
  { title: "Explorar", links: primaryLinks },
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

let linkOrder = 0;
const mobileItems = mobileGroups.map((group) => ({
  title: group.title,
  links: group.links.map(([label, href]) => ({ label, href, order: linkOrder++ }))
}));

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
  const [scrolled, setScrolled] = useState(false);
  const current = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const inCollection = collectionPages.includes(current);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      <header className={"site-header site-header--home" + (scrolled ? " is-scrolled" : "")}>
        <div className="nav-shell">
          <a className="brand-lockup" href="index.html" aria-label="IPTCH Promoción 2027, inicio">
            <LaurelMark />
            <span className="home-brand-type">
              <strong>IPTCH</strong>
              <small>PROMOCIÓN 2027</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Navegación principal">
            <a href="index.html" aria-current={current === "index.html" ? "page" : undefined}>Inicio</a>
            <div className="home-collection-dropdown">
              <a
                href="coleccion.html"
                aria-current={current === "coleccion.html" ? "page" : inCollection ? "true" : undefined}
              >
                Colección <ChevronDown size={15} aria-hidden="true" />
              </a>
              <div className="home-collection-menu">
                {collectionLinks.map(([label, href]) => (
                  <a href={href} key={href} aria-current={current === href ? "page" : undefined}>{label}</a>
                ))}
              </div>
            </div>
            {primaryLinks.map(([label, href]) => (
              <a href={href} key={href} aria-current={current === href ? "page" : undefined}>{label}</a>
            ))}
          </nav>
          <a
            className="header-cta"
            href="herramientas.html"
            aria-current={current === "herramientas.html" ? "page" : undefined}
          >
            Mi Kit <ShoppingBag size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <Dialog.Root modal={false} open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button className="mobile-menu-button" aria-label="Abrir menú">
                <Menu size={21} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="radix-overlay" />
              <Dialog.Content className="mobile-menu-sheet" aria-describedby={undefined}>
                <div className="sheet-head">
                  <span className="eyebrow">IPTCH · MENÚ</span>
                  <Dialog.Close asChild>
                    <button className="icon-button" aria-label="Cerrar menú"><X /></button>
                  </Dialog.Close>
                </div>
                <Dialog.Title className="sr-only">Navegación principal</Dialog.Title>
                <nav className="mobile-nav" aria-label="Navegación móvil">
                  {mobileItems.map((group) => (
                    <div className="mobile-nav-group" key={group.title ?? "inicio"}>
                      {group.title ? <p className="mobile-nav-group__title">{group.title}</p> : null}
                      {group.links.map(({ label, href, order }) => (
                        <a
                          href={href}
                          key={href}
                          aria-current={current === href ? "page" : undefined}
                          style={{ "--i": order } as CSSProperties}
                          onClick={() => setOpen(false)}
                        >
                          {label}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ))}
                </nav>
                <p className="mobile-menu-sheet__motto">IPTCH... soy yo.</p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  );
}

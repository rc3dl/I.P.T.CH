import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { primaryNav, siteGroups } from "../../data/siteMap";

export function currentPage(): string {
  if (typeof location === "undefined") return "index.html";
  const name = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  return name || "index.html";
}

/** Los mismos trazos que la barra de la portada (index.html). */
const icons = {
  inicio: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  coleccion: "M4 4h7v16H4zM15 4h5v7h-5zM15 15h5v5h-5z",
  participar: "M4 12h16v8H4zM8 12V4h8v8M10 8l1.5 1.5L14 7",
  indice: "M4 7h16M4 12h16M4 17h10"
};

function TabIcon({ path }: { path: string }) {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const tabs = [
  { href: "index.html", label: "Inicio", icon: icons.inicio },
  { href: "index.html#coleccion", label: "Colección", icon: icons.coleccion },
  { href: "index.html#participar", label: "Participar", icon: icons.participar }
];

export function SiteHeader() {
  const here = currentPage();
  const isHere = (href: string) => (href === here ? "page" : undefined);
  return (
    <Dialog.Root>
    <header className="site-header">
      <div className="wrap site-header__bar">
        <a className="wordmark" href="index.html" aria-label="IPTCH 2027, inicio">IPTCH 2027</a>
        <nav className="site-nav" aria-label="Principal">
          {primaryNav.map((page) => (
            <a key={page.href} href={page.href} aria-current={isHere(page.href)}>{page.label}</a>
          ))}
        </nav>
          <Dialog.Trigger className="index-toggle">
            Índice
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="index-overlay" />
            <Dialog.Content className="index-sheet" aria-describedby={undefined}>
              <div className="index-sheet__head">
                <Dialog.Title className="index-sheet__title">Índice del proyecto</Dialog.Title>
                <Dialog.Close className="index-close" aria-label="Cerrar índice"><X size={20} /></Dialog.Close>
              </div>
              <a className="index-home" href="index.html" aria-current={isHere("index.html")}>Inicio</a>
              {siteGroups.map((group) => (
                <section className="index-group" key={group.title}>
                  <h2>{group.title}</h2>
                  <ul>
                    {group.pages.map((page) => (
                      <li key={page.href}>
                        <a href={page.href} aria-current={isHere(page.href)}>
                          <strong>{page.label}</strong>
                          <span>{page.description}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </Dialog.Content>
          </Dialog.Portal>
      </div>
    </header>
    {/* Navegación con el pulgar en móvil: las secciones principales y el índice completo. */}
    <nav className="tabbar" aria-label="Accesos rápidos">
      {tabs.map(({ href, label, icon }) => (
        <a key={href} href={href} aria-current={isHere(href)}>
          <TabIcon path={icon} />
          {label}
        </a>
      ))}
      <Dialog.Trigger>
        <TabIcon path={icons.indice} />
        Índice
      </Dialog.Trigger>
    </nav>
    </Dialog.Root>
  );
}

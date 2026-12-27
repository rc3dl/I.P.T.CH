import * as Dialog from "@radix-ui/react-dialog";
import { Home, Menu, Shirt, Vote, X } from "lucide-react";
import { primaryNav, siteGroups } from "../../data/siteMap";

export function currentPage(): string {
  if (typeof location === "undefined") return "index.html";
  const name = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  return name || "index.html";
}

const tabs = [
  { href: "index.html", label: "Inicio", Icon: Home },
  { href: "index.html#coleccion", label: "Colección", Icon: Shirt },
  { href: "index.html#participar", label: "Participar", Icon: Vote }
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
      {tabs.map(({ href, label, Icon }) => (
        <a key={href} href={href} aria-current={isHere(href)}>
          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
          {label}
        </a>
      ))}
      <Dialog.Trigger>
        <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
        Índice
      </Dialog.Trigger>
    </nav>
    </Dialog.Root>
  );
}

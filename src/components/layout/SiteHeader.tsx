import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { primaryNav, siteGroups } from "../../data/siteMap";

export function currentPage(): string {
  if (typeof location === "undefined") return "index.html";
  const name = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  return name || "index.html";
}

export function SiteHeader() {
  const here = currentPage();
  const isHere = (href: string) => (href === here ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="rib rib--thin" aria-hidden="true" />
      <div className="wrap site-header__bar">
        <a className="wordmark" href="index.html" aria-label="IPTCH Promoción 2027, inicio">
          <span className="wordmark__name">IPTCH</span>
          <span className="wordmark__year">Promoción 2027</span>
        </a>
        <nav className="site-nav" aria-label="Principal">
          {primaryNav.map((page) => (
            <a key={page.href} href={page.href} aria-current={isHere(page.href)}>{page.label}</a>
          ))}
        </nav>
        <Dialog.Root>
          <Dialog.Trigger className="index-toggle">
            <span className="index-toggle__lines" aria-hidden="true"><i /><i /><i /></span>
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
        </Dialog.Root>
      </div>
    </header>
  );
}

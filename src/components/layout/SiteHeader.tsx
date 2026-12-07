import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["Colección", "#coleccion"],
  ["Material Lab", "#materiales"],
  ["Identidad", "#identidad"],
  ["Parches", "#parches"],
  ["Personaliza", "#personaliza"],
  ["Mi Kit", "#mi-kit"],
  ["Galerías ↗", "galerias.html"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand-lockup" href="#inicio" aria-label="IPTCH Promoción 2027, inicio">
          <img src="/I.P.T.CH/assets/site_image_001.webp" alt="Insignia de referencia IPTCH" />
          <span><strong>IPTCH</strong><small>PROMOCIÓN 2027 · LA CHORRERA</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(([label, href]) => <a key={label} href={href}>{label}{label === "Galerías ↗" && <ArrowUpRight size={12}/>}</a>)}
        </nav>
        <a className="header-cta" href="#personaliza">DISEÑA TU VARSITY <ArrowUpRight size={14}/></a>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button className="mobile-menu-button" aria-label="Abrir menú"><Menu size={21}/></button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="radix-overlay"/>
            <Dialog.Content className="mobile-menu-sheet">
              <div className="sheet-head"><span className="eyebrow">IPTCH · MENÚ</span><Dialog.Close asChild><button className="icon-button" aria-label="Cerrar menú"><X/></button></Dialog.Close></div>
              <Dialog.Title className="sr-only">Navegación principal</Dialog.Title>
              <nav className="mobile-nav" aria-label="Navegación móvil">
                {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={15}/></a>)}
              </nav>
              <p className="mono muted tiny">IPTCH... SOY YO.</p>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
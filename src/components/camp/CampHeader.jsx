// ============================================================================
// CAMP HEADER — barra superior del campamento (marca, navegación, monedas).
// ----------------------------------------------------------------------------
// Componente de presentación puro: no guarda estado, solo pinta y navega.
// ============================================================================

import { Link, useRouterState } from "@tanstack/react-router";
import { useGame } from "@/lib/game-store";
import { Chip, Emblem } from "@/components/game/PixelUI";
import { fmt } from "@/game/format";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Campamento" },
  { to: "/arbol", label: "Árbol" },
  { to: "/reliquias", label: "Reliquias" },
  { to: "/tienda", label: "Tienda" },
];

const EXTRAS = [
  { to: "/bitacora", label: "Bitácora" },
  { to: "/codice", label: "Códice" },
  { to: "/ayuda", label: "Ayuda" },
  { to: "/ajustes", label: "Ajustes" },
  { to: "/cerebro", label: "Cerebro" },
];

export default function CampHeader() {
  const { profile, setMuted } = useGame();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-30 border-b-[3px] border-[#2b2350] bg-[#0b0819]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link to="/" className="group flex items-center gap-3">
          <Emblem px={2} className="transition-transform duration-200 group-hover:-rotate-6" />
          <div className="leading-none">
            <div className="title-pixel text-[0.62rem] text-gold">Serpiente</div>
            <div className="label-pixel mt-1 text-[0.4rem] tracking-[0.3em]">Evolución</div>
          </div>
        </Link>

        <nav className="order-3 flex w-full gap-1 overflow-x-auto md:order-2 md:w-auto md:flex-1 md:justify-center">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "whitespace-nowrap border-2 px-3 py-2 font-heading text-[0.48rem] uppercase tracking-wider transition-colors",
                  active
                    ? "border-gold/70 bg-gold/15 text-gold"
                    : "border-transparent text-dim hover:border-[#4a3f7d] hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="order-2 ml-auto flex items-center gap-2 md:order-3">
          <Chip gold>
            <span className="text-[0.65rem] leading-none">◈</span>
            {fmt(profile.coins)}
          </Chip>
          <button
            onClick={() => setMuted(!profile.muted)}
            title={profile.muted ? "Activar sonido" : "Silenciar"}
            className="chip h-[30px] w-[30px] justify-center hover:border-gold hover:text-gold"
          >
            {profile.muted ? "✕" : "♪"}
          </button>
          <Link
            to="/ajustes"
            title="Ajustes"
            aria-label="Ajustes"
            className={cn(
              "chip h-[30px] w-[30px] justify-center hover:border-gold hover:text-gold",
              pathname === "/ajustes" ? "chip-gold" : ""
            )}
          >
            ⚙
          </Link>
        </div>
      </div>

      <div className="border-t-2 border-[#191433] bg-[#080614]">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-1.5">
          {EXTRAS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "whitespace-nowrap px-2 py-1 font-body text-[0.72rem] tracking-wide transition-colors",
                pathname === item.to ? "text-gold" : "text-dim hover:text-ink"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
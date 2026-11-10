// ============================================================================
// MENU GRID — accesos a las secciones del campamento.
// ----------------------------------------------------------------------------
// Cada tarjeta es una ruta real (no una pestaña con estado), así el jugador
// puede volver atrás con el navegador y compartir enlaces.
// ============================================================================

import { Link } from "@tanstack/react-router";
import { CARDS, RELICS, AMULETS } from "@/game/content";
import { TREE } from "@/game/tree";
import { fmt } from "@/game/format";

export default function MenuGrid({ profile }) {
  const items = [
    {
      to: "/arbol",
      icon: "◆",
      title: "Árbol de mejoras",
      desc: "Doce nodos permanentes que no se pierden al morir.",
      meta: `${Object.values(profile.tree || {}).reduce((a, b) => a + b, 0)}/${TREE.reduce((a, n) => a + n.max, 0)} niveles`,
      tone: "text-gold",
    },
    {
      to: "/reliquias",
      icon: "⛨",
      title: "Reliquias y amuletos",
      desc: "Pasivas de cofres y amuletos que cambian la partida.",
      meta: `${(profile.relics || []).length}/${Object.keys(RELICS).length} reliquias · ${profile.amulets.length}/${Object.keys(AMULETS).length} amuletos`,
      tone: "text-emerald-300",
    },
    {
      to: "/tienda",
      icon: "◈",
      title: "Tienda del campamento",
      desc: "Amuletos, consumibles y cofres por nivel alcanzado.",
      meta: `${fmt(profile.coins)} monedas`,
      tone: "text-amber-300",
    },
    {
      to: "/bitacora",
      icon: "▤",
      title: "Bitácora",
      desc: "Tus últimas expediciones, nivel a nivel.",
      meta: `${profile.runs || 0} partidas`,
      tone: "text-cyan-300",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="group panel-flat flex items-start gap-3 p-4 transition-transform duration-150 hover:-translate-y-1 hover:border-gold/60"
        >
          <div className="icon-frame shrink-0 text-lg">
            <span className={item.tone}>{item.icon}</span>
          </div>
          <div className="min-w-0">
            <div className="font-heading text-[0.55rem] uppercase leading-relaxed text-ink group-hover:text-gold">
              {item.title}
            </div>
            <p className="mt-1.5 font-body text-[0.82rem] leading-snug text-dim">{item.desc}</p>
            <div className="mt-2">
              <span className="chip">{item.meta}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Cuenta rápidamente cuántas cartas existen (para el Códice). */
export const TOTAL_CARDS = Object.keys(CARDS).length;
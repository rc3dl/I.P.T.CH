// ============================================================================
// HELP SCREEN — cómo se juega, en cuatro pasos y una tabla de controles.
// ============================================================================

import PageShell from "@/components/game/PageShell";
import { Panel, Chip, PixelButton } from "@/components/game/PixelUI";
import { Link } from "@tanstack/react-router";
import { CONFIG } from "@/game/config";

const STEPS = [
  {
    icon: "◆",
    title: "1 · Come y crece",
    text: "Cada manzana te alarga un segmento. Las doradas valen más monedas; las cristalinas son raras y dan un extra.",
  },
  {
    icon: "⌛",
    title: "2 · Vigila el peligro",
    text: `Una fila entera se derrumba cada cierto tiempo y el borde cambia en cada nivel. La barra roja del HUD es tu reloj: cuando se llena, cae.`,
  },
  {
    icon: "▮",
    title: "3 · Alcanza la longitud",
    text: `La barra dorada marca cuántos segmentos necesitas (${CONFIG.value.baseTarget} en el nivel 1). Al llegar, el portal se abre: písalo para bajar.`,
  },
  {
    icon: "✧",
    title: "4 · Elige carta",
    text: `Cada ${CONFIG.cards.every} manzanas el juego se detiene y te ofrece cartas. Tres distintas como máximo, mejorables hasta nivel III.`,
  },
];

const CONTROLS = [
  ["Flechas / WASD / asignadas", "Girar la serpiente"],
  ["1 · 2 · 3 · 4", "Elegir carta durante una oferta"],
  ["1 · 2", "Activar una de las dos habilidades durante la partida"],
  ["Espacio / E", "Activar habilidades"],
  ["Esc / P", "Pausar la partida"],
  ["Deslizar / cruceta", "Girar en móvil"],
];

const TIPS = [
  "Comer pegado al peligro da más monedas: es la decisión central del juego.",
  "Las malditas dan mucho a cambio de algo. A veces compensa.",
  "El escudo salva de un golpe y empuja el derrumbe dos filas atrás.",
  "Las monedas se guardan aunque pierdas: el campamento siempre crece.",
  "El árbol de mejoras es permanente; las cartas duran una partida.",
];

export default function HelpScreen() {
  return (
    <PageShell
      title="Cómo se juega"
      subtitle="Cuatro reglas explican todo el juego. El resto es práctica."
      actions={<Chip>5 minutos</Chip>}
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {STEPS.map((s) => (
            <Panel key={s.title} className="p-4">
              <div className="flex items-start gap-3">
                <div className="icon-frame shrink-0 text-lg text-gold">{s.icon}</div>
                <div>
                  <div className="font-heading text-[0.52rem] uppercase leading-relaxed text-ink">{s.title}</div>
                  <p className="mt-2 font-body text-[0.86rem] leading-relaxed text-dim">{s.text}</p>
                </div>
              </div>
            </Panel>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel className="p-4">
            <h2 className="title-pixel text-[0.58rem] text-ink">Controles</h2>
            <div className="mt-3 space-y-1.5">
              {CONTROLS.map(([k, v]) => (
                <div key={k} className="flex flex-wrap items-center justify-between gap-2 border-b border-[#241d44] pb-1.5">
                  <span className="chip">{k}</span>
                  <span className="font-body text-[0.82rem] text-dim">{v}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-4">
            <h2 className="title-pixel text-[0.58rem] text-ink">Consejos del campamento</h2>
            <ul className="mt-3 space-y-2">
              {TIPS.map((t) => (
                <li key={t} className="flex gap-2 font-body text-[0.84rem] leading-snug text-dim">
                  <span className="text-gold">▪</span>
                  {t}
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <Panel gold className="flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="font-body text-[0.9rem] text-ink/85">
            Ya sabes lo suficiente. La serpiente no se evoluciona sola.
          </p>
          <Link to="/">
            <PixelButton>▶ Preparar la bajada</PixelButton>
          </Link>
        </Panel>
      </div>
    </PageShell>
  );
}
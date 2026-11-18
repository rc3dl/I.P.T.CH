// ============================================================================
// PAUSA — se abre con Escape/P. Espacio y E quedan reservadas para habilidades.
// ----------------------------------------------------------------------------
// Aquí no se decide nada del juego: solo se pausa, se ofrecen ajustes rápidos
// (sin salir de la partida) y se confirman las acciones destructivas según lo
// que el jugador haya elegido en Ajustes.
// ============================================================================

import { useState } from "react";
import Overlay from "@/components/game/Overlay";
import { PixelButton } from "@/components/game/PixelUI";
import SettingsScreen from "@/components/settings/SettingsScreen";
import { useGame } from "@/lib/game-store";
import { useSettings } from "@/lib/settings-store";
import { keyLabel } from "@/game/settings";
import { fmt } from "@/game/format";

const PARTICLES_LABEL = { full: "Altas", low: "Bajas", off: "Off" };
const PARTICLES_NEXT = { full: "low", low: "off", off: "full" };

function ConfirmBlock({ text, onConfirm, onCancel }) {
  return (
    <div className="panel panel-gold p-3">
      <p className="font-body text-[0.84rem] leading-snug text-ink">{text}</p>
      <div className="mt-3 flex gap-2">
        <PixelButton variant="danger" size="sm" onClick={onConfirm}>
          Confirmar
        </PixelButton>
        <PixelButton variant="ghost" size="sm" onClick={onCancel}>
          Cancelar
        </PixelButton>
      </div>
    </div>
  );
}

export default function PauseOverlay({ run, onResume, onRetry, onMenu }) {
  const { profile, setMuted } = useGame();
  const { settings, update } = useSettings();
  const [view, setView] = useState("menu");
  const [confirm, setConfirm] = useState(null);

  const askRetry = () => (settings.confirmRestart ? setConfirm("retry") : onRetry());
  const askMenu = () => (settings.confirmAbandon ? setConfirm("menu") : onMenu());

  if (view === "settings") {
    return (
      <Overlay>
        <div className="panel panel-gold p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="chip chip-gold">◆ Partida en pausa</span>
              <h2 className="title-pixel mt-2 text-[0.9rem] text-gold">Ajustes</h2>
            </div>
            <PixelButton variant="ghost" size="sm" onClick={() => setView("menu")}>
              ← Volver a la pausa
            </PixelButton>
          </div>
          <div className="max-h-[70vh] overflow-y-auto pr-1">
            <SettingsScreen embedded />
          </div>
        </div>
      </Overlay>
    );
  }

  return (
    <Overlay>
      <div className="panel panel-gold p-5 sm:p-6">
        <div className="text-center">
          <span className="chip">❙❙ Pausa</span>
          <h2 className="title-pixel mt-3 text-[0.95rem] text-gold">Partida detenida</h2>
          <p className="mt-2 font-body text-[0.86rem] text-dim">
            Nivel {run?.level} · ◈ {fmt(run?.coins || 0)} en esta partida
          </p>
        </div>

        <div className="mt-5 space-y-1.5">
          <div className="flex items-center justify-between gap-3 font-body text-[0.82rem]">
            <span className="flex gap-1">
              {["up", "down", "left", "right"].map((dir) => (
                <span key={dir} className="keycap">
                  {keyLabel(settings.keys[dir])}
                </span>
              ))}
            </span>
            <span className="text-dim">girar</span>
          </div>
          <div className="flex items-center justify-between gap-3 font-body text-[0.82rem]">
            <span className="flex gap-1">
              <span className="keycap">ESPACIO</span>
              <span className="keycap">E</span>
            </span>
            <span className="text-dim">habilidades activas</span>
          </div>
          <div className="flex items-center justify-between gap-3 font-body text-[0.82rem]">
            <span className="flex gap-1">
              <span className="keycap">1–4</span>
            </span>
            <span className="text-dim">elegir carta en una oferta</span>
          </div>
          <div className="flex items-center justify-between gap-3 font-body text-[0.82rem]">
            <span className="flex gap-1">
              <span className="keycap">ESC</span>
              <span className="keycap">P</span>
            </span>
            <span className="text-dim">pausa</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMuted(!profile.muted)}
            className={`chip hover:border-gold ${profile.muted ? "text-dim" : "chip-gold"}`}
          >
            {profile.muted ? "♪ Sonido off" : "♪ Sonido on"}
          </button>
          <button
            type="button"
            onClick={() => update({ particles: PARTICLES_NEXT[settings.particles] })}
            className="chip hover:border-gold hover:text-gold"
          >
            ✦ Partículas: {PARTICLES_LABEL[settings.particles]}
          </button>
          <button
            type="button"
            onClick={() => update({ screenShake: !settings.screenShake })}
            className="chip hover:border-gold hover:text-gold"
          >
            ⇅ Sacudida: {settings.screenShake ? "Sí" : "No"}
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {confirm === "retry" ? (
            <ConfirmBlock
              text="Se perderá el progreso de esta partida. Las monedas conseguidas hasta ahora no se guardan."
              onConfirm={onRetry}
              onCancel={() => setConfirm(null)}
            />
          ) : null}
          {confirm === "menu" ? (
            <ConfirmBlock
              text="Volverás al campamento y esta partida quedará abandonada."
              onConfirm={onMenu}
              onCancel={() => setConfirm(null)}
            />
          ) : null}

          <PixelButton onClick={onResume} className="w-full">
            ▶ Continuar
          </PixelButton>
          <div className="grid gap-2 sm:grid-cols-2">
            <PixelButton variant="ghost" size="sm" onClick={() => setView("settings")}>
              ⚙ Ajustes
            </PixelButton>
            <PixelButton variant="ghost" size="sm" onClick={askRetry}>
              ↻ Reiniciar
            </PixelButton>
          </div>
          <PixelButton variant="ghost" size="sm" className="w-full" onClick={askMenu}>
            Abandonar al campamento
          </PixelButton>
        </div>
      </div>
    </Overlay>
  );
}
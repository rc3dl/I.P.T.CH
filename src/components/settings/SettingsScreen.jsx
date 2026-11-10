// ============================================================================
// SETTINGS SCREEN — pantalla completa de ajustes (/ajustes) y versión embebida
// que abre la pausa. Misma fuente de datos: src/lib/settings-store.jsx.
// ----------------------------------------------------------------------------
// Orden de las secciones pensado para el jugador: primero lo que cambia la
// partida (ayudas, cuenta atrás), luego controles, luego comodidad (audio,
// visual) y por último lo que da miedo tocar (datos, información).
// ============================================================================

import PageShell from "@/components/game/PageShell";
import { Panel } from "@/components/game/PixelUI";
import SettingRow, { Segmented, Toggle } from "@/components/settings/SettingRow";
import ControlsSection from "@/components/settings/ControlsSection";
import DataSection from "@/components/settings/DataSection";
import VersionSection from "@/components/settings/VersionSection";
import { useGame } from "@/lib/game-store";
import { useSettings } from "@/lib/settings-store";

function Section({ icon, title, hint, children }) {
  return (
    <Panel studs className="p-4">
      <div className="mb-2 flex items-start gap-3">
        <span className="icon-plate h-11 w-11 text-lg">{icon}</span>
        <div className="min-w-0">
          <h2 className="font-heading text-[0.55rem] uppercase tracking-[0.12em] text-gold">{title}</h2>
          {hint ? <p className="mt-1 font-body text-[0.78rem] leading-snug text-dim">{hint}</p> : null}
        </div>
      </div>
      {children}
    </Panel>
  );
}

export default function SettingsScreen({ embedded = false }) {
  const { profile, setMuted } = useGame();
  const { settings, update, reset } = useSettings();

  const body = (
    <div className="space-y-4">
      <Section icon="🎮" title="Partida" hint="Cómo se comporta la partida al empezar y al salir.">
        <SettingRow title="Ayudas en pantalla" help="Avísos bajo el HUD con el objetivo del nivel.">
          <Toggle on={settings.showHints} onChange={(showHints) => update({ showHints })} />
        </SettingRow>
        <SettingRow title="Cuenta atrás al empezar" help="Un 3·2·1 antes de que la serpiente se mueva.">
          <Toggle on={settings.countdown} onChange={(countdown) => update({ countdown })} />
        </SettingRow>
        <SettingRow title="Confirmar reinicio" help="Pide confirmación antes de reiniciar la partida en curso.">
          <Toggle on={settings.confirmRestart} onChange={(confirmRestart) => update({ confirmRestart })} />
        </SettingRow>
        <SettingRow title="Confirmar abandono" help="Pide confirmación antes de volver al campamento.">
          <Toggle on={settings.confirmAbandon} onChange={(confirmAbandon) => update({ confirmAbandon })} />
        </SettingRow>
      </Section>

      <Section icon="⌨" title="Controles" hint="Cada dirección tiene su tecla; WASD funciona siempre.">
        <ControlsSection />
      </Section>

      <Section icon="♪" title="Audio" hint="Los sonidos se generan en el navegador, no hay archivos.">
        <SettingRow title="Silenciar" help="Corta todos los efectos de sonido.">
          <Toggle
            on={!!profile.muted}
            onChange={(value) => setMuted(value)}
            labelOn="Silencio"
            labelOff="Con sonido"
          />
        </SettingRow>
        <SettingRow title="Volumen" help={`Nivel actual: ${Math.round(settings.volume * 100)}%`}>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(settings.volume * 100)}
            onChange={(event) => update({ volume: Number(event.target.value) / 100 })}
            className="w-36 accent-[#ffc857] sm:w-48"
            aria-label="Volumen de los efectos"
          />
        </SettingRow>
      </Section>

      <Section icon="✦" title="Visual" hint="Efectos que pueden cansar la vista o el dispositivo.">
        <SettingRow title="Movimiento reducido" help="Quita animaciones de entrada, brillos y transiciones.">
          <Segmented
            value={settings.motion}
            onChange={(motion) => update({ motion })}
            options={[
              { value: "normal", label: "Normal" },
              { value: "reduced", label: "Reducido" },
            ]}
          />
        </SettingRow>
        <SettingRow title="Partículas" help="Chispas al comer, al morir y al entrar al portal.">
          <Segmented
            value={settings.particles}
            onChange={(particles) => update({ particles })}
            options={[
              { value: "full", label: "Altas" },
              { value: "low", label: "Bajas" },
              { value: "off", label: "Off" },
            ]}
          />
        </SettingRow>
        <SettingRow title="Sacudida de pantalla" help="Vibración breve al morir o al recibir un golpe.">
          <Toggle on={settings.screenShake} onChange={(screenShake) => update({ screenShake })} />
        </SettingRow>
        <div className="pt-3">
          <button type="button" onClick={reset} className="chip hover:border-gold hover:text-gold">
            ↺ Restablecer ajustes
          </button>
        </div>
      </Section>

      {embedded ? null : (
        <Section icon="▤" title="Datos y progreso" hint="Todo se guarda en este navegador.">
          <DataSection />
        </Section>
      )}

      <Section icon="ⓘ" title="Información" hint="Versión e historial de cambios.">
        <VersionSection />
      </Section>
    </div>
  );

  if (embedded) return body;

  return (
    <PageShell
      title="Ajustes"
      subtitle="El juego recuerda estas preferencias en este navegador. Ninguna cambia las reglas: solo cómo se juega y cómo se ve."
    >
      {body}
    </PageShell>
  );
}
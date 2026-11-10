// ============================================================================
// DATA SECTION — qué se guarda, cuánto ocupa y cómo borrarlo con seguridad.
// ----------------------------------------------------------------------------
// El progreso vive en localStorage bajo la clave de game/config.js; los ajustes
// en su propia clave. Aquí se explica antes de borrar y se pide confirmación:
// nunca se destruye nada de un solo clic.
// ============================================================================

import { useEffect, useState } from "react";
import { SAVE_KEY } from "@/game/config";
import { SETTINGS_KEY, storageFootprint } from "@/game/settings";
import { useGame } from "@/lib/game-store";
import { useSettings } from "@/lib/settings-store";
import { fmt } from "@/game/format";

export default function DataSection() {
  const { profile, reset } = useGame();
  const { reset: resetSettings } = useSettings();
  const [footprint, setFootprint] = useState({ profile: 0, settings: 0 });
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    setFootprint(storageFootprint());
  }, []);

  const wipe = () => {
    reset();
    setConfirming(false);
    setFootprint(storageFootprint());
  };

  return (
    <div className="space-y-3">
      <p className="font-body text-[0.85rem] leading-relaxed text-dim">
        Tu progreso se guarda <b className="text-ink">solo en este navegador</b>. Si borras los datos del
        sitio, cambias de dispositivo o navegas en privado, se pierde.
      </p>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="panel-flat px-3 py-2">
          <div className="label-pixel text-[0.4rem]">Monedas</div>
          <div className="font-heading text-[0.6rem] text-gold">{fmt(profile.coins)} ◈</div>
        </div>
        <div className="panel-flat px-3 py-2">
          <div className="label-pixel text-[0.4rem]">Partidas</div>
          <div className="font-heading text-[0.6rem] text-ink">{profile.runs || 0}</div>
        </div>
        <div className="panel-flat px-3 py-2">
          <div className="label-pixel text-[0.4rem]">Espacio usado</div>
          <div className="font-heading text-[0.6rem] text-ink">
            {Math.max(1, Math.round((footprint.profile + footprint.settings) / 1024))} KB
          </div>
        </div>
      </div>

      <p className="font-body text-[0.74rem] leading-snug text-dim/70">
        Claves locales: <span className="text-dim">{SAVE_KEY}</span> (progreso) y{" "}
        <span className="text-dim">{SETTINGS_KEY}</span> (ajustes).
      </p>

      {confirming ? (
        <div className="panel panel-gold p-3">
          <p className="font-body text-[0.85rem] leading-snug text-ink">
            Se borrarán <b>monedas, árbol, reliquias, amuletos, consumibles, récords y bitácora</b>. Esta
            acción no se puede deshacer.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={wipe} className="pbtn pbtn-danger pbtn-sm">
              Sí, borrar todo
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="pbtn pbtn-ghost pbtn-sm">
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setConfirming(true)} className="pbtn pbtn-danger pbtn-sm">
            Borrar progreso
          </button>
          <button type="button" onClick={resetSettings} className="pbtn pbtn-ghost pbtn-sm">
            Restablecer ajustes
          </button>
        </div>
      )}
    </div>
  );
}
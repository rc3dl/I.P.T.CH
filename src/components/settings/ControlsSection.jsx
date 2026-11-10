// ============================================================================
// CONTROLS SECTION — consulta y reasignación de las cuatro direcciones.
// ----------------------------------------------------------------------------
// Reglas reales del juego (ver RunScreen):
//   · Cada dirección tiene UNA tecla asignable aquí.
//   · WASD sigue funcionando siempre como alternativa, para no romper a nadie.
//   · Si asignas una tecla ya usada, la otra dirección vuelve a su tecla por
//     defecto: nunca quedan dos acciones con la misma tecla.
// ============================================================================

import { useEffect, useState } from "react";
import { DEFAULT_KEYS, DIRECTIONS, DIRECTION_LABEL, keyLabel, normalizeKey } from "@/game/settings";
import { useSettings } from "@/lib/settings-store";
import SettingRow from "@/components/settings/SettingRow";

const WASD = { up: "W", down: "S", left: "A", right: "D" };

export default function ControlsSection() {
  const { settings, update } = useSettings();
  const [capturing, setCapturing] = useState(null);

  useEffect(() => {
    if (!capturing) return undefined;

    const onKey = (event) => {
      event.preventDefault();
      const key = normalizeKey(event);
      if (!key) return;
      if (key === "escape") {
        setCapturing(null);
        return;
      }
      const keys = { ...settings.keys };
      DIRECTIONS.forEach((dir) => {
        if (dir !== capturing && keys[dir] === key) keys[dir] = DEFAULT_KEYS[dir];
      });
      keys[capturing] = key;
      update({ keys });
      setCapturing(null);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [capturing, settings.keys, update]);

  const resetKeys = () => {
    setCapturing(null);
    update({ keys: { ...DEFAULT_KEYS } });
  };

  return (
    <div className="space-y-1">
      {DIRECTIONS.map((dir) => (
        <SettingRow
          key={dir}
          title={DIRECTION_LABEL[dir]}
          help={`Tecla alternativa fija: ${WASD[dir]}`}
        >
          <div className="flex items-center gap-2">
            <span className={capturing === dir ? "keycap live" : "keycap"}>
              {capturing === dir ? "…" : keyLabel(settings.keys[dir])}
            </span>
            <button
              type="button"
              onClick={() => setCapturing(capturing === dir ? null : dir)}
              className="chip hover:border-gold hover:text-gold"
            >
              {capturing === dir ? "Cancelar" : "Cambiar"}
            </button>
          </div>
        </SettingRow>
      ))}

      <div className="pt-3">
        <button type="button" onClick={resetKeys} className="chip hover:border-gold hover:text-gold">
          ↺ Restablecer controles
        </button>
        {capturing ? (
          <p className="mt-2 font-body text-[0.76rem] text-gold">
            Pulsa la tecla que quieras usar (Esc para cancelar).
          </p>
        ) : null}
      </div>
    </div>
  );
}
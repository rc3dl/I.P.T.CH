// ============================================================================
// SETTINGS STORE — ajustes compartidos por todo el juego.
// ----------------------------------------------------------------------------
// Se monta DENTRO de GameProvider (ver src/routes/_game.jsx): necesita estar
// por encima de RunScreen y de las pantallas del campamento para que un cambio
// se note al instante en la partida.
// ============================================================================

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_SETTINGS, DEFAULT_KEYS, loadSettings, saveSettings } from "@/game/settings";
import { setVolume } from "@/game/sfx";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => loadSettings());

  // El volumen del sintetizador se aplica aquí, en un solo sitio.
  useEffect(() => {
    setVolume(settings.volume);
  }, [settings.volume]);

  const update = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    const fresh = { ...DEFAULT_SETTINGS, keys: { ...DEFAULT_KEYS } };
    saveSettings(fresh);
    setSettings(fresh);
  }, []);

  const value = useMemo(() => ({ settings, update, reset }), [settings, update, reset]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings debe usarse dentro de SettingsProvider");
  return ctx;
}
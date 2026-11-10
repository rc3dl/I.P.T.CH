// ============================================================================
// GAME STORE — estado compartido entre todas las pantallas.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Es un "contexto de React" que envuelve el juego. Guarda:
//   · profile    → el progreso persistente (localStorage)
//   · options    → la configuración de la partida que está por empezar
//   · commit()   → única forma de modificar el perfil (guarda siempre)
//   · beginRun() → consume consumibles y navega a /jugar
//   · finishRun()→ aplica monedas/récords al terminar una partida
// ============================================================================

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { applyRunResult, consumSlots, loadProfile, saveProfile, wipeProfile, defaultProfile } from "@/game/save";
import { treeMods } from "@/game/tree";

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [profile, setProfile] = useState(() => loadProfile());
  const [options, setOptions] = useState(null);
  const navigate = useNavigate();

  const commit = useCallback((updater) => {
    setProfile((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveProfile(next);
      return next;
    });
  }, []);

  /** Guarda la configuración de la partida y entra al tablero. */
  const beginRun = useCallback(
    (opts) => {
      setOptions(opts);
      navigate({ to: "/jugar" });
    },
    [navigate]
  );

  const finishRun = useCallback(
    (result) => {
      commit((prev) => applyRunResult(prev, result));
    },
    [commit]
  );

  const setMuted = useCallback(
    (muted) => {
      commit((prev) => ({ ...prev, muted }));
    },
    [commit]
  );

  const reset = useCallback(() => {
    wipeProfile();
    setProfile(defaultProfile());
  }, []);

  const value = useMemo(
    () => ({
      profile,
      commit,
      options,
      setOptions,
      beginRun,
      finishRun,
      setMuted,
      reset,
      mods: treeMods(profile),
      consumSlots: consumSlots(profile),
    }),
    [profile, commit, options, beginRun, finishRun, setMuted, reset]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame debe usarse dentro de GameProvider");
  return ctx;
}
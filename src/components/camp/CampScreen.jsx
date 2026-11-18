// ============================================================================
// CAMP SCREEN — el campamento: la pantalla principal del juego.
// ----------------------------------------------------------------------------
// NOTA DE CONTEXTO:
// Es el único lugar donde se "prepara" una partida. Recoge las elecciones del
// jugador (amuleto, consumibles, reliquias, reto), descuenta los consumibles y
// llama a beginRun() del store, que navega a /jugar.
//
// No contiene reglas del juego: solo preparación y presentación.
// ============================================================================

import { Link } from "@tanstack/react-router";
import { useGame } from "@/lib/game-store";
import { amuletSlots, consumSlots, relicSlots } from "@/game/save";
import HeroPanel from "@/components/camp/HeroPanel";
import LoadoutPanel from "@/components/camp/LoadoutPanel";
import MenuGrid from "@/components/camp/MenuGrid";
import RunLogTable from "@/components/camp/RunLogTable";
import { GAME_VERSION } from "@/config/version";

export default function CampScreen() {
  const { profile, commit, beginRun, mods } = useGame();

  const selectAmulet = (id) => {
    if (!profile.amulets.includes(id)) return;
    commit((prev) => {
      const selected = prev.loadout.amulets?.length ? prev.loadout.amulets : [prev.amulet || "semilla"];
      const slots = amuletSlots(prev);
      let next;
      if (selected.includes(id)) {
        if (selected.length <= 1) return prev;
        next = selected.filter((item) => item !== id);
      } else if (slots === 1) {
        // Sin la mejora Vínculo, elegir otro amuleto sustituye al actual.
        next = [id];
      } else if (selected.length < slots) {
        next = [...selected, id];
      } else {
        return prev;
      }
      return {
        ...prev,
        amulet: next[0],
        loadout: { ...prev.loadout, amulets: next },
      };
    });
  };

  const toggleConsumible = (id) => {
    commit((prev) => {
      const slots = [...(prev.loadout.consumibles || [])];
      while (slots.length < consumSlots(prev)) slots.push(null);
      const at = slots.indexOf(id);
      if (at >= 0) {
        slots[at] = null;
      } else {
        const free = slots.findIndex((s) => !s);
        if (free < 0 || (prev.consumibles[id] || 0) <= 0) return prev;
        slots[free] = id;
      }
      return { ...prev, loadout: { ...prev.loadout, consumibles: slots } };
    });
  };

  const toggleRelic = (id) => {
    commit((prev) => {
      const equipped = prev.loadout.relics || [];
      if (equipped.includes(id)) {
        return { ...prev, loadout: { ...prev.loadout, relics: equipped.filter((r) => r !== id) } };
      }
      if (equipped.length >= relicSlots(prev)) return prev;
      return { ...prev, loadout: { ...prev.loadout, relics: [...equipped, id] } };
    });
  };

  const toggleChallenge = () => {
    commit((prev) => ({
      ...prev,
      loadout: { ...prev.loadout, challenge: !prev.loadout.challenge },
    }));
  };

  const play = () => {
    const slots = consumSlots(profile);
    const chosen = (profile.loadout.consumibles || [])
      .filter((id) => id && (profile.consumibles[id] || 0) > 0)
      .slice(0, slots);

    // Los consumibles se gastan al empezar: se descuentan del inventario.
    commit((prev) => {
      const inventory = { ...prev.consumibles };
      chosen.forEach((id) => {
        inventory[id] = Math.max(0, (inventory[id] || 0) - 1);
      });
      return {
        ...prev,
        consumibles: inventory,
        loadout: {
          ...prev.loadout,
          consumibles: Array.from({ length: slots }, (_, i) => chosen[i] || null),
        },
      };
    });

    const equippedAmulets = profile.loadout.amulets?.length ? profile.loadout.amulets : [profile.amulet || "semilla"];
    beginRun({
      amulet: equippedAmulets[0],
      amulets: equippedAmulets,
      consumibles: chosen,
      challenge: !!profile.loadout.challenge,
      relics: profile.loadout.relics || [],
      mods,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6">
      <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <HeroPanel profile={profile} onPlay={play} onToggleChallenge={toggleChallenge} />
        <LoadoutPanel
          profile={profile}
          onSelectAmulet={selectAmulet}
          onToggleConsumible={toggleConsumible}
          onToggleRelic={toggleRelic}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <MenuGrid profile={profile} />
        <RunLogTable log={profile.log} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Link to="/codice" className="chip hover:border-gold hover:text-gold">
          ✧ Códice de cartas
        </Link>
        <Link to="/ayuda" className="chip hover:border-gold hover:text-gold">
          ? Cómo se juega
        </Link>
        <Link to="/cerebro" className="chip hover:border-gold hover:text-gold">
          ▤ Notas del proyecto
        </Link>
      </div>

      <p className="mt-6 text-center font-body text-[0.75rem] text-dim/60">
        Progreso guardado en este navegador · {GAME_VERSION.name} v{GAME_VERSION.version}
      </p>
    </div>
  );
}
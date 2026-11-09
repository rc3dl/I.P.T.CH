import React, { useState } from 'react';
import { loadSave, writeSave, slotCount, amuletSlots } from '@/game/save';
import { buyNode, statLevel } from '@/game/tree';
import { chestSlots, pickRelic } from '@/game/chests';
import { CONFIG } from '@/game/config';
import CampScreen from '@/components/camp/CampScreen';
import GameScreen from '@/components/game/GameScreen';
import Results from '@/components/game/Results';
import Log from '@/components/game/Log';
import Help from '@/components/game/Help';

export default function Home() {
  const [save, setSave] = useState(() => loadSave());
  const [screen, setScreen] = useState('camp');
  const [runOptions, setRunOptions] = useState(null);
  const [result, setResult] = useState(null);

  const commit = (next) => {
    setSave(next);
    writeSave(next);
  };

  const startRun = () => {
    const count = slotCount(save);
    const slots = (save.loadout.consumibles || []).filter(Boolean).slice(0, count);
    const consumibles = { ...save.consumibles };
    slots.forEach((id) => {
      consumibles[id] = Math.max(0, (consumibles[id] || 0) - 1);
    });
    const next = {
      ...save,
      consumibles,
      loadout: {
        ...save.loadout,
        consumibles: Array.from({ length: count }, (_, i) => slots[i] || null),
      },
    };
    commit(next);
    setRunOptions({
      amulet: save.amuletSelected,
      amulets: [save.amuletSelected, save.loadout.amulet2].filter(Boolean),
      consumibles: slots,
      challenge: save.loadout.challenge,
      save: next,
    });
    setResult(null);
    setScreen('play');
  };

  const handleEnd = (res) => {
    const gain = Math.max(0, Math.round(res.coins));
    const base = runOptions?.save || save;
    const entry = {
      level: res.level,
      coins: gain,
      maxLevel: res.maxLevel,
      won: !!res.won,
      date: new Date().toISOString().slice(0, 10),
    };
    const next = {
      ...base,
      coins: base.coins + gain,
      maxLevel: Math.max(base.maxLevel, res.maxLevel),
      bestScore: Math.max(base.bestScore, gain),
      runs: base.runs + 1,
      log: [entry, ...(base.log || [])].slice(0, 8),
    };
    commit(next);
    setResult({ ...res, gain });
    setScreen('results');
  };

  const buyNodeAndSave = (id) => {
    const next = buyNode(save, id);
    if (next !== save) commit(next);
  };

  const selectAmulet = (id) => {
    if (!save.amuletsUnlocked.includes(id)) return;
    const slots = [save.amuletSelected, save.loadout.amulet2 || null].slice(0, amuletSlots(save));
    const index = slots.indexOf(id);
    if (index >= 0) {
      slots[index] = null;
    } else {
      const free = slots.findIndex((s) => !s);
      if (free < 0) return;
      slots[free] = id;
    }
    commit({ ...save, amuletSelected: slots[0], loadout: { ...save.loadout, amulet2: slots[1] || null } });
  };

  const toggleConsumible = (id) => {
    const slots = Array.from({ length: slotCount(save) }, (_, i) => (save.loadout.consumibles || [])[i] || null);
    const index = slots.indexOf(id);
    if (index >= 0) {
      slots[index] = null;
    } else {
      const free = slots.findIndex((s) => !s);
      if (free < 0 || (save.consumibles[id] || 0) <= 0) return;
      slots[free] = id;
    }
    commit({ ...save, loadout: { ...save.loadout, consumibles: slots } });
  };

  const toggleRelic = (id) => {
    if (!(save.relics || []).includes(id)) return;
    const equipped = save.loadout.relics || [];
    let next;
    if (equipped.includes(id)) {
      next = equipped.filter((r) => r !== id);
    } else {
      if (equipped.length >= CONFIG.relics.maxEquipped) return;
      next = [...equipped, id];
    }
    commit({ ...save, loadout: { ...save.loadout, relics: next } });
  };

  const toggleChallenge = () => {
    commit({ ...save, loadout: { ...save.loadout, challenge: !save.loadout.challenge } });
  };

  const buyAmulet = (id) => {
    const price = CONFIG.unlocks.amulets[id];
    if (price === undefined || save.coins < price) return;
    if (save.amuletsUnlocked.includes(id)) return;
    commit({
      ...save,
      coins: save.coins - price,
      amuletsUnlocked: [...save.amuletsUnlocked, id],
    });
  };

  const buyConsumible = (id) => {
    const price = CONFIG.unlocks.consumibles[id];
    if (price === undefined || save.coins < price) return;
    commit({
      ...save,
      coins: save.coins - price,
      consumibles: { ...save.consumibles, [id]: (save.consumibles[id] || 0) + 1 },
    });
  };

  const claimChest = (index) => {
    const slot = chestSlots(save)[index];
    if (!slot || save.maxLevel < slot.level) return;
    const claimed = save.chestsClaimed || [];
    if (claimed.includes(index)) return;
    const relic = pickRelic(save, 0.05 * statLevel(save, 'suerteCofre'));
    commit({
      ...save,
      coins: save.coins + slot.coins,
      relics: relic ? [...(save.relics || []), relic.id] : save.relics || [],
      chestsClaimed: [...claimed, index],
    });
  };

  return (
    <div className="game-shell">
      <div className="game-glow" />
      <div className="relative z-10">
        {screen === 'camp' && (
          <CampScreen
            save={save}
            onPlay={startRun}
            onLog={() => setScreen('log')}
            onHelp={() => setScreen('help')}
            onBuyNode={buyNodeAndSave}
            onBuyAmulet={buyAmulet}
            onBuyConsumible={buyConsumible}
            onSelectAmulet={selectAmulet}
            onToggleConsumible={toggleConsumible}
            onToggleRelic={toggleRelic}
            onToggleChallenge={toggleChallenge}
            onClaimChest={claimChest}
          />
        )}

        {screen === 'log' && <Log save={save} onBack={() => setScreen('camp')} />}

        {screen === 'help' && <Help onBack={() => setScreen('camp')} />}

        {screen === 'play' && runOptions && (
          <GameScreen runOptions={runOptions} onFinish={handleEnd} />
        )}

        {screen === 'results' && (
          <Results
            result={result}
            save={save}
            onBuyNode={buyNodeAndSave}
            onRetry={startRun}
            onMenu={() => setScreen('camp')}
            onTree={() => setScreen('camp')}
          />
        )}
      </div>
    </div>
  );
}
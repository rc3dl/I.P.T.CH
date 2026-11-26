import React, { useEffect, useRef, useState } from 'react';
import { Coins, ScrollText, HelpCircle, Trophy } from 'lucide-react';
import { formatNumber } from '@/game/format';
import CampStatus from './CampStatus';
import CampShop from './CampShop';
import EquipmentPanel from './EquipmentPanel';
import ChestSlots from './ChestSlots';
import SkillTreePanel from './SkillTreePanel';
import { Emblem } from '@/components/ui/PixelUI';

// Campamento: todo en una sola pantalla, sin pestañas.
// Derecha (65 %): monedas, tienda y árbol. Izquierda (35 %): serpiente,
// poder total, equipo, cofres y el botón JUGAR.
export default function CampScreen({
  save,
  onPlay,
  onLog,
  onHelp,
  onBuyNode,
  onBuyAmulet,
  onBuyConsumible,
  onSelectAmulet,
  onToggleConsumible,
  onToggleRelic,
  onToggleChallenge,
  onClaimChest,
}) {
  const [tunnel, setTunnel] = useState(false);
  const tunnelRef = useRef(false);

  const startTunnel = () => {
    if (tunnelRef.current) return;
    tunnelRef.current = true;
    setTunnel(true);
  };

  const endTunnel = () => {
    if (!tunnelRef.current) return;
    tunnelRef.current = false;
    setTunnel(false);
    onPlay();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Enter' || tunnelRef.current) return;
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
      startTunnel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Cualquier tecla o clic salta la animación y entra al nivel.
  useEffect(() => {
    if (!tunnel) return undefined;
    const skip = () => endTunnel();
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => {
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, [tunnel]);

  return (
    <div className="camp">
      <div className="camp-top">
        <Emblem px={2} className="shrink-0" />
        <div>
          <div className="label-pixel text-[0.42rem]">campamento</div>
          <h1 className="title-pixel mt-1.5 text-[0.8rem] text-gold">Snake: Evolution</h1>
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <button type="button" className="btn-ghost btn-sm" onClick={onLog}>
            <ScrollText className="h-3.5 w-3.5" /> Registro
          </button>
          <button type="button" className="btn-ghost btn-sm" onClick={onHelp}>
            <HelpCircle className="h-3.5 w-3.5" /> Cómo jugar
          </button>
        </div>
      </div>

      <div className="camp-body">
        <div className="camp-left">
          <div className="camp-panel">
            <CampStatus save={save} tunnel={tunnel} onTunnelDone={endTunnel} />
          </div>

          <div className="camp-panel camp-scroll flex-1">
            <EquipmentPanel
              save={save}
              onSelectAmulet={onSelectAmulet}
              onToggleConsumible={onToggleConsumible}
              onToggleRelic={onToggleRelic}
              onToggleChallenge={onToggleChallenge}
            />
          </div>

          <div className="camp-panel">
            <ChestSlots save={save} onClaim={onClaimChest} />
          </div>

          <button type="button" className="camp-play" onClick={startTunnel}>
            ▶ JUGAR
          </button>
        </div>

        <div className="camp-right">
          <div className="camp-panel flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="h-4 w-4 text-gold" />
              <span className="text-shadow-hard font-heading text-[0.8rem] text-gold">
                {formatNumber(save.coins)}
              </span>
              <span className="label-pixel text-[0.42rem]">monedas</span>
            </div>
            <div className="flex items-center gap-1.5 font-body text-[0.8rem] text-dim">
              <Trophy className="h-3.5 w-3.5 text-gold" /> nivel máx. <span className="num text-ink">{save.maxLevel}</span>
            </div>
          </div>

          <div className="camp-panel">
            <CampShop save={save} onBuyAmulet={onBuyAmulet} onBuyConsumible={onBuyConsumible} />
          </div>

          <div className="camp-panel flex flex-1 flex-col min-h-0">
            <div className="mb-1 flex items-center justify-between">
              <span className="section-title">Árbol de habilidades</span>
              <span className="font-body text-[0.7rem] text-dim/60">
                Valor · Control · Movimiento · Supervivencia · Fortuna · Comercio
              </span>
            </div>
            <SkillTreePanel save={save} onBuy={onBuyNode} />
          </div>
        </div>
      </div>
    </div>
  );
}
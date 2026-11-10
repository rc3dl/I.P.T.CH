// ============================================================================
// SHOP PANEL — tienda del campamento + cofres por nivel alcanzado.
// ----------------------------------------------------------------------------
// Tres bloques:
//   · Amuletos  → desbloqueo permanente con monedas.
//   · Consumibles → compra repetible (se gastan en cada partida).
//   · Cofres    → gratis, pero requieren haber llegado a cierto nivel.
// ============================================================================

import { useGame } from "@/lib/game-store";
import { AMULET_PRICES, AMULETS, CONSUMIBLES, RELIC_LIST } from "@/game/content";
import { CONFIG } from "@/game/config";
import { treeMods } from "@/game/tree";
import { Panel, Chip, PixelButton, IconFrame } from "@/components/game/PixelUI";
import { fmt } from "@/game/format";
import { cn } from "@/lib/utils";

export default function ShopPanel() {
  const { profile, commit } = useGame();
  const bonusCofre = treeMods(profile).chestCoins || 0;

  const buyAmulet = (id) => {
    const price = AMULET_PRICES[id];
    commit((prev) => {
      if (price === undefined || prev.amulets.includes(id) || prev.coins < price) return prev;
      return { ...prev, coins: prev.coins - price, amulets: [...prev.amulets, id] };
    });
  };

  const buyConsumible = (id) => {
    const price = CONSUMIBLES[id]?.price;
    commit((prev) => {
      if (!price || prev.coins < price) return prev;
      return {
        ...prev,
        coins: prev.coins - price,
        consumibles: { ...prev.consumibles, [id]: (prev.consumibles[id] || 0) + 1 },
      };
    });
  };

  const claimChest = (index) => {
    commit((prev) => {
      const slot = CONFIG.chests[index];
      if (!slot || prev.maxLevel < slot.level) return prev;
      if ((prev.chests || []).includes(index)) return prev;

      const owned = prev.relics || [];
      const pool = RELIC_LIST.filter((r) => !owned.includes(r.id));
      const relic = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
      const coins = Math.round(slot.coins * (1 + bonusCofre));

      return {
        ...prev,
        coins: prev.coins + coins,
        relics: relic ? [...owned, relic.id] : owned,
        chests: [...(prev.chests || []), index],
      };
    });
  };

  return (
    <div className="space-y-4">
      <Panel className="flex flex-wrap items-center justify-between gap-2 p-4">
        <p className="font-body text-[0.85rem] text-dim">
          Las monedas de cada partida se guardan aquí, ganes o pierdas.
        </p>
        <Chip gold>◈ {fmt(profile.coins)}</Chip>
      </Panel>

      {/* COFRES ---------------------------------------------------------- */}
      <Panel className="p-4">
        <h2 className="title-pixel text-[0.6rem] text-ink">Cofres de la cripta</h2>
        <p className="mt-1 font-body text-[0.82rem] text-dim">
          Cada cofre exige haber alcanzado un nivel. Dan monedas y una reliquia que aún no tengas.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {CONFIG.chests.map((slot, i) => {
            const claimed = (profile.chests || []).includes(i);
            const unlocked = profile.maxLevel >= slot.level;
            const coins = Math.round(slot.coins * (1 + bonusCofre));
            return (
              <div
                key={i}
                className={cn(
                  "border-2 p-3 text-center",
                  claimed ? "border-[#332b5a] bg-[#0f0d22] opacity-60" : unlocked ? "border-gold/60 bg-gold/10" : "border-[#332b5a] bg-[#12102a]"
                )}
              >
                <div className="mx-auto mb-2 grid h-12 w-12 place-items-center border-2 border-[#4a3f7d] bg-[#0b0819] text-xl">
                  {claimed ? "✦" : unlocked ? "▣" : "🔒"}
                </div>
                <div className="font-heading text-[0.45rem] text-ink">NIVEL {slot.level}</div>
                <div className="mt-1 font-body text-[0.78rem] text-dim">◈ {fmt(coins)} + reliquia</div>
                <div className="mt-2">
                  {claimed ? (
                    <span className="chip w-full justify-center">Abierto</span>
                  ) : (
                    <PixelButton size="sm" className="w-full" disabled={!unlocked} onClick={() => claimChest(i)}>
                      {unlocked ? "Abrir" : `Falta nivel ${slot.level}`}
                    </PixelButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      {/* AMULETOS --------------------------------------------------------- */}
      <Panel className="p-4">
        <h2 className="title-pixel text-[0.6rem] text-ink">Amuletos</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {Object.values(AMULETS).map((a) => {
            const owned = profile.amulets.includes(a.id);
            const price = AMULET_PRICES[a.id] ?? 0;
            return (
              <div key={a.id} className="flex items-start gap-3 border-2 border-[#332b5a] bg-[#12102a] p-3">
                <IconFrame size={38}>{a.icon}</IconFrame>
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-[0.48rem] uppercase text-ink">{a.name}</div>
                  <p className="mt-1 font-body text-[0.78rem] leading-snug text-dim">{a.desc}</p>
                  <div className="mt-2">
                    {owned ? (
                      <span className="chip border-emerald-500/50 text-emerald-300">Desbloqueado</span>
                    ) : (
                      <PixelButton
                        size="sm"
                        disabled={profile.coins < price}
                        onClick={() => buyAmulet(a.id)}
                      >
                        ◈ {fmt(price)}
                      </PixelButton>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      {/* CONSUMIBLES ------------------------------------------------------ */}
      <Panel className="p-4">
        <h2 className="title-pixel text-[0.6rem] text-ink">Provisiones</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {Object.values(CONSUMIBLES).map((c) => {
            const count = profile.consumibles[c.id] || 0;
            return (
              <div key={c.id} className="flex items-start gap-3 border-2 border-[#332b5a] bg-[#12102a] p-3">
                <IconFrame size={38}>{c.icon}</IconFrame>
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-[0.48rem] uppercase text-ink">
                    {c.name} <span className="text-gold">×{count}</span>
                  </div>
                  <p className="mt-1 font-body text-[0.78rem] leading-snug text-dim">{c.desc}</p>
                  <div className="mt-2">
                    <PixelButton size="sm" disabled={profile.coins < c.price} onClick={() => buyConsumible(c.id)}>
                      ◈ {fmt(c.price)}
                    </PixelButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
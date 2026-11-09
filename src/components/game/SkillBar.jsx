import React from 'react';

const ROMAN = ['I', 'II', 'III'];

// Habilidades activas: icono, tecla y recarga. Una por línea (margen derecho).
export default function SkillBar({ snap, onActivate }) {
  if (!snap) return null;
  const skills = snap.skills || [];

  if (skills.length === 0) {
    return (
      <span className="text-[9.5px] leading-snug text-[rgba(240,226,192,0.4)]">
        Sin habilidades activas · consigue cartas de Movilidad
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      {skills.map((s, i) => {
        const cd = s.cooldown;
        const ready = cd <= 0 && (s.uses === null || s.uses > 0);
        const ratio = s.cooldownMax ? Math.min(1, cd / s.cooldownMax) : 0;
        return (
          <button
            key={s.id}
            type="button"
            disabled={!ready}
            onClick={() => onActivate(i)}
            className={`skill ${ready ? 'skill-ready' : ''} ${s.active ? 'skill-active' : ''}`}
            title={s.name}
          >
            <div className="flex items-center gap-1">
              <span className="text-[12px] leading-none">{s.icon}</span>
              <span className="flex-1 truncate text-[10px] font-bold text-[#f0e2c0]">{s.name}</span>
              <span className="num text-[9px] text-[rgba(240,226,192,0.5)]">{ROMAN[s.level - 1]}</span>
            </div>
            <div className="mt-0.5 flex items-center justify-between text-[9px] text-[rgba(240,226,192,0.55)]">
              <span className="key">{s.key === 'Espacio' ? 'esp' : s.key}</span>
              <span className="num">
                {s.uses !== null
                  ? `${s.uses} usos`
                  : cd > 0
                    ? `${cd} t`
                    : s.active
                      ? 'activa'
                      : 'lista'}
              </span>
            </div>
            {s.cooldownMax > 0 && (
              <div className="mt-0.5 h-[3px] overflow-hidden rounded-full bg-[rgba(240,226,192,0.12)]">
                <div
                  className="h-full rounded-full bg-[#a8c686]"
                  style={{ width: `${(1 - ratio) * 100}%` }}
                />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
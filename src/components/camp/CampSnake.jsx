import React from 'react';
import TunnelTransition from '@/components/game/TunnelTransition';

// Serpiente enroscada junto a la trampilla (mismo dibujo que la salida).
// Índice 0 = cabeza, mirando hacia el agujero.
const COIL = [
  { x: 0.55, y: 0.44 },
  { x: 0.44, y: 0.36 },
  { x: 0.32, y: 0.34 },
  { x: 0.22, y: 0.42 },
  { x: 0.2, y: 0.55 },
  { x: 0.27, y: 0.67 },
  { x: 0.39, y: 0.7 },
  { x: 0.49, y: 0.64 },
  { x: 0.53, y: 0.55 },
];
const HOLE = { x: 0.8, y: 0.52 };

export default function CampSnake({ tunnel, onTunnelDone }) {
  return (
    <div className="camp-snake">
      <div className={`camp-coil ${tunnel ? 'camp-coil-off' : ''}`}>
        {COIL.map((s, i) => (
          <span
            key={i}
            className={i === 0 ? 'camp-seg camp-seg-head' : 'camp-seg'}
            style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%`, opacity: i === 0 ? 1 : 1 - i * 0.07 }}
          />
        ))}
      </div>

      <div className="camp-hole" style={{ left: `${HOLE.x * 100}%`, top: `${HOLE.y * 100}%` }} />

      {tunnel && (
        <TunnelTransition
          from={COIL[0]}
          to={HOLE}
          count={COIL.length}
          duration={1200}
          onDone={onTunnelDone}
        />
      )}
    </div>
  );
}
import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';

const DIRECTIONS = [
  { id: 'up', label: 'Arriba', icon: ArrowUp, dir: { x: 0, y: -1 }, position: 'up' },
  { id: 'left', label: 'Izquierda', icon: ArrowLeft, dir: { x: -1, y: 0 }, position: 'left' },
  { id: 'right', label: 'Derecha', icon: ArrowRight, dir: { x: 1, y: 0 }, position: 'right' },
  { id: 'down', label: 'Abajo', icon: ArrowDown, dir: { x: 0, y: 1 }, position: 'down' },
];

export default function MobileControls({ onMove, disabled = false }) {
  return (
    <div className="mobile-control-area" aria-label="Controles táctiles">
      <div className="mobile-pad">
        {DIRECTIONS.map(({ id, label, icon: Icon, dir, position }) => (
          <button
            key={id}
            type="button"
            className={`mobile-pad-button mobile-pad-${position}`}
            aria-label={`Mover ${label.toLowerCase()}`}
            disabled={disabled}
            onClick={() => onMove(dir)}
          >
            <Icon aria-hidden="true" />
          </button>
        ))}
      </div>
      <span className="mobile-pad-caption">DESLIZA EN EL TABLERO O USA LA CRUCETA</span>
    </div>
  );
}

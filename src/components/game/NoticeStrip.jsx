import React from 'react';

// Franja fija fuera del tablero: nunca tapa el juego y no mueve nada.
export default function NoticeStrip({ notice, rest, queued }) {
  return (
    <div className="notice-strip">
      {notice && (
        <span className="truncate text-[11px] text-white/70">{notice}</span>
      )}
      {!notice && rest && (
        <span className="truncate text-[10px] uppercase tracking-[0.16em] text-amber-300/80">
          sala de descanso · pisa un objeto para comprarlo
        </span>
      )}
      {!notice && !rest && (
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/10">·</span>
      )}
      {queued > 0 && <span className="num text-[9px] text-white/25">+{queued}</span>}
    </div>
  );
}

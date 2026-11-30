import React, { useEffect, useRef, useState } from 'react';
import SnakeEngine from '@/game/engine';
import Hud from '@/components/game/Hud';
import HudLeft from '@/components/game/HudLeft';
import HudRight from '@/components/game/HudRight';
import CardChoice from '@/components/game/CardChoice';
import NoticeStrip from '@/components/game/NoticeStrip';
import TunnelTransition from '@/components/game/TunnelTransition';

// Tablero al centro, sin nada permanente encima. Los datos viven en los
// márgenes; en pantallas estrechas pasan a franjas encima y debajo.
export default function GameScreen({ runOptions, onFinish }) {
  const canvasRef = useRef(null);
  const boardRef = useRef(null);
  const engineRef = useRef(null);
  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;

  const [snap, setSnap] = useState(null);
  const [offer, setOffer] = useState(null);
  const [boardSize, setBoardSize] = useState(320);
  const [tunnel, setTunnel] = useState(null);
  const [ya, setYa] = useState(false);
  const prevCount = useRef(0);
  const pointerStart = useRef(null);

  // La página de juego nunca hace scroll.
  useEffect(() => {
    const html = document.documentElement;
    const prevBody = document.body.style.overflow;
    const prevHtml = html.style.overflow;
    document.body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBody;
      html.style.overflow = prevHtml;
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    const engine = new SnakeEngine({
      canvas: canvasRef.current,
      options: runOptions,
      save: runOptions.save,
      onSnapshot: setSnap,
      onOffer: (cards, meta) => setOffer({ cards, meta }),
      onEnd: (res) => finishRef.current(res),
      onTransition: (data) => setTunnel(data),
    });
    engineRef.current = engine;
    engine.resize();
    engine.start();

    const handleResize = () => engine.resize();
    window.addEventListener('resize', handleResize);
    const observer = new ResizeObserver(handleResize);
    observer.observe(canvasRef.current);

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // El tablero es el mayor cuadrado posible que cabe en su hueco central.
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return undefined;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const size = Math.max(1, Math.floor(Math.min(rect.width, rect.height)));
      setBoardSize(size);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    engineRef.current?.resize();
  }, [boardSize]);

  const choose = (id) => {
    engineRef.current?.chooseCard(id);
    setOffer(null);
  };

  const reroll = () => {
    engineRef.current?.rerollOffer();
  };

  const moveDirection = (dir) => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.state === 'rest') engine.restMove(dir);
    else engine.queueDir(dir);
  };

  const gestoDisponible = () => {
    const state = engineRef.current?.state;
    return !offer && (state === 'playing' || state === 'countdown' || state === 'rest');
  };

  const handleBoardPointerDown = (event) => {
    if (event.pointerType === 'mouse' || !gestoDisponible()) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* captura opcional */ }
  };

  const handleBoardPointerUp = (event) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || start.id !== event.pointerId || !gestoDisponible()) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.hypot(dx, dy) < 22) return;
    if (Math.abs(dx) > Math.abs(dy)) moveDirection({ x: dx > 0 ? 1 : -1, y: 0 });
    else moveDirection({ x: 0, y: dy > 0 ? 1 : -1 });
    event.preventDefault();
  };

  const endTunnel = () => {
    setTunnel(null);
    engineRef.current?.continueTransition();
  };

  const countdown = snap?.countdown || 0;
  const showCount = snap?.state === 'countdown' && countdown > 0;

  useEffect(() => {
    if (prevCount.current > 0 && countdown === 0) {
      prevCount.current = 0;
      setYa(true);
      const id = setTimeout(() => setYa(false), 300);
      return () => clearTimeout(id);
    }
    prevCount.current = countdown;
    return undefined;
  }, [countdown]);

  const paused = snap?.state === 'paused';

  return (
    <div className="play-shell">
      <div className="play-top space-y-0.5">
        <Hud snap={snap} />
        <NoticeStrip notice={snap?.notice} rest={snap?.rest} queued={snap?.queued} />
      </div>

      <div className="play-body">
        <aside className="play-side play-side-left">
          <HudLeft snap={snap} />
        </aside>

        <div
          ref={boardRef}
          className="play-board"
          onPointerDown={handleBoardPointerDown}
          onPointerUp={handleBoardPointerUp}
          onPointerCancel={() => { pointerStart.current = null; }}
          onLostPointerCapture={() => { pointerStart.current = null; }}
        >
          <div className="canvas-frame" style={{ width: boardSize, height: boardSize }}>
            <canvas ref={canvasRef} className="block h-full w-full" />

            {(showCount || ya) && (
              <div className="count-overlay">
                <span
                  key={showCount ? countdown : 'ya'}
                  className={`count-num ${ya ? 'count-num-ya' : ''}`}
                  style={{ fontSize: showCount ? boardSize * 0.3 : boardSize * 0.22 }}
                >
                  {showCount ? countdown : '¡YA!'}
                </span>
              </div>
            )}

            {tunnel && (
              <TunnelTransition
                from={tunnel.from}
                to={tunnel.to}
                count={Math.min(14, Math.max(6, tunnel.segments))}
                onDone={endTunnel}
              />
            )}
          </div>
        </div>

        <aside className="play-side play-side-right">
          <HudRight snap={snap} onActivate={(slot) => engineRef.current?.activate(slot)} />
        </aside>
      </div>

      <div className="play-foot flex items-center justify-center gap-2">
        <button type="button" className="btn-ghost btn-sm" onClick={() => engineRef.current?.togglePause()}>
          {paused ? 'Continuar' : 'Pausa'}
        </button>
        <button type="button" className="btn-ghost btn-sm" onClick={() => engineRef.current?.quit()}>
          Abandonar
        </button>
        <span className="label-pixel text-[0.4rem] text-dim/60">
          <span className="desktop-control-hint">flechas / wasd · espacio y e habilidades · esc pausa</span>
          <span className="mobile-control-hint">Desliza sobre el tablero para girar</span>
        </span>
      </div>

      {offer && (
        <CardChoice offer={offer} hazard={snap?.hazard} onChoose={choose} onReroll={reroll} />
      )}

      {paused && !offer && (
        <div className="overlay">
          <div className="panel panel-gold studs animate-pop w-full max-w-sm p-6 text-center">
            <h3 className="title-pixel text-[1rem] text-gold">Pausa</h3>
            <p className="mt-3 font-body text-[0.85rem] text-dim">
              La partida está detenida. Los ticks no avanzan.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button type="button" className="btn-primary" onClick={() => engineRef.current?.resume()}>
                Continuar
              </button>
              <button type="button" className="btn-ghost" onClick={() => engineRef.current?.quit()}>
                Abandonar partida
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
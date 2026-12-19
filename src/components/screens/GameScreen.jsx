import { lazy, Suspense, useEffect } from 'react';
import { useGame } from '../../store/gameStore.js';
import ErrorBoundary from '../ui/ErrorBoundary.jsx';
import Loading from '../ui/Loading.jsx';
import Dialogue from '../game/Dialogue.jsx';
import { Toasts, RelationshipPanel, LogPanel, PauseMenu, ChapterEnd } from '../game/GameOverlays.jsx';

const GameCanvas = lazy(() => import('../game/GameCanvas.jsx'));

export default function GameScreen() {
  const { game, ui, settings, setPaused, setPanel, setScreen } = useGame();
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setPaused(!useGame.getState().ui.paused);
      else if (!ui.paused && (e.key === 'l' || e.key === 'L')) setPanel(ui.panel === 'log' ? null : 'log');
      else if (!ui.paused && (e.key === 'r' || e.key === 'R')) setPanel(ui.panel === 'rel' ? null : 'rel');
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [ui.paused, ui.panel, setPaused, setPanel]);
  useEffect(() => { if (!game) setScreen('menu'); }, [game, setScreen]);
  if (!game) return null;
  return (
    <div className="game">
      <div className="canvas-wrap">
        <ErrorBoundary message="The 3D scene could not start. Try lowering graphics quality in Settings, or reload the page." onReset={() => setScreen('menu')}>
          <Suspense fallback={<Loading label="Loading the office" />}><GameCanvas /></Suspense>
        </ErrorBoundary>
      </div>
      {settings.cinematicBars && <><div className="bar-top" /><div className="bar-bot" /></>}
      <header className="hud">
        <div><b>{game.hud.place}</b><small>{game.hud.time}</small></div>
        <div className="hud-btns">
          <button className="btn ghost" onClick={() => setPanel(ui.panel === 'rel' ? null : 'rel')}>Relationships</button>
          <button className="btn ghost" onClick={() => setPanel(ui.panel === 'log' ? null : 'log')}>History</button>
          <button className="btn ghost" onClick={() => setPaused(true)}>Pause</button>
        </div>
      </header>
      {!game.ended && !ui.paused && <Dialogue />}
      {ui.panel === 'rel' && !ui.paused && <RelationshipPanel onClose={() => setPanel(null)} />}
      {ui.panel === 'log' && !ui.paused && <LogPanel onClose={() => setPanel(null)} />}
      {ui.paused && <PauseMenu onResume={() => setPaused(false)} />}
      {game.ended && !ui.paused && <ChapterEnd />}
      <Toasts />
    </div>
  );
}

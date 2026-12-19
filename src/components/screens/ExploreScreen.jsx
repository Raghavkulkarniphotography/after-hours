import { lazy, Suspense } from 'react';
import { useGame } from '../../store/gameStore.js';
import { LOCATIONS } from '../../data/office.js';
import ErrorBoundary from '../ui/ErrorBoundary.jsx';
import Loading from '../ui/Loading.jsx';

const GameCanvas = lazy(() => import('../game/GameCanvas.jsx'));

export default function ExploreScreen() {
  const { explore, goTo, setFreeCam, setScreen } = useGame();
  return (
    <div className="game">
      <div className="canvas-wrap">
        <ErrorBoundary message="The 3D scene could not start. Try lowering graphics quality in Settings." onReset={() => setScreen('menu')}>
          <Suspense fallback={<Loading label="Loading the office" />}><GameCanvas /></Suspense>
        </ErrorBoundary>
      </div>
      <header className="hud"><div><b>Explore the office</b><small>Choose where to walk</small></div>
        <div className="hud-btns"><button className={'btn ghost' + (explore.free ? ' on' : '')} onClick={() => setFreeCam(!explore.free)}>{explore.free ? 'Cinematic camera' : 'Free camera'}</button><button className="btn ghost" onClick={() => setScreen('menu')}>Main menu</button></div>
      </header>
      <nav className="locations" aria-label="Locations">
        {LOCATIONS.map((l) => <button key={l.id} className={'chip' + (explore.loc === l.id ? ' on' : '')} disabled={explore.moving} onClick={() => goTo(l.id)}>{l.name}</button>)}
      </nav>
    </div>
  );
}

import { lazy, Suspense } from 'react';
import { useGame } from './store/gameStore.js';
import ErrorBoundary from './components/ui/ErrorBoundary.jsx';
import MainMenu from './components/screens/MainMenu.jsx';
import ChaptersScreen from './components/screens/ChaptersScreen.jsx';
import SettingsScreen from './components/screens/SettingsScreen.jsx';
import SavesScreen from './components/screens/SavesScreen.jsx';
import Loading from './components/ui/Loading.jsx';

// The 3D parts are loaded only when needed so the menu appears instantly.
const GameScreen = lazy(() => import('./components/screens/GameScreen.jsx'));
const ExploreScreen = lazy(() => import('./components/screens/ExploreScreen.jsx'));
const StudioScreen = lazy(() => import('./components/screens/StudioScreen.jsx'));

const webglOk = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();

export default function App() {
  const screen = useGame((s) => s.screen);
  const setScreen = useGame((s) => s.setScreen);
  const needs3D = ['game', 'explore', 'customize'].includes(screen);
  if (needs3D && !webglOk) {
    return (<div className="fatal"><h2>3D graphics are not available</h2><p>Your browser or device has WebGL turned off. Try a current desktop version of Chrome, Edge or Firefox, and make sure hardware acceleration is on.</p><button className="btn" onClick={() => setScreen('menu')}>Back to menu</button></div>);
  }
  return (
    <ErrorBoundary message="The game hit an error. Your saves are safe in this browser." onReset={() => setScreen('menu')}>
      <Suspense fallback={<Loading label="Loading scene" />}>
        {screen === 'menu' && <MainMenu />}
        {screen === 'chapters' && <ChaptersScreen />}
        {screen === 'settings' && <SettingsScreen onBack={() => setScreen('menu')} />}
        {screen === 'saves' && <SavesScreen mode="load" onBack={() => setScreen('menu')} />}
        {screen === 'customize' && <StudioScreen />}
        {screen === 'game' && <GameScreen />}
        {screen === 'explore' && <ExploreScreen />}
      </Suspense>
    </ErrorBoundary>
  );
}

import { useState } from 'react';
import { useGame } from '../../store/gameStore.js';
import { latestSave, wipeEverything } from '../../systems/save.js';

export default function MainMenu() {
  const { setScreen, newGame, continueGame, startExplore } = useGame();
  const [confirmNew, setConfirmNew] = useState(false);
  const last = latestSave();
  const start = () => { if (last && !confirmNew) { setConfirmNew(true); return; } newGame('ch1'); };
  return (
    <main className="menu">
      <div className="menu-bg" aria-hidden><span className="beam" /><span className="bokeh b1" /><span className="bokeh b2" /><span className="bokeh b3" /></div>
      <section className="menu-main">
        <h1 className="title">After Hours</h1>
        <p className="tagline">Every office has secrets. Some begin after working hours.</p>
        <nav className="menu-list" aria-label="Main menu">
          {last && <button onClick={() => continueGame()}><b>Continue</b><small>{last.data.chapterTitle}</small></button>}
          <button onClick={start}><b>New game</b>{confirmNew && <small className="warn">Starts over. Your saves stay. Click again to confirm.</small>}</button>
          <button onClick={() => setScreen('saves')}>Load game</button>
          <button onClick={() => setScreen('customize')}>Character studio</button>
          <button onClick={() => setScreen('chapters')}>Chapters</button>
          <button onClick={startExplore}>Explore the office</button>
          <button onClick={() => setScreen('settings')}>Settings</button>
        </nav>
      </section>
      <footer className="menu-foot">
        <span>All characters are fictional adults. Romance in this game is always consensual.</span>
        <span>Prototype build 0.1: character models are placeholders. <button className="link" onClick={() => { if (confirm('Delete every save, character and setting stored by this game in this browser?')) { wipeEverything(); location.reload(); } }}>Erase all game data</button></span>
      </footer>
    </main>
  );
}

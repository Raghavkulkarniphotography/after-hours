import { Suspense, lazy } from 'react';
import { useGame } from './store.js';
const Studio = lazy(() => import('./components/Studio.jsx'));
const StoryScene = lazy(() => import('./components/StoryScene.jsx'));
const NAMES = { ceo: 'You', s1: null, s2: null, narrator: '' };
const STATS = ['trust', 'attraction', 'chemistry', 'respect', 'jealousy', 'emotional'];
const PAIRS = { ceo_s1: ['ceo', 's1'], ceo_s2: ['ceo', 's2'], s1_s2: ['s1', 's2'] };
function Menu() {
  const { go, newGame, game } = useGame();
  return (<div className="menu"><div className="glow" /><h1>AFTER HOURS</h1><p className="tag">Every office has secrets. Some begin after working hours.</p>
    <nav>{game && <button onClick={() => go('story')}>Continue</button>}<button onClick={() => { if (!game || confirm('Start over? Current story progress will be replaced.')) newGame(); }}>New Game</button>
      <button onClick={() => go('collection')}>Character Studio</button><button onClick={() => go('collection')}>My Collection</button><button onClick={() => go('settings')}>Settings</button></nav>
    <small>18+ · All characters are fictional adults</small></div>);
}
function Collection() {
  const { characters, editChar, dupChar, delChar, go } = useGame();
  return (<div className="page"><h2>My Collection</h2><div className="cards">{characters.map(c => (<div className="card" key={c.id}>
    <i style={{ background: c.outfit, borderColor: c.skin }} /><b>{c.name || 'Unnamed'}</b><span>{{ ceo: 'The CEO', s1: 'Existing Secretary', s2: 'New Secretary', extra: 'Custom' }[c.role]} · {c.age}</span>
    <div className="row"><button onClick={() => editChar(c.id)}>Edit</button><button onClick={() => dupChar(c.id)}>Duplicate</button>{c.role === 'extra' && <button className="danger" onClick={() => delChar(c.id)}>Delete</button>}</div></div>))}</div>
    <button onClick={() => go('menu')}>Back</button></div>);
}
function Settings() {
  const { settings, setSetting, clearSave, go, game } = useGame();
  return (<div className="page"><h2>Settings</h2><label className="chk"><input type="checkbox" checked={settings.shadows} onChange={e => setSetting('shadows', e.target.checked)} /> Real-time shadows (turn off for speed)</label>
    <button className="danger" disabled={!game} onClick={() => confirm('Delete saved story progress?') && clearSave()}>Delete story save</button><button onClick={() => go('menu')}>Back</button></div>);
}
function Story() {
  const { game, currentNode, choose, advance, go, characters } = useGame(), n = currentNode();
  const nm = r => r === 'narrator' ? '' : characters.find(c => c.role === r)?.name;
  return (<div className="story"><Suspense fallback={<div className="load">Loading scene…</div>}><StoryScene node={n} /></Suspense>
    <div className="hud"><span>Chapter {game.chapter}</span><button onClick={() => go('menu')}>Pause / Save &amp; Exit</button></div>
    <div className="rel">{Object.entries(PAIRS).map(([k, [a, b]]) => (<div key={k}><b>{nm(a)} · {nm(b)}</b>{STATS.map(s => <div className="bar" key={s} title={s}><em>{s}</em><u style={{ width: game.rel[k][s] * 10 + '%' }} /></div>)}</div>))}</div>
    {n ? (<div className="dialogue"><div className="who">{nm(n.speaker)}</div><p>{n.text}</p>
      <div className="choices">{n.choices ? n.choices.filter(c => !c.if || game.flags[c.if]).map((c, i) => <button key={i} onClick={() => choose(i)}>{c.text}</button>) : <button onClick={advance}>Continue ▸</button>}</div></div>)
      : (<div className="dialogue"><div className="who">End of Chapter 1</div><p>{game.flags.hired ? 'You hired her. Tomorrow, everything changes.' : 'You passed on the candidate. The office goes on — for now.'} Chapters 2–5 are not yet written.</p><button onClick={() => go('menu')}>Main Menu</button></div>)}</div>);
}
export default function App() {
  const screen = useGame(s => s.screen);
  return (<Suspense fallback={<div className="load">Loading…</div>}>{{ menu: <Menu />, collection: <Collection />, settings: <Settings />, studio: <Studio />, story: <Story /> }[screen]}</Suspense>);
}

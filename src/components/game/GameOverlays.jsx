import { useGame } from '../../store/gameStore.js';
import { PAIRS, sparkLabel, tensionLabel, trustLabel } from '../../systems/relationships.js';
import { CHAPTERS } from '../../data/story/index.js';
import AppearanceEditor from '../customization/AppearanceEditor.jsx';
import SavesScreen from '../screens/SavesScreen.jsx';
import { SettingsPanel } from '../screens/SettingsScreen.jsx';
import { useState } from 'react';

export const SPEAKER_COLOR = { ceo: '#d6b88a', nadia: '#d99aa8', isha: '#8cc2bd', narrator: '#8d9097' };

export function Toasts() {
  const toasts = useGame((s) => s.ui.toasts);
  return <div className="toasts" aria-live="polite">{toasts.map((t) => <div key={t.id} className="toast">{t.text}</div>)}</div>;
}

const Bar = ({ label, value, hint, show }) => (
  <div className="bar"><span>{label}</span><i><u style={{ width: value + '%' }} /></i>{show && <em>{Math.round(value)}</em>}</div>
);

export function RelationshipPanel({ onClose }) {
  const rel = useGame((s) => s.game.rel); const names = useGame((s) => s.names)(); const show = useGame((s) => s.settings.showRelNumbers);
  const titles = { ceo_nadia: `You and ${names.nadia.split(' ')[0]}`, ceo_isha: `You and ${names.isha.split(' ')[0]}`, nadia_isha: `${names.nadia.split(' ')[0]} and ${names.isha.split(' ')[0]}` };
  return (
    <aside className="panel side"><header><h3>Relationships</h3><button className="btn ghost" onClick={onClose}>Close</button></header>
      {PAIRS.map((p) => { const r = rel[p]; const tension = tensionLabel(r); return (
        <section key={p} className="relcard"><h4>{titles[p]}</h4>
          <Bar label="Trust" value={r.trust} show={show} /><Bar label="Respect" value={r.respect} show={show} /><Bar label="Bond" value={r.emotional} show={show} />
          <p className="hint">{trustLabel(r.trust)} trust. {p !== 'nadia_isha' ? `Spark: ${sparkLabel(r).toLowerCase()}.` : ''} {tension ? `Tension: ${tension.toLowerCase()}.` : ''}</p>
          {show && <p className="hint dbg">Attraction {r.attraction} · Chemistry {r.chemistry} · Jealousy {r.jealousy}</p>}
        </section>); })}
    </aside>
  );
}

export function LogPanel({ onClose }) {
  const history = useGame((s) => s.game.history); const names = useGame((s) => s.names)();
  const nm = (sp) => (sp === 'narrator' ? '' : sp === 'ceo' ? 'You' : names[sp].split(' ')[0]);
  return (
    <aside className="panel side"><header><h3>Dialogue history</h3><button className="btn ghost" onClick={onClose}>Close</button></header>
      <div className="log">{history.map((h, i) => <p key={i} className={h.speaker === 'narrator' ? 'nar' : ''}>{nm(h.speaker) && <b style={{ color: SPEAKER_COLOR[h.speaker] }}>{nm(h.speaker)} </b>}{h.text}</p>)}</div>
    </aside>
  );
}

function Wardrobe({ onClose }) {
  const roster = useGame((s) => s.roster); const castMap = useGame((s) => s.castMap);
  const [role, setRole] = useState('ceo');
  const id = castMap[role]; const c = roster.find((x) => x.id === id);
  return (
    <aside className="panel side"><header><h3>Wardrobe</h3><button className="btn ghost" onClick={onClose}>Close</button></header>
      <div className="chips">{['ceo', 'nadia', 'isha'].map((r) => <button key={r} className={'chip' + (r === role ? ' on' : '')} onClick={() => setRole(r)}>{roster.find((x) => x.id === castMap[r])?.name.split(' ')[0]}</button>)}</div>
      <p className="muted small">Changes show in the scene behind this panel.</p>
      {c && <AppearanceEditor key={c.id} charId={c.id} tabs={['outfit', 'shoes', 'acc']} />}
    </aside>
  );
}

export function PauseMenu({ onResume }) {
  const { setPanel, quitToMenu, ui } = useGame();
  const panel = ui.panel; const [saveOpen, setSaveOpen] = useState(false);
  if (panel === 'wardrobe') return <Wardrobe onClose={() => setPanel(null)} />;
  return (
    <div className="pause">
      <div className="panel center">
        <h3>Paused</h3>
        {panel === 'settings' ? <><SettingsPanel /><button className="btn ghost" onClick={() => setPanel(null)}>Back</button></>
          : saveOpen ? <><SavesScreen mode="save" /><button className="btn ghost" onClick={() => setSaveOpen(false)}>Back</button></>
          : <div className="menu-list compact">
            <button onClick={onResume}>Resume</button>
            <button onClick={() => setSaveOpen(true)}>Save game</button>
            <button onClick={() => setPanel('wardrobe')}>Wardrobe</button>
            <button onClick={() => setPanel('settings')}>Settings</button>
            <button onClick={() => { if (confirm('Return to the main menu? Progress since your last save is kept in the autosave.')) quitToMenu(); }}>Main menu</button>
          </div>}
      </div>
    </div>
  );
}

export function ChapterEnd() {
  const game = useGame((s) => s.game); const { nextChapter, quitToMenu, newGame } = useGame();
  const ch = CHAPTERS.find((c) => c.id === game.chapterId); const next = CHAPTERS[CHAPTERS.indexOf(ch) + 1];
  return (
    <div className="pause"><div className="panel center wide">
      <h3>Chapter {ch.number} complete</h3>
      <p className="muted">The story will remember what you did.</p>
      <ul className="recap">{game.recaps.map((r, i) => <li key={i}>{r}</li>)}</ul>
      {next && !next.available && <p className="notice"><b>Chapter {next.number}: {next.title}</b> has not been written yet. This build contains the full interview chapter and the systems to add the rest. Your choices and relationship values are saved in the autosave, ready for it.</p>}
      <div className="row-btns">
        {next?.available && <button className="btn" onClick={nextChapter}>Next chapter</button>}
        <button className="btn ghost" onClick={() => newGame(ch.id)}>Replay chapter</button>
        <button className="btn ghost" onClick={quitToMenu}>Main menu</button>
      </div>
    </div></div>
  );
}

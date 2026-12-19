import { useGame } from '../../store/gameStore.js';

const Row = ({ label, hint, children }) => (<div className="row"><div><b>{label}</b>{hint && <small>{hint}</small>}</div><div className="row-ctl">{children}</div></div>);
const Seg = ({ value, options, onChange }) => (<div className="seg">{options.map(([v, l]) => <button key={v} className={value === v ? 'on' : ''} onClick={() => onChange(v)}>{l}</button>)}</div>);
const Toggle = ({ value, onChange }) => <button className={'toggle' + (value ? ' on' : '')} role="switch" aria-checked={value} onClick={() => onChange(!value)}><i /></button>;

export function SettingsPanel() {
  const { settings: s, setSetting } = useGame();
  return (
    <div className="settings">
      <Row label="Text speed"><Seg value={s.textSpeed} onChange={(v) => setSetting('textSpeed', v)} options={[['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast'], ['instant', 'Instant']]} /></Row>
      <Row label="Graphics quality" hint="Lower this if the game feels choppy."><Seg value={s.quality} onChange={(v) => setSetting('quality', v)} options={[['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]} /></Row>
      <Row label="Shadows"><Toggle value={s.shadows} onChange={(v) => setSetting('shadows', v)} /></Row>
      <Row label="Cinematic bars"><Toggle value={s.cinematicBars} onChange={(v) => setSetting('cinematicBars', v)} /></Row>
      <Row label="Reduce camera motion" hint="Turns off the subtle handheld drift."><Toggle value={s.reduceMotion} onChange={(v) => setSetting('reduceMotion', v)} /></Row>
      <Row label="Show relationship numbers" hint="Reveals every hidden value. Spoils the mystery."><Toggle value={s.showRelNumbers} onChange={(v) => setSetting('showRelNumbers', v)} /></Row>
      <p className="muted small">There is no audio in this build yet. Music and voice can be added as files in public/.</p>
    </div>
  );
}

export default function SettingsScreen({ onBack }) {
  return (<main className="page narrow"><header className="page-head"><button className="btn ghost" onClick={onBack}>Back</button><h2>Settings</h2></header><SettingsPanel /></main>);
}

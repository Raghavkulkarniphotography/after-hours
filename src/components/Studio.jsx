import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import Character from './Character.jsx';
import { useGame } from '../store.js';
const SL = [['height', 'Height', 0.85, 1.15], ['shoulders', 'Shoulders', 0.8, 1.3], ['waist', 'Waist', 0.75, 1.25], ['hips', 'Hips', 0.8, 1.35], ['build', 'Build', 0.8, 1.3], ['legs', 'Legs', 0.85, 1.2]];
const TR = ['confidence', 'playfulness', 'ambition', 'romantic', 'independence', 'intelligence', 'mystery'];
const OUT = ['#232a35', '#1c2430', '#4a1d2b', '#2b2f4a', '#e8e2d6', '#111111', '#6b2f3a', '#3b4a3a'];
export default function Studio() {
  const { characters, editId, updateChar, go, addChar, dupChar, delChar } = useGame();
  const c = characters.find(x => x.id === editId) || characters[0], u = p => updateChar(c.id, p);
  return (<div className="studio">
    <div className="panel left"><h2>Character Studio</h2>
      <label>Name<input value={c.name} onChange={e => u({ name: e.target.value })} /></label>
      <label>Age (18+)<input type="number" min="18" max="80" value={c.age} onChange={e => u({ age: Math.max(18, +e.target.value || 18) })} /></label>
      <label>Presentation<select value={c.gender} onChange={e => u({ gender: e.target.value })}><option value="female">Female</option><option value="male">Male</option></select></label>
      <label>Hairstyle<select value={c.hairStyle} onChange={e => u({ hairStyle: e.target.value })}>{['short', 'long', 'bun', 'bald'].map(h => <option key={h}>{h}</option>)}</select></label>
      <div className="row">{[['skin', 'Skin'], ['hair', 'Hair'], ['eyes', 'Eyes'], ['shoes', 'Shoes']].map(([k, l]) => <label key={k}>{l}<input type="color" value={c[k]} onChange={e => u({ [k]: e.target.value })} /></label>)}</div>
      <label>Outfit colour</label><div className="swatches">{OUT.map(o => <button key={o} className={c.outfit === o ? 'on' : ''} style={{ background: o }} onClick={() => u({ outfit: o })} />)}</div>
    </div>
    <div className="stage"><Canvas shadows camera={{ position: [0, 1.3, 3.6], fov: 35 }}>
      <color attach="background" args={['#101116']} /><ambientLight intensity={0.6} /><directionalLight position={[3, 4, 3]} intensity={1.4} castShadow />
      <Environment preset="studio" /><Character c={c} /><ContactShadows opacity={0.5} blur={2.5} /><OrbitControls target={[0, 1, 0]} enablePan={false} minDistance={2} maxDistance={6} /></Canvas>
      <div className="note">Placeholder model — drag to rotate. Swap in a rigged GLB via <code>src/assets.js</code>.</div></div>
    <div className="panel right"><h2>Body</h2>
      {SL.map(([k, l, mn, mx]) => <label key={k}>{l}<input type="range" min={mn} max={mx} step="0.01" value={c[k]} onChange={e => u({ [k]: +e.target.value })} /></label>)}
      <h2>Personality</h2>
      {TR.map(t => <label key={t}>{t}<input type="range" min="0" max="10" value={c.traits[t]} onChange={e => u({ traits: { ...c.traits, [t]: +e.target.value } })} /></label>)}
      <div className="row"><button onClick={() => dupChar(c.id)}>Duplicate</button><button onClick={addChar}>New</button>
        {c.role === 'extra' && <button className="danger" onClick={() => delChar(c.id)}>Delete</button>}<button className="primary" onClick={() => go('collection')}>Done</button></div>
      <p className="hint">Changes save automatically. Wardrobe is colour-based until real outfit GLBs are added.</p></div>
  </div>);
}

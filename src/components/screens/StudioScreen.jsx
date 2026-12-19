import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { useGame } from '../../store/gameStore.js';
import Humanoid from '../characters/Humanoid.jsx';
import AppearanceEditor from '../customization/AppearanceEditor.jsx';

const idle = { current: { moving: false, talking: false, listening: false, pose: 'stand', expression: 'smile', lookAround: false } };

function Preview({ appearance, view, spin }) {
  const controls = useRef();
  useEffect(() => { if (controls.current) controls.current._userMoved = false; }, [view]);
  useFrame((_, dt) => {
    const c = controls.current; if (!c) return;
    const goal = view === 'face' ? [0, 1.62 * appearance.height, 0] : [0, 0.9, 0];
    c.target.lerp({ x: goal[0], y: goal[1], z: goal[2] }, 1 - Math.exp(-dt * 5));
    if (!c._userMoved) {
      const dist = view === 'face' ? 0.9 : 3.4;
      const off = c.object.position.clone().sub(c.target); const cur = off.length();
      off.setLength(cur + (dist - cur) * Math.min(1, dt * 4));
      c.object.position.copy(c.target).add(off);
    }
    c.update();
  });
  return (<>
    <Humanoid appearance={appearance} animRef={idle} />
    <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={5} blur={2.4} far={2} />
    <OrbitControls ref={controls} enablePan={false} minDistance={0.7} maxDistance={5} autoRotate={spin} autoRotateSpeed={1.2} minPolarAngle={0.8} maxPolarAngle={1.75}
      onStart={() => { if (controls.current) controls.current._userMoved = true; }} />
  </>);
}

export default function StudioScreen() {
  const { roster, castMap, selectedCharId, selectChar, renameChar, setGender, duplicateChar, deleteChar, resetChar, assignRole, setScreen, toast } = useGame();
  const [view, setView] = useState('body'); const [spin, setSpin] = useState(true);
  const char = roster.find((c) => c.id === selectedCharId) || roster[0];
  const roleOf = (id) => Object.entries(castMap).find(([, v]) => v === id)?.[0];
  const roleName = { ceo: 'CEO (you)', nadia: 'Existing secretary', isha: 'New secretary' };
  const eligible = char.appearance.gender === 'm' ? ['ceo'] : ['nadia', 'isha'];
  return (
    <main className="studio">
      <aside className="studio-left">
        <button className="btn ghost" onClick={() => setScreen('menu')}>Back</button>
        <h2>Character studio</h2>
        <ul className="roster">
          {roster.map((c) => (
            <li key={c.id}><button className={c.id === char.id ? 'on' : ''} onClick={() => selectChar(c.id)}><b>{c.name}</b><small>{roleOf(c.id) ? roleName[roleOf(c.id)] : 'Saved character'}</small></button></li>
          ))}
        </ul>
        <p className="muted small">Changes save automatically in this browser.</p>
      </aside>
      <section className="studio-stage">
        <Canvas shadows dpr={[1, 1.5]} camera={{ fov: 32, position: [0, 1.3, 3.4] }}>
          <color attach="background" args={['#14161a']} />
          <hemisphereLight args={['#dfe8f4', '#2a2620', 1.0]} />
          <directionalLight position={[2.5, 4, 3]} intensity={1.6} castShadow color="#fff1dd" />
          <directionalLight position={[-3, 2, -2]} intensity={0.7} color="#9fb6c9" />
          <Preview appearance={char.appearance} view={view} spin={spin} />
        </Canvas>
        <div className="stage-bar">
          <button className={'chip' + (view === 'body' ? ' on' : '')} onClick={() => setView('body')}>Full body</button>
          <button className={'chip' + (view === 'face' ? ' on' : '')} onClick={() => setView('face')}>Face</button>
          <button className={'chip' + (spin ? ' on' : '')} onClick={() => setSpin(!spin)}>Auto-rotate</button>
          <span className="muted small">Drag to rotate, scroll to zoom. Placeholder model, see README for real GLB characters.</span>
        </div>
      </section>
      <aside className="studio-right">
        <div className="who">
          <input aria-label="Character name" value={char.name} onChange={(e) => renameChar(char.id, e.target.value)} />
          <div className="seg"><button className={char.appearance.gender === 'm' ? 'on' : ''} onClick={() => setGender(char.id, 'm')}>Male body</button><button className={char.appearance.gender === 'f' ? 'on' : ''} onClick={() => setGender(char.id, 'f')}>Female body</button></div>
          <div className="who-actions">
            <button className="btn ghost" onClick={() => duplicateChar(char.id)}>Duplicate</button>
            {char.locked ? <button className="btn ghost" onClick={() => { if (confirm('Reset this character to its original look?')) resetChar(char.id); }}>Reset</button>
              : <button className="btn ghost" onClick={() => { if (confirm('Delete this character?') && !deleteChar(char.id)) toast('This character is used in the story. Assign another one first.'); }}>Delete</button>}
          </div>
          {!roleOf(char.id) && <div className="assign"><small>Use in story as:</small>{eligible.map((r) => <button key={r} className="chip" onClick={() => { assignRole(r, char.id); toast(`${char.name} now plays the ${roleName[r].toLowerCase()}.`); }}>{roleName[r]}</button>)}</div>}
        </div>
        <AppearanceEditor key={char.id + char.appearance.gender} charId={char.id} />
      </aside>
    </main>
  );
}

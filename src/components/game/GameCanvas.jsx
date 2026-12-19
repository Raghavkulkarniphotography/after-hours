import { Suspense, useCallback, useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useGame } from '../../store/gameStore.js';
import { getNode } from '../../systems/story.js';
import { resolveText } from '../../systems/story.js';
import { MARKS, LOCATIONS } from '../../data/office.js';
import Office from './Office.jsx';
import Actor from '../characters/Actor.jsx';
import CameraRig from './CameraRig.jsx';

const DPR = { low: [1, 1], medium: [1, 1.5], high: [1, 2] };

function toTarget(entry) {
  if (!entry) return null;
  const m = MARKS[entry.mark]; if (!m) return null;
  return { pos: m.pos, rot: m.rot, pose: entry.pose || 'stand', via: entry.via, spawn: entry.spawn, hideOnArrive: entry.hideOnArrive };
}

function Scene({ registry }) {
  const game = useGame((s) => s.game); const roster = useGame((s) => s.roster); const castMap = useGame((s) => s.castMap);
  const mode = useGame((s) => s.mode); const explore = useGame((s) => s.explore); const typing = useGame((s) => s.ui.typing);
  const settings = useGame((s) => s.settings);
  const setExploreMoving = useGame((s) => s.setExploreMoving);

  const char = (role) => roster.find((c) => c.id === castMap[role]) || roster[0];
  let targets = {}; let shot = 'establish'; let speaker = null; let exprs = {};

  if (mode === 'explore') {
    const loc = LOCATIONS.find((l) => l.id === explore.loc) || LOCATIONS[LOCATIONS.length - 1];
    // route around walls: door -> hall -> hall -> door -> destination
    const from = LOCATIONS.find((l) => l.id === explore.from);
    const via = from && from.id !== loc.id ? [from.door, from.hall, loc.hall, loc.door] : [];
    targets = {
      ceo: { pos: loc.pos, rot: loc.rot, pose: loc.pose, via },
      nadia: toTarget({ mark: 'nadiaDesk', pose: 'sit' }),
      isha: toTarget({ mark: 'ishaDesk', pose: 'sit' }),
    };
    shot = `loc:${loc.id}`;
  } else if (game) {
    const node = getNode(game.chapterId, game.nodeId);
    for (const role of ['ceo', 'nadia', 'isha']) targets[role] = toTarget(game.stage[role]);
    shot = node?.cam || 'wide:cabin';
    speaker = game.echo ? 'ceo' : node?.speaker;
    if (!game.echo && node) {
      const e = resolveText(node.exp, game);
      if (speaker && e) exprs[speaker] = e;
      Object.assign(exprs, node.expr || {});
    } else if (game.echo) exprs.ceo = 'neutral';
    if (game.echo?.kind === 'narr') speaker = 'narrator';
  }
  const anyoneTalking = speaker && speaker !== 'narrator';

  return (
    <>
      {['ceo', 'nadia', 'isha'].map((role) => {
        const t = targets[role]; if (!t) return null; const c = char(role);
        return (
          <Actor key={role} id={role} slot={c.id} appearance={c.appearance} target={t}
            talking={typing && speaker === role} listening={anyoneTalking && speaker !== role && mode === 'story'}
            expression={exprs[role] || 'neutral'} lookAround={mode === 'explore' && role !== 'ceo' ? false : false}
            registry={registry}
            onMovingChange={role === 'ceo' && mode === 'explore' ? (_, m) => setExploreMoving(m) : undefined} />
        );
      })}
      <CameraRig shot={shot} follow={mode === 'explore' && explore.moving ? 'ceo' : null} registry={registry}
        enabled={!(mode === 'explore' && explore.free)} reduceMotion={settings.reduceMotion} />
      {mode === 'explore' && explore.free && <OrbitControls makeDefault target={[0, 1, 0]} maxPolarAngle={Math.PI / 2.05} minDistance={2} maxDistance={30} />}
    </>
  );
}

export default function GameCanvas() {
  const settings = useGame((s) => s.settings);
  const registry = useRef({});
  const shadows = settings.shadows && settings.quality !== 'low';
  return (
    <Canvas shadows={shadows} dpr={DPR[settings.quality] || DPR.medium} camera={{ fov: 40, position: [0, 17, 15], near: 0.1, far: 80 }}
      gl={{ antialias: settings.quality !== 'low', powerPreference: 'high-performance' }}>
      <color attach="background" args={['#0c0d10']} />
      <fog attach="fog" args={['#0c0d10', 28, 60]} />
      <hemisphereLight args={['#c9d6e6', '#2a2620', 0.9]} />
      <directionalLight position={[-6, 14, 7]} intensity={1.1} color="#fff1dd" castShadow={shadows}
        shadow-mapSize={[settings.quality === 'high' ? 2048 : 1024, settings.quality === 'high' ? 2048 : 1024]}
        shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-camera-near={1} shadow-camera-far={40} shadow-bias={-0.0004} />
      {[[-8, 2.7, -4.75, '#ffe2bd'], [1, 2.7, -4.75, '#dbe8ff'], [8.5, 2.7, -4.75, '#ffd7a8'], [-9, 2.7, 4.75, '#e8eef8'], [-2, 2.7, 4.75, '#e8eef8'], [7, 2.7, 4.75, '#eef2ff'], [0, 2.7, 0, '#f4f4ff']].map(([x, y, z, c], i) => (
        <pointLight key={i} position={[x, y, z]} intensity={9} distance={9} decay={1.6} color={c} />
      ))}
      <Suspense fallback={null}>
        <Office />
        <Scene registry={registry} />
      </Suspense>
    </Canvas>
  );
}

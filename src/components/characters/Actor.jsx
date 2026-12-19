import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import Humanoid from './Humanoid.jsx';
import ErrorBoundary from '../ui/ErrorBoundary.jsx';

const BASE = import.meta.env.BASE_URL || './';
const modelUrl = (slot) => `${BASE}models/${slot}.glb`;

// ---- is there a GLB for this character slot? (cached; a missing file simply means "use the placeholder") ----
const availability = new Map();
function checkModel(slot) {
  if (!availability.has(slot)) {
    availability.set(slot, fetch(modelUrl(slot), { method: 'HEAD' })
      .then((r) => r.ok && !(r.headers.get('content-type') || '').includes('text/html'))
      .catch(() => false));
  }
  return availability.get(slot);
}
function useModelAvailable(slot) {
  const [ok, setOk] = useState(false);
  useEffect(() => { let alive = true; checkModel(slot).then((v) => alive && setOk(v)); return () => { alive = false; }; }, [slot]);
  return ok;
}

// ---- GLB character (used only when public/models/<id>.glb exists) ----
function GLBHumanoid({ slot, appearance: a, animRef }) {
  const gltf = useGLTF(modelUrl(slot));
  const scene = useMemo(() => {
    const s = cloneSkinned(gltf.scene);
    s.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true; o.receiveShadow = true;
      o.material = o.material.clone();
      const n = (o.material.name || o.name || '').toLowerCase();
      if (n.includes('skin')) o.material.color.set(a.skin);
      else if (n.includes('hair')) o.material.color.set(a.hairColor);
      else if (n.includes('eye')) o.material.color.set(a.eyeColor);
    });
    return s;
  }, [gltf, a.skin, a.hairColor, a.eyeColor]);
  const group = useRef();
  const { actions, names } = useAnimations(gltf.animations, group);
  const current = useRef(null);
  const pick = (kw) => names.find((n) => n.toLowerCase().includes(kw));
  useFrame(() => {
    const an = animRef.current;
    const want = an.pose === 'sit' ? pick('sit') : an.moving ? pick('walk') : an.talking ? pick('talk') : null;
    const name = want || pick('idle') || names[0];
    if (name && name !== current.current) {
      actions[name]?.reset().fadeIn(0.25).play();
      if (current.current) actions[current.current]?.fadeOut(0.25);
      current.current = name;
    }
  });
  return <group ref={group} scale={a.height}><primitive object={scene} /></group>;
}

function CharacterBody({ slot, appearance, animRef }) {
  const hasGLB = useModelAvailable(slot);
  const placeholder = <Humanoid appearance={appearance} animRef={animRef} />;
  if (!hasGLB) return placeholder;
  return (
    <ErrorBoundary fallback={placeholder}>
      <Suspense fallback={placeholder}>
        <GLBHumanoid slot={slot} appearance={appearance} animRef={animRef} />
      </Suspense>
    </ErrorBoundary>
  );
}

const angleDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

// ---- an Actor walks to its target, then idles / sits / talks / listens ----
export default function Actor({ id, slot, appearance, target, talking, listening, expression, lookAround, registry, onMovingChange }) {
  const group = useRef();
  const animRef = useRef({ moving: false, talking: false, listening: false, pose: 'stand', expression: 'neutral', lookAround: false });
  const st = useRef({ init: false, queue: [], hide: false, moving: false, rot: 0 });
  const key = JSON.stringify(target);

  useEffect(() => {
    const g = group.current; if (!g) return;
    registry.current[id] = { group: g, animRef, height: appearance.height };
    return () => { delete registry.current[id]; };
  }, [id, registry, appearance.height]);

  useLayoutEffect(() => {
    const g = group.current; const s = st.current; const t = target;
    const first = !s.init; s.init = true;
    const dest = new THREE.Vector3(...t.pos);
    const via = (t.via || []).map((v) => new THREE.Vector3(...v));
    if (first) {
      g.position.copy(t.spawn ? new THREE.Vector3(...t.spawn) : dest); g.rotation.y = t.rot;
      s.queue = t.spawn ? [...via, dest] : [];
    } else {
      if (t.spawn) g.position.set(t.spawn[0], 0, t.spawn[2]);
      s.queue = [...via, dest];
    }
    s.hide = !!t.hideOnArrive;
    g.visible = !(first && s.hide && !s.queue.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useFrame((_, dt) => {
    const g = group.current; if (!g) return; const s = st.current; const an = animRef.current;
    dt = Math.min(dt, 0.05);
    let moving = false;
    if (s.queue.length) {
      const tgt = s.queue[0];
      const dx = tgt.x - g.position.x, dz = tgt.z - g.position.z; const dist = Math.hypot(dx, dz);
      const step = 1.45 * dt;
      if (dist <= step + 0.01) { g.position.set(tgt.x, 0, tgt.z); s.queue.shift(); }
      else { g.position.x += (dx / dist) * step; g.position.z += (dz / dist) * step; const want = Math.atan2(dx, dz); g.rotation.y += angleDiff(g.rotation.y, want) * Math.min(1, dt * 9); }
      moving = true;
    } else {
      g.rotation.y += angleDiff(g.rotation.y, target.rot) * Math.min(1, dt * 4);
      if (s.hide && g.visible) g.visible = false;
    }
    if (moving !== s.moving) { s.moving = moving; onMovingChange?.(id, moving); }
    an.moving = moving; an.pose = moving ? 'stand' : target.pose || 'stand';
    an.talking = !!talking && !moving; an.listening = !!listening && !moving; an.expression = expression || 'neutral'; an.lookAround = !!lookAround && !moving;
  });

  return <group ref={group}><CharacterBody slot={slot} appearance={appearance} animRef={animRef} /></group>;
}

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { resolveShot, followShot } from './shots.js';

// Smoothly flies the camera to the requested shot. `shot` is a name like "close:isha" or "wide:cabin".
export default function CameraRig({ shot, follow, registry, enabled = true, reduceMotion }) {
  const { camera } = useThree();
  const cur = useRef({ init: false, pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 40 });
  useFrame((state, dt) => {
    if (!enabled) { cur.current.init = false; return; }
    dt = Math.min(dt, 0.05);
    const s = follow ? followShot(registry, follow) : resolveShot(shot, registry, cur.current.pos);
    const c = cur.current;
    if (!c.init) { c.pos.copy(s.pos); c.look.copy(s.look); c.fov = s.fov; c.init = true; }
    const k = 1 - Math.exp(-dt * 2.4);
    c.pos.lerp(s.pos, k); c.look.lerp(s.look, 1 - Math.exp(-dt * 3.2)); c.fov += (s.fov - c.fov) * k;
    camera.position.copy(c.pos);
    if (!reduceMotion) { const t = state.clock.elapsedTime; camera.position.x += Math.sin(t * 0.5) * 0.018; camera.position.y += Math.sin(t * 0.7) * 0.012; camera.position.z += Math.cos(t * 0.4) * 0.018; }
    camera.lookAt(c.look);
    if (Math.abs(camera.fov - c.fov) > 0.01) { camera.fov = c.fov; camera.updateProjectionMatrix(); }
  });
  return null;
}

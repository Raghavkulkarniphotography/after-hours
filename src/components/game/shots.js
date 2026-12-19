import * as THREE from 'three';
import { SHOTS } from '../../data/office.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

function info(reg, id) {
  const r = reg.current[id]; if (!r || !r.group.visible) return null;
  const g = r.group; const sit = r.animRef.current.pose === 'sit';
  const rot = g.rotation.y;
  return { head: V(g.position.x, (sit ? 1.25 : 1.66) * r.height, g.position.z), dir: V(Math.sin(rot), 0, Math.cos(rot)) };
}
const rightOf = (d) => V(-d.z, 0, d.x);
const stat = (name) => { const s = SHOTS[name]; return s && { pos: V(...s.pos), look: V(...s.look), fov: s.fov }; };

// Turns a shot name into a camera position / look-at / fov. Character shots follow the characters as they move.
export function resolveShot(name, reg, camPos) {
  const fallback = () => stat('wide:cabin');
  if (!name) return fallback();
  const s = stat(name); if (s) return s;
  const [kind, arg = ''] = name.split(':');
  if (kind === 'close') {
    const c = info(reg, arg); if (!c) return fallback();
    return { pos: c.head.clone().addScaledVector(c.dir, 1.15).addScaledVector(rightOf(c.dir), 0.3).add(V(0, 0.03, 0)), look: c.head.clone().add(V(0, -0.015, 0)), fov: 30 };
  }
  if (kind === 'ots') {
    const [a, b] = arg.split('>'); const A = info(reg, a), B = info(reg, b); if (!A || !B) return fallback();
    const dir = B.head.clone().sub(A.head).setY(0).normalize();
    return { pos: A.head.clone().addScaledVector(dir, -0.8).addScaledVector(rightOf(dir), 0.36).add(V(0, 0.1, 0)), look: B.head.clone().add(V(0, -0.02, 0)).addScaledVector(rightOf(dir), -0.04), fov: 34 };
  }
  if (kind === 'two') {
    const [a, b] = arg.split(','); const A = info(reg, a), B = info(reg, b); if (!A || !B) return fallback();
    const mid = A.head.clone().add(B.head).multiplyScalar(0.5);
    const d = B.head.clone().sub(A.head).setY(0); const dist = d.length(); d.normalize();
    let perp = rightOf(d); if (camPos && perp.dot(camPos.clone().sub(mid)) < 0) perp.negate();
    const back = Math.max(2.0, dist + 1.3);
    return { pos: mid.clone().addScaledVector(perp, back).add(V(0, 0.18, 0)), look: mid.clone().add(V(0, -0.12, 0)), fov: 40 };
  }
  return fallback();
}

export function followShot(reg, id) {
  const c = info(reg, id); if (!c) return stat('officeWide');
  const p = c.head.clone();
  return { pos: V(p.x, 5.6, p.z + 5.2), look: V(p.x, 0.9, p.z), fov: 45 };
}

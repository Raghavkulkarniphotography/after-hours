import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
const Box = ({ p, s, c = '#3a3d45', r = 0.6, m = 0, o = 1 }) => <mesh position={p} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} roughness={r} metalness={m} transparent={o < 1} opacity={o} /></mesh>;
const Desk = ({ p }) => (<group position={p}><Box p={[0, 0.74, 0]} s={[1.6, 0.05, 0.8]} c="#5b4636" /><Box p={[0, 0.37, 0]} s={[1.5, 0.7, 0.7]} c="#2a2c31" /><Box p={[0, 1.05, -0.2]} s={[0.55, 0.32, 0.03]} c="#111" m={0.6} /></group>);
// Placeholder office built from real 3D geometry: reception, CEO cabin, 2 workstations, meeting room, lounge, pantry, corridor.
export function Office() {
  return (<group>
    <Box p={[0, -0.05, -2]} s={[22, 0.1, 18]} c="#25262b" r={0.3} m={0.1} />
    <Box p={[0, 2, -9]} s={[22, 4, 0.1]} c="#7fa3c0" o={0.35} r={0.1} />
    {[...Array(9)].map((_, i) => <Box key={i} p={[-9 + i * 2.2, 1.5 + (i % 3) * 0.8, -14]} s={[1.4, 4 + (i % 4), 1]} c="#1b2433" />)}
    <Box p={[-11, 2, -2]} s={[0.1, 4, 18]} c="#2d2f36" /><Box p={[11, 2, -2]} s={[0.1, 4, 18]} c="#2d2f36" />
    <Desk p={[-1.4, 0, -1.6]} /><Desk p={[0, 0, -1.6]} /><Desk p={[1.4, 0, -1.6]} />
    <Box p={[-6, 0.5, -1]} s={[2.4, 1, 0.8]} c="#4a1d2b" /> {/* reception */}
    <Box p={[6, 0.4, -4]} s={[3, 0.08, 1.4]} c="#6b5a48" /> {/* meeting table */}
    <Box p={[8.5, 0.25, 1]} s={[2.2, 0.5, 0.9]} c="#5a3a4a" /> {/* lounge sofa */}
    <Box p={[-8.5, 0.5, -6]} s={[2.5, 1, 0.7]} c="#d8d2c5" r={0.3} /> {/* pantry */}
    <Box p={[-3.2, 1.5, -2]} s={[0.05, 3, 4]} c="#bcd4e6" o={0.25} r={0.05} /> {/* glass cabin partition */}
    <Box p={[0, 2.5, -8.9]} s={[18, 0.04, 0.04]} c="#d9c7a0" m={0.9} />
  </group>);
}
const CAMS = {
  wide: [[0, 3, 8], [0, 1.2, 0]], group: [[0, 1.8, 4.6], [0, 1.4, 0]], ceo: [[-1.3, 1.7, 2.3], [-1.4, 1.5, 0]],
  s1: [[0.1, 1.7, 2.3], [0, 1.5, 0]], s2: [[1.5, 1.7, 2.5], [1.4, 1.5, 0]], studio: [[0, 1.3, 3.6], [0, 1, 0]],
};
export function CamRig({ cam }) {
  const { camera } = useThree(); const look = useRef(new THREE.Vector3(0, 1.3, 0));
  useFrame((_, d) => { const [p, t] = CAMS[cam] || CAMS.wide, k = 1 - Math.exp(-3 * d);
    camera.position.lerp(new THREE.Vector3(...p), k); look.current.lerp(new THREE.Vector3(...t), k); camera.lookAt(look.current); });
  return null;
}

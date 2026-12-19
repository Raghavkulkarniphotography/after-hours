import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
// PLACEHOLDER procedural figure. Sliders drive real geometry scale. Replace via src/assets.js with a rigged GLB.
export default function Character({ c, speaking = false, pos = [0, 0, 0], rot = 0 }) {
  const g = useRef(), mouth = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    g.current.position.y = pos[1] + Math.sin(t * 1.6) * 0.005;
    g.current.rotation.y = rot + (speaking ? Math.sin(t * 2.2) * 0.07 : 0);
    mouth.current.scale.y = speaking ? 0.4 + Math.abs(Math.sin(t * 9)) : 0.3;
  });
  const b = c.build, male = c.gender === 'male', L = 0.85 * c.legs;
  const sw = 0.2 * c.shoulders * (male ? 1.12 : 0.95) * b, W = 0.13 * c.waist * b, H = 0.15 * c.hips * b;
  const skin = <meshStandardMaterial color={c.skin} roughness={0.55} />, cloth = <meshStandardMaterial color={c.outfit} roughness={0.7} />;
  const hair = <meshStandardMaterial color={c.hair} roughness={0.4} />;
  return (
    <group ref={g} position={pos} rotation={[0, rot, 0]} scale={c.height}>
      {[-1, 1].map(s => (<group key={s}>
        <mesh position={[s * H * 0.5, L / 2 + 0.07, 0]} castShadow><cylinderGeometry args={[0.065 * b, 0.05 * b, L, 16]} />{cloth}</mesh>
        <mesh position={[s * H * 0.5, 0.04, 0.03]} castShadow><boxGeometry args={[0.09, 0.07, 0.22]} /><meshStandardMaterial color={c.shoes} /></mesh>
        <mesh position={[s * (sw + 0.05), L + 0.42, 0]} castShadow><cylinderGeometry args={[0.04 * b, 0.035 * b, 0.6, 12]} />{cloth}</mesh>
      </group>))}
      <mesh position={[0, L + 0.07, 0]} castShadow><cylinderGeometry args={[W + 0.01, H, 0.2, 20]} />{cloth}</mesh>
      <mesh position={[0, L + 0.43, 0]} castShadow><cylinderGeometry args={[sw, W, 0.52, 20]} />{cloth}</mesh>
      <mesh position={[0, L + 0.74, 0]}><cylinderGeometry args={[0.045, 0.05, 0.1, 12]} />{skin}</mesh>
      <group position={[0, L + 0.89, 0]}>
        <mesh scale={[0.9, 1.1, 1]} castShadow><sphereGeometry args={[0.1, 24, 24]} />{skin}</mesh>
        {[-1, 1].map(s => <mesh key={s} position={[s * 0.035, 0.015, 0.088]}><sphereGeometry args={[0.012, 8, 8]} /><meshStandardMaterial color={c.eyes} /></mesh>)}
        <mesh ref={mouth} position={[0, -0.045, 0.092]}><boxGeometry args={[0.04, 0.012, 0.01]} /><meshStandardMaterial color="#7a2e3a" /></mesh>
        {c.hairStyle !== 'bald' && <mesh position={[0, 0.03, -0.012]} scale={[1, 0.9, 1.02]}><sphereGeometry args={[0.108, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />{hair}</mesh>}
        {c.hairStyle === 'long' && <mesh position={[0, -0.1, -0.06]}><boxGeometry args={[0.2, 0.3, 0.07]} />{hair}</mesh>}
        {c.hairStyle === 'bun' && <mesh position={[0, 0.14, -0.04]}><sphereGeometry args={[0.05, 12, 12]} />{hair}</mesh>}
      </group>
    </group>
  );
}

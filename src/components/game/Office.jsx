import { memo } from 'react';
import { DOOR_GAPS_NORTH } from '../../data/office.js';

const H = 3.2;
const Box = ({ p = [0, 0, 0], s = [1, 1, 1], c = '#888', r = 0.7, m = 0, e, ei = 1, rot, cast = true, opacity }) => (
  <mesh position={p} rotation={rot} castShadow={cast && opacity === undefined} receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e || '#000000'} emissiveIntensity={e ? ei : 0} transparent={opacity !== undefined} opacity={opacity ?? 1} />
  </mesh>
);
const Cyl = ({ p, r = 0.1, h = 1, c = '#888', rough = 0.6, m = 0, seg = 16 }) => (
  <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r, r, h, seg]} /><meshStandardMaterial color={c} roughness={rough} metalness={m} /></mesh>
);

// wall along X at depth z, from x0..x1 with door gaps
function WallX({ z, x0, x1, gaps = [], glass, c = '#2d3036', t = 0.14 }) {
  const cuts = [x0, ...gaps.flat(), x1]; const out = [];
  for (let i = 0; i < cuts.length; i += 2) {
    const a = cuts[i], b = cuts[i + 1]; if (b - a < 0.01) continue;
    out.push(glass ? <Box key={'g' + i} p={[(a + b) / 2, H / 2, z]} s={[b - a, H, 0.04]} c="#9fb6c9" opacity={0.18} r={0.1} />
      : <Box key={'w' + i} p={[(a + b) / 2, H / 2, z]} s={[b - a, H, t]} c={c} r={0.85} />);
  }
  gaps.forEach(([a, b], i) => out.push(<Box key={'l' + i} p={[(a + b) / 2, H - 0.45, z]} s={[b - a, 0.9, t]} c={c} r={0.85} />));
  return <>{out}</>;
}
function WallZ({ x, z0, z1, glass, c = '#2d3036', t = 0.14 }) {
  return glass ? <Box p={[x, H / 2, (z0 + z1) / 2]} s={[0.04, H, z1 - z0]} c="#9fb6c9" opacity={0.18} r={0.1} />
    : <Box p={[x, H / 2, (z0 + z1) / 2]} s={[t, H, z1 - z0]} c={c} r={0.85} />;
}

const Desk = ({ p, rot = 0, w = 1.8, d = 0.85, c = '#8b6b4a', legs = '#1b1d22' }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0.74, 0]} s={[w, 0.05, d]} c={c} r={0.45} />
    <Box p={[-w / 2 + 0.05, 0.37, 0]} s={[0.05, 0.74, d - 0.1]} c={legs} r={0.5} />
    <Box p={[w / 2 - 0.05, 0.37, 0]} s={[0.05, 0.74, d - 0.1]} c={legs} r={0.5} />
    <Box p={[0, 0.5, -d / 2 + 0.03]} s={[w - 0.1, 0.4, 0.03]} c={legs} r={0.5} />
  </group>
);
const Chair = ({ p, rot = 0, c = '#22252b' }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0.46, 0]} s={[0.5, 0.07, 0.5]} c={c} r={0.8} />
    <Box p={[0, 0.78, -0.24]} s={[0.48, 0.55, 0.06]} c={c} r={0.8} />
    <Cyl p={[0, 0.23, 0]} r={0.035} h={0.46} c="#9a9ca2" m={0.8} />
    <Cyl p={[0, 0.03, 0]} r={0.26} h={0.04} c="#15171b" m={0.4} seg={5} />
  </group>
);
const Monitor = ({ p, rot = 0 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0.3, 0]} s={[0.56, 0.33, 0.03]} c="#0e0f12" r={0.3} />
    <Box p={[0, 0.3, 0.017]} s={[0.52, 0.29, 0.004]} c="#1d2b3a" e="#4a7aa8" ei={0.55} r={0.2} cast={false} />
    <Box p={[0, 0.1, -0.03]} s={[0.05, 0.2, 0.04]} c="#2a2c30" />
    <Box p={[0, 0.005, 0]} s={[0.24, 0.01, 0.16]} c="#2a2c30" />
  </group>
);
const Plant = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.2, 0]} r={0.2} h={0.4} c="#2a2d33" rough={0.5} />
    {[[0, 0.75, 0, 0.3], [0.14, 0.95, 0.05, 0.22], [-0.12, 1.0, -0.06, 0.24]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]} castShadow><sphereGeometry args={[r, 10, 8]} /><meshStandardMaterial color={i % 2 ? '#3f6a4a' : '#2f5a3c'} roughness={0.85} /></mesh>
    ))}
    <Cyl p={[0, 0.55, 0]} r={0.025} h={0.4} c="#4a3a2a" />
  </group>
);
const Sofa = ({ p, rot = 0, w = 2.2, c = '#4a4f58' }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0.22, 0]} s={[w, 0.44, 0.9]} c={c} r={0.9} />
    <Box p={[0, 0.62, -0.38]} s={[w, 0.5, 0.18]} c={c} r={0.9} />
    <Box p={[-w / 2 + 0.1, 0.45, 0]} s={[0.2, 0.3, 0.9]} c={c} r={0.9} />
    <Box p={[w / 2 - 0.1, 0.45, 0]} s={[0.2, 0.3, 0.9]} c={c} r={0.9} />
  </group>
);
const Shelf = ({ p, rot = 0, w = 2.4 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 1.05, 0]} s={[w, 2.1, 0.35]} c="#2a2520" r={0.6} />
    {[0.5, 1.0, 1.5].map((y) => (
      <group key={y}>{Array.from({ length: Math.floor(w / 0.2) }).map((_, i) => (
        <Box key={i} p={[-w / 2 + 0.15 + i * 0.18, y + 0.15, 0.06]} s={[0.1, 0.26 - ((i * 7) % 5) * 0.02, 0.22]} c={['#6e2a3a', '#3e4a5c', '#b9b3a8', '#4a5d4a', '#c7a97a'][(i + y * 3) % 5 | 0]} r={0.8} cast={false} />
      ))}</group>
    ))}
  </group>
);
const Art = ({ p, rot = 0, c = '#6e2a3a', s = [1, 0.7] }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0, 0]} s={[s[0] + 0.08, s[1] + 0.08, 0.04]} c="#14161a" />
    <Box p={[0, 0, 0.025]} s={[s[0], s[1], 0.01]} c={c} r={0.9} cast={false} />
    <Box p={[s[0] * 0.15, -s[1] * 0.1, 0.034]} s={[s[0] * 0.45, s[1] * 0.45, 0.005]} c="#e9e6df" r={0.9} cast={false} />
  </group>
);
const Window = ({ p, rot = 0, w = 2.2 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Box p={[0, 0, 0]} s={[w + 0.1, 1.8, 0.04]} c="#15171b" />
    <Box p={[0, 0, 0.025]} s={[w, 1.7, 0.01]} c="#26384b" e="#6f98c0" ei={0.35} r={0.2} cast={false} />
    <Box p={[0, 0, 0.032]} s={[0.04, 1.7, 0.01]} c="#15171b" cast={false} />
  </group>
);
const Glow = ({ p, s, c = '#dfe9f5' }) => <Box p={p} s={s} c="#ffffff" e={c} ei={1.4} cast={false} />;

function Office() {
  return (
    <group>
      {/* floors */}
      <Box p={[0, -0.05, 0]} s={[24.4, 0.1, 16.4]} c="#17181c" r={0.9} cast={false} />
      <Box p={[-7.5, 0.005, -4.75]} s={[9, 0.02, 6.5]} c="#5d4331" r={0.4} cast={false} />
      <Box p={[1, 0.005, -4.75]} s={[8, 0.02, 6.5]} c="#4a4846" r={0.8} cast={false} />
      <Box p={[8.5, 0.005, -4.75]} s={[7, 0.02, 6.5]} c="#4c4340" r={0.8} cast={false} />
      <Box p={[0, 0.005, 0]} s={[24, 0.02, 3]} c="#b9b7b1" r={0.25} m={0.05} cast={false} />
      <Box p={[-9, 0.005, 4.75]} s={[6, 0.02, 6.5]} c="#34373e" r={0.3} cast={false} />
      <Box p={[-2, 0.005, 4.75]} s={[8, 0.02, 6.5]} c="#3f4249" r={0.95} cast={false} />
      <Box p={[7, 0.005, 4.75]} s={[10, 0.02, 6.5]} c="#8c8a84" r={0.35} cast={false} />

      {/* outer walls */}
      <Box p={[0, H / 2, -8]} s={[24.2, H, 0.2]} c="#24262b" r={0.9} />
      <Box p={[0, H / 2, 8]} s={[24.2, H, 0.2]} c="#24262b" r={0.9} />
      <Box p={[-12, H / 2, 0]} s={[0.2, H, 16]} c="#24262b" r={0.9} />
      <Box p={[12, H / 2, 0]} s={[0.2, H, 16]} c="#24262b" r={0.9} />
      {[-10, -6, -1.5, 3, 7, 10.5].map((x) => <Window key={'n' + x} p={[x, 1.7, -7.88]} />)}
      {[-10, -6, -1.5, 3, 7, 10.5].map((x) => <Window key={'s' + x} p={[x, 1.7, 7.88]} rot={Math.PI} />)}
      {[-5, 5].map((z) => <Window key={'e' + z} p={[11.88, 1.7, z]} rot={-Math.PI / 2} w={2.6} />)}

      {/* corridor walls */}
      <WallX z={-1.5} x0={-12} x1={12} gaps={DOOR_GAPS_NORTH} />
      <WallX z={1.5} x0={-12} x1={-6} gaps={[[-10, -8]]} />
      <WallX z={1.5} x0={-6} x1={2} gaps={[[-4, -0.5]]} glass />
      <WallX z={1.5} x0={2} x1={12} gaps={[[6, 8]]} />
      <WallZ x={-3} z0={-8} z1={-1.5} />
      <WallZ x={5} z0={-8} z1={-1.5} />
      <WallZ x={-6} z0={1.5} z1={8} glass />
      <WallZ x={2} z0={1.5} z1={8} glass />

      {/* ceiling light strips (emissive, no ceiling so the camera can look in) */}
      {[-8, 1, 8.5].map((x) => <Glow key={x} p={[x, 3.05, -4.75]} s={[3, 0.03, 0.2]} />)}
      {[-9, -2, 7].map((x) => <Glow key={x} p={[x, 3.05, 4.75]} s={[3, 0.03, 0.2]} />)}
      {[-9, -3, 3, 9].map((x) => <Glow key={x} p={[x, 3.05, 0]} s={[2.4, 0.03, 0.2]} />)}

      {/* ---- CEO cabin ---- */}
      <Desk p={[-8, 0, -5.5]} rot={Math.PI} w={2.6} d={1.0} c="#5a3d28" />
      <Chair p={[-8, 0, -6.5]} rot={0} c="#15171b" />
      <Monitor p={[-8.4, 0.77, -5.6]} rot={Math.PI} />
      <Box p={[-7.3, 0.78, -5.6]} s={[0.3, 0.03, 0.22]} c="#c7a97a" m={0.7} r={0.3} />
      <Box p={[-8, 0.77, -5.25]} s={[0.35, 0.02, 0.25]} c="#e9e6df" r={0.9} cast={false} />
      <Chair p={[-8.7, 0, -3.7]} rot={Math.PI} c="#4a3a2e" />
      <Chair p={[-8, 0, -3.7]} rot={Math.PI} c="#4a3a2e" />
      <Box p={[-8, 0.012, -4.4]} s={[4.2, 0.012, 3.2]} c="#3a3d44" r={1} cast={false} />
      <Shelf p={[-10.4, 0, -7.75]} w={2.6} />
      <Shelf p={[-5.6, 0, -7.75]} w={2.0} />
      <Box p={[-8, 0.45, -7.7]} s={[2.0, 0.9, 0.45]} c="#241e19" r={0.5} />
      <Sofa p={[-11.3, 0, -3.6]} rot={Math.PI / 2} w={2.0} c="#3e4a5c" />
      <Box p={[-10.3, 0.2, -3.6]} s={[0.6, 0.4, 1.0]} c="#1b1d22" r={0.4} />
      <Plant p={[-11.4, 0, -7.3]} s={1.2} /><Plant p={[-3.5, 0, -2.0]} />
      <Art p={[-11.9, 1.8, -5.8]} rot={Math.PI / 2} c="#6e2a3a" s={[1.2, 0.8]} />
      <Cyl p={[-3.9, 0.7, -7.3]} r={0.07} h={1.4} c="#c7a97a" m={0.8} />

      {/* ---- meeting room ---- */}
      <Box p={[1, 0.74, -5]} s={[4.4, 0.06, 1.5]} c="#3a2f28" r={0.35} />
      <Box p={[1, 0.36, -5]} s={[3.6, 0.7, 0.6]} c="#15171b" r={0.5} />
      {[-1.4, -0.2, 1, 2.2, 3.2].slice(0, 4).map((x, i) => (
        <group key={i}><Chair p={[x - 0.2, 0, -6.1]} rot={0} c="#2a2d33" /><Chair p={[x - 0.2, 0, -3.9]} rot={Math.PI} c="#2a2d33" /></group>
      ))}
      <Chair p={[1, 0, -7.0]} rot={0} c="#15171b" /><Chair p={[1, 0, -3.1]} rot={Math.PI} c="#15171b" />
      <Box p={[1, 1.7, -7.86]} s={[3.2, 1.6, 0.06]} c="#0e0f12" r={0.3} />
      <Box p={[1, 1.7, -7.82]} s={[3.0, 1.45, 0.01]} c="#1d2b3a" e="#4a7aa8" ei={0.4} cast={false} />
      <Plant p={[4.2, 0, -7.2]} />

      {/* ---- lounge ---- */}
      <Box p={[8.5, 0.012, -4.4]} s={[4.4, 0.012, 3.4]} c="#6e2a3a" r={1} cast={false} />
      <Sofa p={[8.5, 0, -6.9]} rot={0} w={3.0} c="#3e4a5c" />
      <Sofa p={[11.2, 0, -4.4]} rot={-Math.PI / 2} w={2.2} c="#4a5d4a" />
      <Box p={[8.5, 0.2, -4.7]} s={[1.3, 0.4, 0.8]} c="#241e19" r={0.35} />
      <Cyl p={[6.2, 0.9, -7.3]} r={0.04} h={1.8} c="#c7a97a" m={0.8} />
      <mesh position={[6.2, 1.85, -7.3]}><sphereGeometry args={[0.2, 14, 10]} /><meshStandardMaterial color="#fff2d8" emissive="#ffd9a0" emissiveIntensity={1.1} /></mesh>
      <Plant p={[5.7, 0, -2.0]} s={1.2} /><Plant p={[11.4, 0, -7.3]} />
      <Art p={[5.1, 1.7, -4.4]} rot={Math.PI / 2} c="#243a5e" s={[1.4, 0.9]} />
      <Box p={[11.6, 0.55, -2.2]} s={[0.5, 1.1, 0.9]} c="#241e19" r={0.5} />

      {/* ---- reception ---- */}
      <Box p={[-9, 0.55, 5.6]} s={[3.2, 1.1, 0.7]} c="#2a2d33" r={0.45} />
      <Box p={[-9, 1.12, 5.6]} s={[3.3, 0.05, 0.8]} c="#c8c4bb" r={0.2} m={0.1} />
      <Glow p={[-11.88, 2.3, 5.5]} s={[0.04, 0.12, 3.2]} c="#9fb6c9" />
      <Box p={[-11.9, 1.7, 5.5]} s={[0.1, 1.6, 3.6]} c="#1b1d22" r={0.6} />
      <Sofa p={[-11.1, 0, 2.9]} rot={Math.PI / 2} w={2.0} c="#4a4f58" />
      <Plant p={[-6.5, 0, 2.3]} s={1.3} /><Plant p={[-11.4, 0, 7.3]} />
      <Box p={[-8.5, 0.35, 3.2]} s={[0.9, 0.04, 0.5]} c="#c7a97a" m={0.5} r={0.3} />

      {/* ---- workstations ---- */}
      <Desk p={[-3.5, 0, 4.0]} w={1.9} c="#b9b3a8" />
      <Chair p={[-3.5, 0, 4.95]} rot={Math.PI} c="#2a2d33" /><Monitor p={[-3.5, 0.77, 3.95]} />
      <Box p={[-4.2, 0.78, 4.15]} s={[0.25, 0.03, 0.3]} c="#e9e6df" r={0.9} cast={false} />
      <Desk p={[-0.5, 0, 4.0]} w={1.9} c="#b9b3a8" />
      <Chair p={[-0.5, 0, 4.95]} rot={Math.PI} c="#2a2d33" /><Monitor p={[-0.5, 0.77, 3.95]} />
      <Box p={[-1.2, 0.78, 4.15]} s={[0.25, 0.03, 0.3]} c="#e9e6df" r={0.9} cast={false} />
      <Box p={[-2, 0.5, 7.7]} s={[5.4, 1.0, 0.45]} c="#2a2d33" r={0.5} />
      <Plant p={[0.9, 0, 7.2]} /><Plant p={[-5.5, 0, 2.2]} />
      <Box p={[1.4, 0.55, 2.4]} s={[0.5, 1.1, 0.6]} c="#8c8a84" r={0.4} m={0.3} />

      {/* ---- pantry ---- */}
      <Box p={[6, 0.45, 7.55]} s={[7.6, 0.9, 0.6]} c="#2a2d33" r={0.5} />
      <Box p={[6, 0.92, 7.55]} s={[7.7, 0.05, 0.65]} c="#c8c4bb" r={0.2} />
      <Box p={[6, 2.0, 7.7]} s={[7.6, 0.9, 0.35]} c="#2a2d33" r={0.5} />
      <Box p={[11.3, 0.95, 6.0]} s={[0.9, 1.9, 0.8]} c="#a9adb3" m={0.7} r={0.3} />
      <Box p={[4.8, 1.0, 7.55]} s={[0.4, 0.3, 0.3]} c="#14161a" m={0.4} /><Glow p={[4.8, 1.0, 7.4]} s={[0.12, 0.05, 0.02]} c="#ff9a5a" />
      <Box p={[7, 0.5, 5.0]} s={[2.8, 1.0, 1.0]} c="#3e4a5c" r={0.5} />
      <Box p={[7, 1.02, 5.0]} s={[3.0, 0.05, 1.1]} c="#e9e6df" r={0.25} />
      {[5.9, 7, 8.1].map((x) => <Cyl key={x} p={[x, 0.35, 4.1]} r={0.17} h={0.7} c="#c7a97a" m={0.3} />)}
      <Plant p={[2.6, 0, 7.2]} />
    </group>
  );
}
export default memo(Office);

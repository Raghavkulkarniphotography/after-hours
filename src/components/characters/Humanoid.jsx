import { memo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { findOutfit } from '../../data/wardrobe.js';
import { EXPRESSIONS } from './expressions.js';

// PLACEHOLDER CHARACTER: a procedural mannequin built from primitives, fully driven by the studio options.
// It is NOT a final-quality realistic model. For real characters drop a GLB in /public/models (see README).

const { damp, lerp } = THREE.MathUtils;
const shade = (hex, f) => '#' + new THREE.Color(hex).multiplyScalar(f).getHexString();

function Hair({ style, color, fw }) {
  const mat = <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />;
  const cap = (r = 0.114, th = 0.56, tilt = -0.35, z = -0.012) => (
    <mesh castShadow position={[0, 0.012, z]} rotation={[tilt, 0, 0]} scale={[fw * 0.96, 1.08, 1.02]}>
      <sphereGeometry args={[r, 24, 16, 0, Math.PI * 2, 0, Math.PI * th]} />{mat}
    </mesh>
  );
  const lock = (x, y, z, len, r, sx = 1) => (
    <mesh castShadow position={[x, y, z]} scale={[sx, 1, 0.8]}><capsuleGeometry args={[r, len, 4, 8]} />{mat}</mesh>
  );
  switch (style) {
    case 'buzz': return cap(0.108, 0.5, -0.25, -0.005);
    case 'slick': return <>{cap(0.114, 0.52, -0.55, -0.02)}</>;
    case 'sidepart': return <>{cap()}<mesh castShadow position={[0.035, 0.1, 0.075]} rotation={[0.2, 0, -0.35]} scale={[1.4, 0.6, 1]}><sphereGeometry args={[0.04, 10, 8]} />{mat}</mesh></>;
    case 'pixie': return <>{cap(0.116, 0.6)}<mesh castShadow position={[-0.03, 0.095, 0.08]} rotation={[0.3, 0, 0.4]} scale={[1.6, 0.5, 0.9]}><sphereGeometry args={[0.035, 10, 8]} />{mat}</mesh></>;
    case 'bob': return <>{cap(0.118, 0.6)}<mesh castShadow position={[0, -0.04, -0.045]} scale={[fw * 1.12, 1, 0.95]}><sphereGeometry args={[0.115, 16, 12]} />{mat}</mesh>{lock(0.108 * fw, -0.055, 0, 0.09, 0.034)}{lock(-0.108 * fw, -0.055, 0, 0.09, 0.034)}</>;
    case 'long': return <>{cap(0.118, 0.6)}<mesh castShadow position={[0, -0.17, -0.06]} scale={[fw * 1.08, 1, 0.55]}><capsuleGeometry args={[0.105, 0.3, 4, 12]} />{mat}</mesh>{lock(0.106 * fw, -0.12, 0.0, 0.22, 0.03)}{lock(-0.106 * fw, -0.12, 0.0, 0.22, 0.03)}</>;
    case 'wavy': return <>{cap(0.118, 0.62)}<mesh castShadow position={[0, -0.13, -0.055]} scale={[fw * 1.16, 1, 0.6]}><capsuleGeometry args={[0.105, 0.22, 4, 12]} />{mat}</mesh>{lock(0.115 * fw, -0.1, 0.005, 0.17, 0.038, 1.15)}{lock(-0.115 * fw, -0.1, 0.005, 0.17, 0.038, 1.15)}<mesh castShadow position={[0.07, -0.27, -0.045]}><sphereGeometry args={[0.04, 8, 8]} />{mat}</mesh><mesh castShadow position={[-0.07, -0.26, -0.045]}><sphereGeometry args={[0.04, 8, 8]} />{mat}</mesh></>;
    case 'ponytail': return <>{cap(0.116, 0.58)}<mesh castShadow position={[0, -0.01, -0.145]} rotation={[0.5, 0, 0]}><capsuleGeometry args={[0.03, 0.2, 4, 8]} />{mat}</mesh><mesh position={[0, 0.045, -0.11]}><sphereGeometry args={[0.022, 8, 8]} /><meshStandardMaterial color="#222" /></mesh></>;
    case 'bun': return <>{cap(0.114, 0.57)}<mesh castShadow position={[0, 0.125, -0.07]}><sphereGeometry args={[0.052, 12, 10]} />{mat}</mesh></>;
    default: return cap();
  }
}

function Shoe({ shoe, side }) {
  const c = shoe.color; const id = shoe.id;
  const sole = id === 'sneaker' ? '#f2f2f0' : '#0d0d0d';
  return (
    <group position={[0, -0.04, 0.03]}>
      <mesh castShadow position={[0, 0, 0.02]}><boxGeometry args={[0.085, 0.07, 0.2]} /><meshStandardMaterial color={c} roughness={id === 'sneaker' ? 0.7 : 0.35} /></mesh>
      <mesh position={[0, -0.04, 0.02]}><boxGeometry args={[0.09, 0.02, 0.21]} /><meshStandardMaterial color={sole} roughness={0.8} /></mesh>
      {id === 'heel' && <mesh castShadow position={[0, -0.02, -0.06]} rotation={[0.25, 0, 0]}><cylinderGeometry args={[0.012, 0.018, 0.09, 8]} /><meshStandardMaterial color={c} roughness={0.35} /></mesh>}
      {id === 'boot' && <mesh castShadow position={[0, 0.09, -0.01]}><cylinderGeometry args={[0.062, 0.066, 0.16, 12]} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>}
    </group>
  );
}

function Humanoid({ appearance: a, animRef }) {
  const R = useRef({});
  const S = useRef({ sit: 0, phase: 0, expr: { ...EXPRESSIONS.neutral, open: 0 }, blink: 0, nextBlink: 2 });
  const def = findOutfit(a.gender, a.outfit.id);
  const [c1, c2, c3] = a.outfit.colors;
  const male = a.gender === 'm';
  const skin = a.skin;
  const fw = a.faceWidth;
  const sw = (male ? 0.205 : 0.168) * a.shoulders * (0.9 + 0.1 * a.build);
  const hw = (male ? 0.092 : 0.1) * a.hips;
  const top = def.top, legs = def.legs;
  const hasSkirt = ['pencil', 'midi', 'dress', 'gown'].includes(legs);
  const legColor = top === 'dress' ? c1 : c2;
  const thighColor = hasSkirt ? legColor : legColor;
  const shinColor = legs === 'gown' || legs === 'midi' ? legColor : hasSkirt ? skin : legColor;
  const sleeveColor = top === 'blazer' || top === 'dress' || top === 'shirt' || top === 'blouse' || top === 'knit' || top === 'tee' ? c1 : c1;
  const upperCovered = def.sleeves !== 'none';
  const lowerCovered = def.sleeves === 'long';
  const lipC = a.makeup.lip !== 'none' ? a.makeup.lip : shade(skin, 0.78);
  const torsoRT = male ? 0.165 : 0.138, torsoRB = male ? 0.145 : 0.112;
  const torsoSX = a.build * (0.92 + 0.08 * a.shoulders), torsoSZ = (male ? 0.74 : 0.7) * Math.sqrt(a.build);
  const skirtDims = { pencil: [0.13, 0.115, 0.52, 0.69], midi: [0.12, 0.25, 0.66, 0.62], dress: [0.125, 0.16, 0.5, 0.69], gown: [0.12, 0.3, 0.88, 0.5] }[legs];

  useFrame((state, dt) => {
    const r = R.current; const an = animRef.current; if (!r.root) return;
    const s = S.current; const t = state.clock.elapsedTime;
    s.sit = damp(s.sit, an.pose === 'sit' ? 1 : 0, 6, dt);
    const walk = an.moving ? 1 : 0;
    s.walkAmt = damp(s.walkAmt || 0, walk, 8, dt);
    if (an.moving) s.phase += dt * 6.2;
    const sit = s.sit, wa = s.walkAmt * (1 - sit);
    const sw1 = Math.sin(s.phase);
    // root
    r.root.position.y = -0.42 * sit; r.root.position.z = -0.05 * sit;
    r.body.rotation.x = sit * 0.05;
    // breathing
    const breath = Math.sin(t * 1.6) * 0.006;
    r.torso.scale.y = 1 + breath; r.torso.position.y = 1.17 + breath * 0.5;
    // legs
    const thigh = -sw1 * 0.55 * wa * (1 - sit) + -1.52 * sit;
    r.thighL.rotation.x = thigh; r.thighR.rotation.x = sw1 * 0.55 * wa * (1 - sit) - 1.52 * sit;
    r.kneeL.rotation.x = Math.max(0, sw1) * 0.7 * wa + 1.5 * sit; r.kneeR.rotation.x = Math.max(0, -sw1) * 0.7 * wa + 1.5 * sit;
    // arms
    const talking = an.talking, listening = an.listening;
    const g1 = talking ? 0.35 + Math.sin(t * 2.3) * 0.22 : 0; const g2 = talking ? 0.2 + Math.sin(t * 1.7 + 1) * 0.14 : 0;
    r.armL.rotation.x = sw1 * 0.55 * wa - 0.45 * sit - g2 * 0.6; r.armR.rotation.x = -sw1 * 0.55 * wa - 0.45 * sit - g1 * 1.1;
    r.armL.rotation.z = -0.07; r.armR.rotation.z = 0.07 + (talking ? 0.12 : 0);
    r.elbowL.rotation.x = -0.15 - 0.55 * sit - g2 * 0.5 - 0.4 * wa; r.elbowR.rotation.x = -0.15 - 0.55 * sit - g1 * 1.2 - 0.4 * wa;
    if (!talking && !an.moving && sit < 0.5) { r.elbowL.rotation.x -= listening ? 0.55 : 0; r.elbowR.rotation.x -= listening ? 0.45 : 0; }
    // head
    const look = an.lookAround ? Math.sin(t * 0.9) * 0.55 : Math.sin(t * 0.4) * 0.035;
    r.head.rotation.y = damp(r.head.rotation.y, look, 4, dt);
    const nod = talking ? Math.sin(t * 4.5) * 0.035 : listening ? Math.max(0, Math.sin(t * 0.9)) * 0.06 : 0;
    r.head.rotation.x = damp(r.head.rotation.x, nod, 6, dt);
    r.head.rotation.z = damp(r.head.rotation.z, listening ? 0.05 : 0, 3, dt);
    // expression
    const tgt = { ...EXPRESSIONS.neutral, open: 0, ...(EXPRESSIONS[an.expression] || {}) };
    const e = s.expr;
    for (const k of ['smile', 'brow', 'tilt', 'eye', 'browL', 'browR', 'open']) e[k] = damp(e[k], tgt[k] || 0, 7, dt);
    const speak = talking ? Math.abs(Math.sin(t * 11)) * 0.6 * (0.55 + 0.45 * Math.sin(t * 3.7)) : 0;
    const open = Math.max(e.open, speak);
    // blink
    s.nextBlink -= dt; if (s.nextBlink < 0) { s.blink = 0.14; s.nextBlink = 2.2 + Math.random() * 3.5; }
    s.blink = Math.max(0, s.blink - dt);
    const lid = s.blink > 0 ? 0.08 : 1;
    r.eyeL.scale.y = r.eyeR.scale.y = e.eye * lid;
    r.browL.position.y = 0.054 + e.brow * 0.014 + e.browL * 0.014; r.browR.position.y = 0.054 + e.brow * 0.014 + e.browR * 0.014;
    r.browL.rotation.z = -(e.tilt * 0.5); r.browR.rotation.z = e.tilt * 0.5;
    const sm = e.smile;
    r.mouth.rotation.z = sm >= 0 ? Math.PI : 0; r.mouth.scale.y = Math.max(0.12, Math.abs(sm)); r.mouth.position.y = -0.052 + (sm >= 0 ? 0.012 : -0.01) * Math.abs(sm) * (sm >= 0 ? 1 : 1);
    r.mouthOpen.scale.set(1.2, Math.max(0.001, open) * 1.3, 0.4); r.mouthOpen.visible = open > 0.04;
  });

  const ref = (k) => (el) => { if (el) R.current[k] = el; };
  const skinMat = <meshStandardMaterial color={skin} roughness={0.62} />;
  const Arm = ({ side }) => {
    const x = side === 'L' ? sw : -sw; const refName = side;
    return (
      <group ref={ref('arm' + refName)} position={[x, 1.4, 0]}>
        <mesh castShadow><sphereGeometry args={[0.06, 12, 10]} /><meshStandardMaterial color={upperCovered ? sleeveColor : skin} roughness={0.7} /></mesh>
        <mesh castShadow position={[0, -0.17, 0]}><capsuleGeometry args={[0.046, 0.19, 4, 10]} /><meshStandardMaterial color={upperCovered ? sleeveColor : skin} roughness={0.7} /></mesh>
        <group ref={ref('elbow' + refName)} position={[0, -0.33, 0]}>
          <mesh castShadow position={[0, -0.14, 0]}><capsuleGeometry args={[0.04, 0.18, 4, 10]} /><meshStandardMaterial color={lowerCovered ? sleeveColor : skin} roughness={0.7} /></mesh>
          <mesh castShadow position={[0, -0.28, 0]}>{<sphereGeometry args={[0.038, 10, 8]} />}{skinMat}</mesh>
          {lowerCovered && top === 'blazer' && <mesh position={[0, -0.235, 0]}><cylinderGeometry args={[0.043, 0.043, 0.03, 10]} /><meshStandardMaterial color={c3} roughness={0.6} /></mesh>}
          {a.accessories.includes('watch') && side === 'L' && <mesh position={[0, -0.225, 0]}><cylinderGeometry args={[0.046, 0.046, 0.03, 12]} /><meshStandardMaterial color={a.metal} metalness={0.8} roughness={0.25} /></mesh>}
          {a.accessories.includes('bracelet') && side === 'R' && <mesh position={[0, -0.23, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.043, 0.006, 6, 16]} /><meshStandardMaterial color={a.metal} metalness={0.85} roughness={0.2} /></mesh>}
        </group>
      </group>
    );
  };
  const Leg = ({ side }) => {
    const x = side === 'L' ? hw : -hw;
    const trouserWide = legs === 'wide';
    const tr = trouserWide ? 0.085 : 0.072;
    return (
      <group ref={ref('thigh' + side)} position={[x, 0.92, 0]}>
        <mesh castShadow position={[0, -0.2, 0]}><capsuleGeometry args={[tr, 0.28, 4, 10]} /><meshStandardMaterial color={thighColor} roughness={0.8} /></mesh>
        <group ref={ref('knee' + side)} position={[0, -0.41, 0]}>
          <mesh castShadow position={[0, -0.2, 0]}><capsuleGeometry args={[trouserWide ? 0.085 : 0.054, 0.3, 4, 10]} /><meshStandardMaterial color={shinColor} roughness={shinColor === skin ? 0.62 : 0.8} /></mesh>
          <group position={[0, -0.41, 0]}><Shoe shoe={a.shoes} side={side} /></group>
        </group>
      </group>
    );
  };

  return (
    <group ref={ref('root')} scale={a.height}>
      <group ref={ref('body')}>
        {/* pelvis */}
        <mesh castShadow position={[0, 0.95, 0]} scale={[(hw / 0.13) * 1.5, 0.8, 0.8]}><sphereGeometry args={[0.13, 14, 10]} /><meshStandardMaterial color={top === 'dress' ? c1 : legColor} roughness={0.8} /></mesh>
        {/* torso */}
        <group ref={ref('torso')} position={[0, 1.17, 0]}>
          <mesh castShadow scale={[torsoSX, 1, torsoSZ]}><cylinderGeometry args={[torsoRT, torsoRB, 0.52, 20]} /><meshStandardMaterial color={top === 'blazer' ? c1 : c1} roughness={top === 'knit' ? 0.95 : 0.7} /></mesh>
          {!male && <>
            <mesh castShadow position={[0.062 * torsoSX, 0.1, 0.085]}><sphereGeometry args={[0.058, 12, 10]} /><meshStandardMaterial color={c1} roughness={0.7} /></mesh>
            <mesh castShadow position={[-0.062 * torsoSX, 0.1, 0.085]}><sphereGeometry args={[0.058, 12, 10]} /><meshStandardMaterial color={c1} roughness={0.7} /></mesh>
          </>}
          {top === 'blazer' && <>
            <mesh position={[0, 0.04, 0.0 + torsoRT * torsoSZ * 0.97]} rotation={[-0.02, 0, 0]}><boxGeometry args={[0.1 * torsoSX, 0.4, 0.012]} /><meshStandardMaterial color={c3} roughness={0.6} /></mesh>
            <mesh position={[0.05 * torsoSX, 0.12, torsoRT * torsoSZ + 0.012]} rotation={[0, 0, 0.32]}><boxGeometry args={[0.03, 0.27, 0.012]} /><meshStandardMaterial color={shade(c1, 0.8)} roughness={0.7} /></mesh>
            <mesh position={[-0.05 * torsoSX, 0.12, torsoRT * torsoSZ + 0.012]} rotation={[0, 0, -0.32]}><boxGeometry args={[0.03, 0.27, 0.012]} /><meshStandardMaterial color={shade(c1, 0.8)} roughness={0.7} /></mesh>
          </>}
          {(top === 'shirt' || top === 'blouse') && <>
            <mesh position={[0.03, 0.245, torsoRT * torsoSZ * 0.95]} rotation={[0.3, 0, 0.5]}><boxGeometry args={[0.05, 0.03, 0.02]} /><meshStandardMaterial color={c1} /></mesh>
            <mesh position={[-0.03, 0.245, torsoRT * torsoSZ * 0.95]} rotation={[0.3, 0, -0.5]}><boxGeometry args={[0.05, 0.03, 0.02]} /><meshStandardMaterial color={c1} /></mesh>
          </>}
          {a.accessories.includes('tie') && male && (top === 'blazer' || top === 'shirt') && <mesh position={[0, 0.04, torsoRT * torsoSZ + 0.022]}><boxGeometry args={[0.03, 0.3, 0.01]} /><meshStandardMaterial color={a.accent} roughness={0.45} /></mesh>}
        </group>
        {/* shoulder yoke */}
        <mesh castShadow position={[0, 1.4, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.8]}><capsuleGeometry args={[0.058, Math.max(0.05, sw * 2 - 0.1), 4, 10]} /><meshStandardMaterial color={c1} roughness={0.7} /></mesh>
        {top === 'dress' && <mesh castShadow position={[0, 0.98, 0]} scale={[a.hips, 1, 0.8]}><cylinderGeometry args={[0.125, 0.13, 0.1, 16]} /><meshStandardMaterial color={c1} roughness={0.7} /></mesh>}
        {/* skirt */}
        {hasSkirt && <group ref={ref('skirt')}><mesh castShadow position={[0, skirtDims[3] + 0.0, 0]} scale={[a.hips, 1, 0.85]}><cylinderGeometry args={[skirtDims[0], skirtDims[1], skirtDims[2], 24]} /><meshStandardMaterial color={legColor} roughness={0.75} /></mesh></group>}
        {/* neck + head */}
        <mesh castShadow position={[0, 1.51, 0]}>{<cylinderGeometry args={[0.045, 0.05, 0.12, 10]} />}{skinMat}</mesh>
        {a.accessories.includes('necklace') && <mesh position={[0, 1.455, 0.02]} rotation={[Math.PI / 2 - 0.35, 0, 0]}><torusGeometry args={[0.062, 0.004, 6, 24]} /><meshStandardMaterial color={a.metal} metalness={0.85} roughness={0.2} /></mesh>}
        <group ref={ref('head')} position={[0, 1.65, 0]}>
          <mesh castShadow scale={[fw * 0.93, 1.1, 1]}><sphereGeometry args={[0.105, 24, 18]} />{skinMat}</mesh>
          <mesh castShadow position={[0, -0.06, 0.018]} scale={[a.jaw * fw * 0.8, 0.82, 0.9]}><sphereGeometry args={[0.095, 18, 14]} />{skinMat}</mesh>
          <mesh position={[0.098 * fw, 0, -0.005]} scale={[0.5, 1, 0.8]}><sphereGeometry args={[0.027, 8, 8]} />{skinMat}</mesh>
          <mesh position={[-0.098 * fw, 0, -0.005]} scale={[0.5, 1, 0.8]}><sphereGeometry args={[0.027, 8, 8]} />{skinMat}</mesh>
          {a.accessories.includes('earrings') && <>
            <mesh position={[0.1 * fw, -0.03, 0.0]}><sphereGeometry args={[0.01, 8, 8]} /><meshStandardMaterial color={a.metal} metalness={0.9} roughness={0.2} /></mesh>
            <mesh position={[-0.1 * fw, -0.03, 0.0]}><sphereGeometry args={[0.01, 8, 8]} /><meshStandardMaterial color={a.metal} metalness={0.9} roughness={0.2} /></mesh>
          </>}
          {/* nose */}
          <mesh position={[0, -0.012, 0.1]} rotation={[Math.PI / 2 - 0.3, 0, 0]}><coneGeometry args={[0.017 * a.noseSize, 0.045 * a.noseSize, 8]} />{skinMat}</mesh>
          {/* eyes */}
          {[1, -1].map((sd) => (
            <group key={sd} ref={ref(sd === 1 ? 'eyeL' : 'eyeR')} position={[0.04 * a.eyeSpacing * sd * fw, 0.022, 0.091]}>
              <mesh scale={[1, 1, 0.55]}><sphereGeometry args={[0.0165 * a.eyeSize, 12, 10]} /><meshStandardMaterial color="#f4f1ec" roughness={0.3} /></mesh>
              <mesh position={[0, 0, 0.007]} scale={[1, 1, 0.5]}><sphereGeometry args={[0.0105 * a.eyeSize, 12, 10]} /><meshStandardMaterial color={a.eyeColor} roughness={0.25} /></mesh>
              <mesh position={[0, 0, 0.0115]}><sphereGeometry args={[0.0052 * a.eyeSize, 8, 8]} /><meshBasicMaterial color="#050505" /></mesh>
              {a.makeup.shadow !== 'none' && <mesh position={[0, 0.012, 0.004]} scale={[1.2, 0.75, 0.5]}><sphereGeometry args={[0.02 * a.eyeSize, 10, 8]} /><meshStandardMaterial color={a.makeup.shadow} transparent opacity={0.55} roughness={0.6} /></mesh>}
            </group>
          ))}
          {/* brows */}
          <mesh ref={ref('browL')} position={[0.04 * a.eyeSpacing * fw, 0.054, 0.098]}><boxGeometry args={[0.04, male ? 0.0085 : 0.005, 0.008]} /><meshStandardMaterial color={a.hairColor} roughness={0.8} /></mesh>
          <mesh ref={ref('browR')} position={[-0.04 * a.eyeSpacing * fw, 0.054, 0.098]}><boxGeometry args={[0.04, male ? 0.0085 : 0.005, 0.008]} /><meshStandardMaterial color={a.hairColor} roughness={0.8} /></mesh>
          {/* blush */}
          {a.makeup.blush !== 'none' && [1, -1].map((sd) => <mesh key={sd} position={[0.06 * fw * sd, -0.022, 0.086]} rotation={[0, sd * 0.45, 0]} scale={[1, 0.7, 0.2]}><sphereGeometry args={[0.022, 10, 8]} /><meshStandardMaterial color={a.makeup.blush} transparent opacity={0.4} roughness={0.9} /></mesh>)}
          {/* mouth */}
          <mesh ref={ref('mouthOpen')} position={[0, -0.052, 0.097]} visible={false}><sphereGeometry args={[0.016, 10, 8]} /><meshBasicMaterial color="#2a0f10" /></mesh>
          <mesh ref={ref('mouth')} position={[0, -0.052, 0.1]}><torusGeometry args={[0.026 * a.lipSize, 0.0042 * a.lipSize * (a.makeup.lip !== 'none' ? 1.3 : 1), 6, 16, Math.PI]} /><meshStandardMaterial color={lipC} roughness={0.4} /></mesh>
          {/* glasses */}
          {a.accessories.includes('glasses') && <group position={[0, 0.022, 0.108]}>
            {[1, -1].map((sd) => <mesh key={sd} position={[0.04 * a.eyeSpacing * fw * sd, 0, 0]}><torusGeometry args={[0.026, 0.0028, 6, 20]} /><meshStandardMaterial color="#14161a" metalness={0.5} roughness={0.3} /></mesh>)}
            <mesh><boxGeometry args={[0.02, 0.003, 0.003]} /><meshStandardMaterial color="#14161a" /></mesh>
          </group>}
          <Hair style={a.hairStyle} color={a.hairColor} fw={fw} />
        </group>
        <Arm side="L" /><Arm side="R" />
        <Leg side="L" /><Leg side="R" />
      </group>
    </group>
  );
}

export default memo(Humanoid);

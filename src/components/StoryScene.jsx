import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Office, CamRig } from './Office.jsx';
import Character from './Character.jsx';
import { useGame } from '../store.js';
export default function StoryScene({ node }) {
  const chars = useGame(s => s.characters), shadows = useGame(s => s.settings.shadows);
  const by = r => chars.find(c => c.role === r);
  const sp = node?.speaker;
  return (<Canvas shadows={shadows} dpr={[1, 1.5]} camera={{ fov: 38, position: [0, 3, 8] }}>
    <color attach="background" args={['#0d0e12']} />
    <ambientLight intensity={0.5} /><directionalLight position={[4, 6, 5]} intensity={1.3} castShadow={shadows} color="#ffe2b8" />
    <pointLight position={[0, 3, 2]} intensity={8} color="#e0b97a" /><Environment preset="city" />
    <Office /><CamRig cam={node?.cam || 'wide'} />
    <Character c={by('ceo')} pos={[-1.4, 0, 0]} speaking={sp === 'ceo'} rot={0.3} />
    <Character c={by('s1')} pos={[0, 0, 0]} speaking={sp === 's1'} />
    <Character c={by('s2')} pos={[1.4, 0, 0.4]} speaking={sp === 's2'} rot={-0.3} />
  </Canvas>);
}

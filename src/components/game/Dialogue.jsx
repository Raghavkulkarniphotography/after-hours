import { useEffect, useRef, useState } from 'react';
import { useGame, textCps } from '../../store/gameStore.js';
import { getNode, resolveNodeText, visibleChoices } from '../../systems/story.js';
import { SPEAKER_COLOR } from './GameOverlays.jsx';

export default function Dialogue() {
  const game = useGame((s) => s.game); const names = useGame((s) => s.names)(); const speed = useGame((s) => s.settings.textSpeed);
  const { advance, choose, setTyping } = useGame();
  const node = getNode(game.chapterId, game.nodeId);
  const echo = game.echo;
  const speaker = echo ? (echo.kind === 'narr' ? 'narrator' : 'ceo') : node.speaker;
  const full = echo ? echo.text : resolveNodeText(node, game, names);
  const [n, setN] = useState(0);
  const done = n >= full.length;
  const key = game.chapterId + game.nodeId + (echo ? 'e' : '');
  const doneRef = useRef(done); doneRef.current = done;

  useEffect(() => {
    const cps = textCps(speed);
    if (!cps) { setN(full.length); return; }
    setN(0); let raf; const t0 = performance.now();
    const tick = (t) => { const k = Math.min(full.length, Math.floor(((t - t0) / 1000) * cps)); setN(k); if (k < full.length) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [key, speed]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setTyping(!done && speaker !== 'narrator'); return () => setTyping(false); }, [done, speaker, setTyping]);

  const choices = !echo && node.choices ? visibleChoices(node, game) : null;
  const showChoices = choices && done;
  const click = () => { if (!done) setN(full.length); else if (!choices) advance(); };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input,textarea')) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); click(); }
      else if (showChoices && /^[1-9]$/.test(e.key)) { const c = choices[Number(e.key) - 1]; if (c) choose(c.id); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });

  const who = speaker === 'narrator' ? null : speaker === 'ceo' ? 'You' : names[speaker].split(' ')[0];
  return (
    <div className="dialogue" onClick={click}>
      <div className={'dbox' + (speaker === 'narrator' ? ' narr' : '')}>
        {who && <div className="dname" style={{ color: SPEAKER_COLOR[speaker] }}>{who}</div>}
        <p className="dtext">{full.slice(0, n)}<span className="ghost-text">{full.slice(n)}</span></p>
        {!showChoices && done && !choices && <span className="cont" aria-hidden>Click or press Space</span>}
      </div>
      {showChoices && (
        <ol className="choices" onClick={(e) => e.stopPropagation()}>
          {choices.map((c, i) => <li key={c.id}><button onClick={() => choose(c.id)}><span>{i + 1}</span>{c.text.replaceAll('{ceoFirst}', names.ceo.split(' ')[0]).replaceAll('{ceoLast}', names.ceo.split(' ').slice(1).join(' ')).replaceAll('{nadia}', names.nadia.split(' ')[0]).replaceAll('{isha}', names.isha.split(' ')[0])}</button></li>)}
        </ol>
      )}
    </div>
  );
}

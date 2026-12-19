import { useGame } from '../../store/gameStore.js';
import { CHAPTERS } from '../../data/story/index.js';

export default function ChaptersScreen() {
  const { setScreen, newGame } = useGame();
  return (
    <main className="page">
      <header className="page-head"><button className="btn ghost" onClick={() => setScreen('menu')}>Back</button><h2>Chapters</h2></header>
      <div className="chapters">
        {CHAPTERS.map((c) => (
          <article key={c.id} className={'chapter' + (c.available ? '' : ' locked')}>
            <h3>Chapter {c.number}: {c.title}</h3>
            <p>{c.synopsis}</p>
            {c.available ? <button className="btn" onClick={() => newGame(c.id)}>Play from here</button> : <span className="muted">Not written yet. The chapter system is ready for it (see README, "Adding chapters").</span>}
          </article>
        ))}
      </div>
    </main>
  );
}

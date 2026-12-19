import { useState } from 'react';
import { useGame } from '../../store/gameStore.js';
import { listSaves, AUTO } from '../../systems/save.js';

export default function SavesScreen({ mode = 'load', onBack }) {
  const { loadFromSlot, saveToSlot, deleteSlot } = useGame();
  const [, bump] = useState(0);
  const saves = listSaves().filter((s) => mode === 'load' || s.id !== AUTO);
  const name = (id) => (id === AUTO ? 'Autosave' : 'Slot ' + id.replace('slot', ''));
  return (
    <main className={mode === 'load' ? 'page narrow' : 'saves-inline'}>
      {mode === 'load' && <header className="page-head"><button className="btn ghost" onClick={onBack}>Back</button><h2>Load game</h2></header>}
      <div className="slots">
        {saves.map(({ id, data }) => (
          <div key={id} className="slot">
            <div><b>{name(id)}</b><small>{data ? `${data.chapterTitle} · ${new Date(data.savedAt).toLocaleString()}` : 'Empty'}</small></div>
            <div className="slot-actions">
              {mode === 'save' && <button className="btn" onClick={() => { saveToSlot(id); bump((n) => n + 1); }}>{data ? 'Overwrite' : 'Save here'}</button>}
              {mode === 'load' && data && <button className="btn" onClick={() => loadFromSlot(id)}>Load</button>}
              {data && id !== AUTO && <button className="btn ghost" onClick={() => { if (confirm('Delete this save?')) { deleteSlot(id); bump((n) => n + 1); } }}>Delete</button>}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

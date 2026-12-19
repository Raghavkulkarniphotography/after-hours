// Save system. Everything goes through `backend`, so cloud saves (e.g. Supabase) can be added later
// by writing another backend with the same four methods and swapping it in below.
const PREFIX = 'afterhours.v1.';

const localBackend = {
  read(key) {
    try { const raw = localStorage.getItem(PREFIX + key); return raw ? JSON.parse(raw) : null; } catch { return null; }
  },
  write(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; } catch { return false; }
  },
  remove(key) { try { localStorage.removeItem(PREFIX + key); } catch { /* ignore */ } },
  has(key) { try { return localStorage.getItem(PREFIX + key) !== null; } catch { return false; } },
};

export const backend = localBackend; // <- swap for a cloud backend later

export const SLOT_IDS = ['slot1', 'slot2', 'slot3'];
export const AUTO = 'auto';

export const readSave = (id) => backend.read('save.' + id);
export const writeSave = (id, data) => backend.write('save.' + id, data);
export const deleteSave = (id) => backend.remove('save.' + id);
export const listSaves = () => [AUTO, ...SLOT_IDS].map((id) => ({ id, data: readSave(id) }));
export const latestSave = () => listSaves().filter((s) => s.data).sort((a, b) => b.data.savedAt - a.data.savedAt)[0] || null;

export const readRoster = () => backend.read('roster');
export const writeRoster = (v) => backend.write('roster', v);
export const readSettings = () => backend.read('settings');
export const writeSettings = (v) => backend.write('settings', v);
export const wipeEverything = () => { [AUTO, ...SLOT_IDS].forEach(deleteSave); backend.remove('roster'); backend.remove('settings'); };

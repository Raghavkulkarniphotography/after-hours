import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import ch1 from './story/chapter1.js';
const chapters = { 1: ch1 };
const z = () => ({ trust: 0, attraction: 0, chemistry: 0, respect: 0, jealousy: 0, emotional: 0 });
const freshRel = () => ({ ceo_s1: { ...z(), trust: 5, respect: 5 }, ceo_s2: z(), s1_s2: z() });
const id = () => Math.random().toString(36).slice(2, 10);
const base = { name: '', skin: '#d9a982', hair: '#2b1b12', hairStyle: 'short', eyes: '#3b2a1a', outfit: '#232a35', shoes: '#111111', height: 1, shoulders: 1, waist: 1, hips: 1, build: 1, legs: 1, traits: { confidence: 5, playfulness: 5, ambition: 5, romantic: 5, independence: 5, intelligence: 5, mystery: 5 } };
const defaults = () => [
  { ...base, id: id(), role: 'ceo', name: 'Alexander', age: 38, gender: 'male', hairStyle: 'short', outfit: '#1c2430', shoulders: 1.1 },
  { ...base, id: id(), role: 's1', name: 'Maya', age: 30, gender: 'female', hair: '#1a1210', hairStyle: 'bun', outfit: '#4a1d2b', hips: 1.1, waist: 0.9, skin: '#b9825e' },
  { ...base, id: id(), role: 's2', name: 'Elena', age: 25, gender: 'female', hair: '#7a4a25', hairStyle: 'long', outfit: '#2b2f4a', hips: 1.08, waist: 0.9, skin: '#eac2a0' }];
export const useGame = create(persist((set, get) => ({
  screen: 'menu', editId: null, characters: defaults(), settings: { shadows: true },
  game: null,
  go: (screen) => set({ screen }),
  editChar: (editId) => set({ editId, screen: 'studio' }),
  updateChar: (cid, patch) => set(s => ({ characters: s.characters.map(c => c.id === cid ? { ...c, ...patch } : c) })),
  addChar: () => { const c = { ...base, id: id(), role: 'extra', name: 'New Character', age: 25, gender: 'female', hairStyle: 'long' }; set(s => ({ characters: [...s.characters, c], editId: c.id })); },
  dupChar: (cid) => set(s => { const c = s.characters.find(x => x.id === cid); return { characters: [...s.characters, { ...c, id: id(), role: 'extra', name: c.name + ' copy' }] }; }),
  delChar: (cid) => set(s => s.characters.filter(c => c.role !== 'extra' || c.id !== cid).length === s.characters.length ? s : { characters: s.characters.filter(c => c.id !== cid), editId: null }),
  setSetting: (k, v) => set(s => ({ settings: { ...s.settings, [k]: v } })),
  newGame: () => set({ screen: 'story', game: { chapter: 1, node: ch1.start, rel: freshRel(), flags: {}, history: [] } }),
  advance: () => { const g = get().game, n = chapters[g.chapter].nodes[g.node]; set({ game: { ...g, node: n.next === 'end' ? 'end' : n.next, history: [...g.history, { who: n.speaker, text: n.text }].slice(-30) } }); },
  choose: (i) => {
    const g = get().game, n = chapters[g.chapter].nodes[g.node], c = n.choices[i], rel = JSON.parse(JSON.stringify(g.rel));
    for (const [pair, st] of Object.entries(c.fx || {})) for (const [k, v] of Object.entries(st)) rel[pair][k] = Math.max(0, Math.min(10, rel[pair][k] + v));
    set({ game: { ...g, rel, flags: { ...g.flags, ...(c.set || {}) }, node: c.next, history: [...g.history, { who: n.speaker, text: n.text }, { who: 'ceo', text: c.text }].slice(-30) } });
  },
  quitToMenu: () => set({ screen: 'menu' }),
  clearSave: () => set({ game: null }),
  currentNode: () => { const g = get().game; return g && g.node !== 'end' ? chapters[g.chapter].nodes[g.node] : null; },
}), { name: 'after-hours-save-v1', partialize: s => ({ characters: s.characters, settings: s.settings, game: s.game }) }));

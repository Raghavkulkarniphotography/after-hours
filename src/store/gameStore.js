import { create } from 'zustand';
import { DEFAULT_ROSTER, baseAppearance, cloneAppearance } from '../data/wardrobe.js';
import { getChapter, nextChapterId } from '../data/story/index.js';
import { initialRelationships, applyRelDeltas } from '../systems/relationships.js';
import { evalCond, fillTokens, resolveText, resolveNodeText, getNode } from '../systems/story.js';
import * as save from '../systems/save.js';

const DEFAULT_SETTINGS = { textSpeed: 'normal', quality: 'medium', shadows: true, cinematicBars: true, showRelNumbers: false, reduceMotion: false };
const TEXT_CPS = { slow: 28, normal: 55, fast: 120, instant: 0 };
export const textCps = (s) => TEXT_CPS[s] ?? 55;

const clone = (o) => JSON.parse(JSON.stringify(o));
const loadRoster = () => {
  const saved = save.readRoster();
  if (saved?.roster?.length) return saved;
  return { roster: clone(DEFAULT_ROSTER), castMap: { ceo: 'ceo', nadia: 'nadia', isha: 'isha' } };
};
const initialRoster = loadRoster();
let toastId = 1;

const namesOf = (roster, castMap) => {
  const n = (role) => roster.find((c) => c.id === castMap[role])?.name || role;
  return { ceo: n('ceo'), nadia: n('nadia'), isha: n('isha') };
};

function applyEffects(g, eff) {
  if (!eff) return { g, notes: [] };
  let notes = [];
  const next = { ...g, flags: { ...g.flags } };
  if (eff.flags) Object.assign(next.flags, eff.flags);
  if (eff.inc) for (const [k, v] of Object.entries(eff.inc)) next.flags[k] = Number(next.flags[k] || 0) + v;
  if (eff.rel) { const r = applyRelDeltas(next.rel, eff.rel); next.rel = r.rel; notes = r.notes; }
  return { g: next, notes };
}

export const useGame = create((set, get) => ({
  screen: 'menu',
  settings: { ...DEFAULT_SETTINGS, ...(save.readSettings() || {}) },
  roster: initialRoster.roster,
  castMap: initialRoster.castMap,
  selectedCharId: 'ceo',
  game: null,
  mode: 'story', // 'story' | 'explore'
  ui: { paused: false, panel: null, typing: false, toasts: [] },
  explore: { loc: 'corridor', from: null, moving: false, free: false },

  // ---------- navigation ----------
  setScreen: (screen) => set({ screen }),
  setPanel: (panel) => set((s) => ({ ui: { ...s.ui, panel } })),
  setPaused: (paused) => set((s) => ({ ui: { ...s.ui, paused, panel: paused ? s.ui.panel : null } })),
  setTyping: (typing) => set((s) => (s.ui.typing === typing ? s : { ui: { ...s.ui, typing } })),
  toast: (text) => {
    const id = toastId++;
    set((s) => ({ ui: { ...s.ui, toasts: [...s.ui.toasts, { id, text }] } }));
    setTimeout(() => set((s) => ({ ui: { ...s.ui, toasts: s.ui.toasts.filter((t) => t.id !== id) } })), 3200);
  },

  // ---------- settings ----------
  setSetting: (k, v) => { const settings = { ...get().settings, [k]: v }; save.writeSettings(settings); set({ settings }); },

  // ---------- roster / studio ----------
  names: () => namesOf(get().roster, get().castMap),
  persistRoster: () => save.writeRoster({ roster: get().roster, castMap: get().castMap }),
  selectChar: (id) => set({ selectedCharId: id }),
  updateAppearance: (id, patch) => {
    set((s) => ({ roster: s.roster.map((c) => (c.id === id ? { ...c, appearance: { ...c.appearance, ...patch } } : c)) }));
    get().persistRoster();
  },
  renameChar: (id, name) => { set((s) => ({ roster: s.roster.map((c) => (c.id === id ? { ...c, name } : c)) })); get().persistRoster(); },
  setGender: (id, gender) => {
    const c = get().roster.find((x) => x.id === id); if (!c || c.appearance.gender === gender) return;
    const fresh = baseAppearance(gender);
    get().updateAppearance(id, { gender, outfit: fresh.outfit, shoes: fresh.shoes, hairStyle: fresh.hairStyle, accessories: [] });
  },
  duplicateChar: (id) => {
    const src = get().roster.find((c) => c.id === id); if (!src) return;
    const nid = `${id.replace(/-\d+$/, '')}-${Date.now().toString(36).slice(-4)}`;
    const copy = { id: nid, name: `${src.name} (copy)`, role: 'extra', locked: false, appearance: cloneAppearance(src.appearance) };
    set((s) => ({ roster: [...s.roster, copy], selectedCharId: nid }));
    get().persistRoster();
  },
  deleteChar: (id) => {
    const c = get().roster.find((x) => x.id === id);
    if (!c || c.locked || Object.values(get().castMap).includes(id)) return false;
    set((s) => ({ roster: s.roster.filter((x) => x.id !== id), selectedCharId: s.roster[0].id }));
    get().persistRoster(); return true;
  },
  resetChar: (id) => {
    const def = DEFAULT_ROSTER.find((c) => c.id === id); if (!def) return;
    set((s) => ({ roster: s.roster.map((c) => (c.id === id ? { ...c, name: def.name, appearance: cloneAppearance(def.appearance) } : c)) }));
    get().persistRoster();
  },
  assignRole: (role, id) => {
    const c = get().roster.find((x) => x.id === id); if (!c) return false;
    const wantGender = role === 'ceo' ? 'm' : 'f';
    if (c.appearance.gender !== wantGender) return false;
    set((s) => ({ castMap: { ...s.castMap, [role]: id } })); get().persistRoster(); return true;
  },

  // ---------- story ----------
  newGame: (chapterId = 'ch1') => {
    const ch = getChapter(chapterId)?.data; if (!ch) return;
    const game = {
      chapterId, nodeId: ch.start, flags: {}, rel: initialRelationships(), history: [], decisions: [], recaps: [],
      completed: [], stage: clone(ch.initialStage || {}), hud: { place: '', time: '' }, echo: null, ended: false, startedAt: Date.now(),
    };
    set({ game, mode: 'story', screen: 'game', ui: { ...get().ui, paused: false, panel: null, toasts: [] } });
    get().enterNode(ch.start, true);
  },

  enterNode: (nodeId, silent = false) => {
    const g0 = get().game; const node = getNode(g0.chapterId, nodeId); if (!node) return;
    let { g, notes } = applyEffects({ ...g0, nodeId, echo: null }, node.onEnter);
    if (node.stage) { g.stage = { ...g.stage }; for (const [k, v] of Object.entries(node.stage)) g.stage[k] = v; }
    if (node.place || node.time) g.hud = { place: node.place || g.hud.place, time: node.time || g.hud.time };
    const names = get().names();
    const text = resolveNodeText(node, g, names);
    if (text) g.history = [...g.history, { speaker: node.speaker, text }].slice(-300);
    set({ game: g });
    notes.forEach((n) => get().toast(`${names[n.who]} noticed that.`));
    if (!silent || true) save.writeSave(save.AUTO, get().snapshot('Autosave'));
  },

  advance: () => {
    const g = get().game; if (!g || g.ended) return;
    if (g.echo) { get().enterNode(g.echo.next); return; }
    const node = getNode(g.chapterId, g.nodeId);
    if (node.choices) return;
    if (node.end) { get().completeChapter(); return; }
    if (node.next) get().enterNode(node.next);
  },

  choose: (choiceId) => {
    const g0 = get().game; const node = getNode(g0.chapterId, g0.nodeId);
    const choice = (node.choices || []).find((c) => c.id === choiceId && evalCond(c.if, g0)); if (!choice) return;
    const names = get().names();
    let { g, notes } = applyEffects(g0, choice.effects);
    g.decisions = [...g.decisions, { chapter: g0.chapterId, node: g0.nodeId, choice: choice.id }];
    if (choice.recap) g.recaps = [...g.recaps, choice.recap];
    const lineText = fillTokens(choice.text, names);
    const isAction = lineText.trim().startsWith('[');
    let echo = null;
    if (choice.narr) echo = { kind: 'narr', text: fillTokens(choice.narr, names) };
    else if (!isAction) echo = { kind: 'say', text: lineText };
    g.history = [...g.history, { speaker: 'ceo', text: lineText, choice: true }].slice(-300);
    g.echo = echo ? { ...echo, next: choice.next } : null;
    set({ game: g });
    notes.forEach((n) => get().toast(`${names[n.who]} noticed that.`));
    if (choice.remember === 'both') get().toast('Both of them will remember that.');
    else if (choice.remember) get().toast(`${names[choice.remember]} will remember that.`);
    if (!echo) get().enterNode(choice.next);
  },

  completeChapter: () => {
    const g = get().game; const completed = g.completed.includes(g.chapterId) ? g.completed : [...g.completed, g.chapterId];
    set({ game: { ...g, ended: true, completed } });
    save.writeSave(save.AUTO, get().snapshot('Autosave'));
  },
  nextChapter: () => {
    const g = get().game; const nid = nextChapterId(g.chapterId); const ch = nid && getChapter(nid);
    if (!ch?.available) return false;
    const data = ch.data;
    set({ game: { ...g, chapterId: nid, nodeId: data.start, ended: false, echo: null, stage: clone(data.initialStage || {}) } });
    get().enterNode(data.start); return true;
  },

  // ---------- saving ----------
  snapshot: (label) => {
    const { game, roster, castMap } = get(); if (!game) return null;
    const ch = getChapter(game.chapterId);
    return { v: 1, savedAt: Date.now(), label: label || `Chapter ${ch.number}: ${ch.title}`, chapterTitle: `Chapter ${ch.number}: ${ch.title}`, game: clone(game), roster: clone(roster), castMap: { ...castMap } };
  },
  saveToSlot: (slot) => { const snap = get().snapshot(); if (!snap) return false; const ok = save.writeSave(slot, snap); get().toast(ok ? 'Game saved.' : 'Could not save: browser storage is full or blocked.'); return ok; },
  loadFromSlot: (slot) => {
    const data = save.readSave(slot); if (!data?.game) { get().toast('That save is empty or damaged.'); return false; }
    set({ game: data.game, roster: data.roster || get().roster, castMap: data.castMap || get().castMap, mode: 'story', screen: 'game', ui: { ...get().ui, paused: false, panel: null, toasts: [] } });
    get().persistRoster(); return true;
  },
  continueGame: () => { const l = save.latestSave(); return l ? get().loadFromSlot(l.id) : false; },
  deleteSlot: (slot) => { save.deleteSave(slot); set({}); },
  quitToMenu: () => set({ screen: 'menu', ui: { ...get().ui, paused: false, panel: null } }),

  // ---------- explore ----------
  startExplore: () => set({ mode: 'explore', screen: 'explore', explore: { loc: 'corridor', from: null, moving: false, free: false }, ui: { ...get().ui, paused: false, panel: null } }),
  goTo: (loc) => set((s) => ({ explore: { ...s.explore, from: s.explore.loc, loc } })),
  setExploreMoving: (moving) => set((s) => (s.explore.moving === moving ? s : { explore: { ...s.explore, moving } })),
  setFreeCam: (free) => set((s) => ({ explore: { ...s.explore, free } })),
}));

export { resolveText };

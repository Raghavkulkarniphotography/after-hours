import { getChapter } from '../data/story/index.js';

// ---------- conditions ----------
const cmp = (a, op, b) => (op === '>=' ? a >= b : op === '>' ? a > b : op === '<=' ? a <= b : op === '<' ? a < b : op === '==' ? a === b : a !== b);

export function evalCond(cond, state) {
  if (!cond) return true;
  if (cond.all) return cond.all.every((c) => evalCond(c, state));
  if (cond.any) return cond.any.some((c) => evalCond(c, state));
  if (cond.flag) return !!state.flags[cond.flag];
  if (cond.notFlag) return !state.flags[cond.notFlag];
  if (cond.count) return cmp(Number(state.flags[cond.count] || 0), cond.op || '>=', cond.val);
  if (cond.rel) {
    const [pair, stat] = cond.rel.split('.');
    return cmp(state.rel[pair]?.[stat] ?? 0, cond.op || '>=', cond.val);
  }
  return true;
}

// ---------- text ----------
export function resolveText(text, state) {
  if (Array.isArray(text)) {
    const hit = text.find((v) => evalCond(v.if, state));
    return hit ? hit.text : '';
  }
  return text || '';
}

export function fillTokens(text, names) {
  return (text || '')
    .replaceAll('{ceoFirst}', names.ceo.split(' ')[0])
    .replaceAll('{ceoLast}', names.ceo.split(' ').slice(1).join(' ') || names.ceo)
    .replaceAll('{nadia}', names.nadia.split(' ')[0])
    .replaceAll('{isha}', names.isha.split(' ')[0]);
}

export function resolveNodeText(node, state, names) {
  return fillTokens(resolveText(node.text, state), names);
}

export const visibleChoices = (node, state) => (node.choices || []).filter((c) => evalCond(c.if, state));

export const getNode = (chapterId, nodeId) => getChapter(chapterId)?.data?.nodes?.[nodeId];

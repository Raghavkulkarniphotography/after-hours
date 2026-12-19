// Relationship values. Deterministic: values only change through story effects and the fixed cross-reactions below.
export const STATS = ['trust', 'attraction', 'chemistry', 'respect', 'jealousy', 'emotional'];
export const PAIRS = ['ceo_nadia', 'ceo_isha', 'nadia_isha'];

export const initialRelationships = () => ({
  ceo_nadia: { trust: 60, attraction: 20, chemistry: 25, respect: 70, jealousy: 0, emotional: 40 },
  ceo_isha: { trust: 15, attraction: 10, chemistry: 10, respect: 20, jealousy: 0, emotional: 5 },
  nadia_isha: { trust: 15, attraction: 0, chemistry: 0, respect: 15, jealousy: 0, emotional: 5 },
});

const clamp = (v) => Math.max(0, Math.min(100, v));

// Returns { rel, notes }. notes = [{ who: 'nadia' | 'isha', kind: 'noticed' }]
export function applyRelDeltas(rel, deltas) {
  const next = JSON.parse(JSON.stringify(rel));
  const notes = [];
  if (!deltas) return { rel: next, notes };
  for (const [pair, stats] of Object.entries(deltas)) {
    if (!next[pair]) continue;
    for (const [stat, d] of Object.entries(stats)) {
      if (stat in next[pair]) next[pair][stat] = clamp(next[pair][stat] + d);
    }
  }
  // Cross-reaction rule: warmth shown to one secretary is noticed by the other if she is invested in the CEO.
  const warm = ['attraction', 'chemistry', 'emotional'];
  const rules = [
    { me: 'ceo_isha', other: 'ceo_nadia', who: 'nadia' },
    { me: 'ceo_nadia', other: 'ceo_isha', who: 'isha' },
  ];
  for (const { me, other, who } of rules) {
    const gain = warm.reduce((sum, s) => sum + Math.max(0, deltas[me]?.[s] || 0), 0);
    if (gain >= 5) {
      const o = next[other];
      const invested = o.attraction + o.emotional + o.chemistry;
      if (invested >= 70) {
        o.jealousy = clamp(o.jealousy + Math.ceil(gain / 4));
        notes.push({ who, kind: 'noticed' });
      }
    }
  }
  return { rel: next, notes };
}

export const bandLabel = (v, labels, cuts) => {
  for (let i = 0; i < cuts.length; i++) if (v < cuts[i]) return labels[i];
  return labels[labels.length - 1];
};

export const sparkLabel = (rel) => bandLabel(Math.max(rel.attraction, rel.chemistry), ['Nothing yet', 'A flicker', 'Noticeable', 'Hard to ignore'], [15, 35, 60]);
export const tensionLabel = (rel) => (rel.jealousy < 8 ? null : bandLabel(rel.jealousy, ['', 'A slight edge', 'Visible friction', 'Volatile'], [8, 25, 50]));
export const trustLabel = (v) => bandLabel(v, ['Guarded', 'Cautious', 'Building', 'Solid', 'Unshakeable'], [20, 40, 60, 80]);

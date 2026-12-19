// Sanity-checks story data: broken links, unknown marks, unreachable nodes. Run with: npm run check
import { CHAPTERS } from '../src/data/story/index.js';
import { MARKS } from '../src/data/office.js';

let errors = 0;
const fail = (m) => { errors++; console.error('  x ' + m); };
const speakers = ['narrator', 'ceo', 'nadia', 'isha'];
const camOk = (c) => !c || /^(close:|ots:|two:|wide:|loc:)/.test(c) || ['establish', 'officeWide'].includes(c);

for (const ch of CHAPTERS.filter((c) => c.available)) {
  console.log(`Checking ${ch.id} "${ch.title}"`);
  const { nodes, start, initialStage } = ch.data;
  if (!nodes[start]) fail(`start node "${start}" missing`);
  const seen = new Set();
  const queue = [start];
  const markCheck = (where, stage) => {
    for (const [who, s] of Object.entries(stage || {})) {
      if (s && !MARKS[s.mark]) fail(`${where}: unknown mark "${s.mark}" for ${who}`);
    }
  };
  markCheck('initialStage', initialStage);
  while (queue.length) {
    const id = queue.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    const n = nodes[id];
    if (!n) { fail(`missing node "${id}"`); continue; }
    if (!speakers.includes(n.speaker)) fail(`${id}: bad speaker "${n.speaker}"`);
    if (!camOk(n.cam)) fail(`${id}: bad camera "${n.cam}"`);
    if (!n.end && !n.next && !n.choices) fail(`${id}: dead end (no next, choices or end)`);
    markCheck(id, n.stage);
    if (n.next) queue.push(n.next);
    for (const c of n.choices || []) {
      if (!c.next) fail(`${id}/${c.id}: choice has no next`);
      else queue.push(c.next);
    }
  }
  for (const id of Object.keys(nodes)) if (!seen.has(id)) fail(`unreachable node "${id}"`);
  console.log(`  ${seen.size} nodes reachable`);
}
if (errors) { console.error(`\n${errors} problem(s) found.`); process.exit(1); }
console.log('Story data OK.');

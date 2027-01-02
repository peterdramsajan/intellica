// cp121 cyber: Level 3 gets two more runnable labs (human approval and emergency stop; cloud inference and runtime hardening) on the same seeded, control-set replay pattern,
// linked from lessons 8, 10 and 11. Exact-match edits to shared files, all-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp121.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 70)}`); else pending.set(f, s.replace(a, b)); };
const lab = fs.existsSync('tools/cyber-l3-tools/labs-data.mjs') ? fs.readFileSync('tools/cyber-l3-tools/labs-data.mjs', 'utf8') : '';
if (!lab.includes('cloud: { title:')) problems.push('tools/cyber-l3-tools/labs-data.mjs lacks the new labs (unzip the overlay first)');

const E = 'tools/cyber-level-course.mjs';
swap(E, "12: [['policy', 'Policy decision and enforcement point']], 13: [['policy'", "8: [['approval', 'Human approval and emergency stop']], 10: [['cloud', 'Cloud inference and runtime hardening']], 11: [['cloud', 'Cloud inference and runtime hardening']], 12: [['policy', 'Policy decision and enforcement point']], 13: [['policy'", "8: [['approval', 'Human approval and emergency stop']]");
swap(E, "['course/lab/bus/', 'Agent message bus']] },", "['course/lab/bus/', 'Agent message bus'], ['course/lab/approval/', 'Human approval and emergency stop'], ['course/lab/cloud/', 'Cloud inference and runtime hardening']] },", "['course/lab/approval/', 'Human approval and emergency stop']");

const CAT = 'site/training/catalog.json';
const s = read(CAT);
if (s !== null) {
  const R = [
    ['three design labs for delegated authority, policy enforcement and the agent message bus,', 'five design labs for delegated authority, policy enforcement, the agent message bus, human approval with emergency stop, and cloud inference hardening,'],
    ['Three design labs let you choose the controls for delegated authority, a policy decision and enforcement point, and an agent message bus, and replay nine made-up cases against them.', 'Five design labs let you choose the controls for delegated authority, a policy decision and enforcement point, an agent message bus, human approval with emergency stop, and cloud inference hardening, and replay nine made-up cases against them.'],
    ['a seeded traffic spike, and three design labs replay made-up cases', 'a seeded traffic spike, and five design labs replay made-up cases'],
  ];
  if (!s.includes(R[1][1])) { let t = s; for (const [a, b] of R) { if (count(t, a) !== 1) problems.push(`${CAT}: Level 3 text has changed: ${a.slice(0, 50)}`); else t = t.replace(a, b); } if (!problems.length) pending.set(CAT, t); }
}
swap('site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html', 'Twenty-nine browser practice tools', 'Thirty-one browser practice tools', 'Thirty-one browser practice tools');

if (problems.length) { console.error('cp121 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp121 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

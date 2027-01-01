// cp119 cyber: Level 1 gets four runnable practice labs (host baseline, exposure and fix priority, verifying requests, the agent boundary) on the same seeded, control-set replay pattern as Levels 2 to 6,
// linked from the lessons they belong to. Exact-match edits to shared files, all-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp119.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 70)}`); else pending.set(f, s.replace(a, b)); };
for (const f of ['tools/cyber-l1-tools/labs-data.mjs', 'tools/cyber-l1-tools/labs.js', 'tools/cyber-l1-tools/pages.mjs', 'tools/test-cyber-l1-labs.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

const E = 'tools/cyber-level-course.mjs';
swap(E, "import { writeTools2 } from './cyber-l2-tools/pages.mjs';", "import { writeLabs1 } from './cyber-l1-tools/pages.mjs';\nimport { writeTools2 } from './cyber-l2-tools/pages.mjs';", "import { writeLabs1 } from");
swap(E, "labLinks: { 4: [['packets', 'Packet trace detective']], 6: [['matrix', 'Permission matrix tester']], 14: [['hash', 'Evidence hasher']] },",
  "labLinks: { 3: [['baseline', 'Host baseline and patching']], 4: [['packets', 'Packet trace detective']], 5: [['exposure', 'Exposure and fix priority']], 6: [['matrix', 'Permission matrix tester']], 8: [['exposure', 'Exposure and fix priority']], 11: [['verify', 'Verifying requests and sign-ins']], 12: [['verify', 'Verifying requests and sign-ins']], 13: [['boundary', 'The agent boundary']], 14: [['hash', 'Evidence hasher']] },",
  "3: [['baseline', 'Host baseline and patching']]");
swap(E, "['course/lab/hash/', 'Evidence hasher']] },", "['course/lab/hash/', 'Evidence hasher'], ['course/lab/baseline/', 'Host baseline and patching'], ['course/lab/exposure/', 'Exposure and fix priority'], ['course/lab/verify/', 'Verifying requests and sign-ins'], ['course/lab/boundary/', 'The agent boundary']] },", "['course/lab/baseline/', 'Host baseline and patching']");
swap(E, "toolDir: 'tools/cyber-l1-tools' },", "toolDir: 'tools/cyber-l1-tools', extraTools: writeLabs1 },", "extraTools: writeLabs1");
swap(E, "  (L.writeTools || writeTools)(L, out, w);\n", "  (L.writeTools || writeTools)(L, out, w);\n  if (L.extraTools) L.extraTools(L, out, w);\n", 'if (L.extraTools) L.extraTools(L, out, w);');
swap('package.json', 'node tools/test-cyber-l1.mjs &&', 'node tools/test-cyber-l1.mjs && node tools/test-cyber-l1-labs.mjs &&', 'node tools/test-cyber-l1-labs.mjs');

const CAT = 'site/training/catalog.json';
const s = read(CAT);
if (s !== null) {
  const A = 'Fifteen lessons, three practice tools and one growing security dossier.', B = 'Fifteen lessons, seven practice tools and one growing security dossier.';
  const C = 'Three practice tools let you read a trace, test a permission matrix and hash evidence in your browser.', D2 = 'Seven practice tools let you read a trace, test a permission matrix, hash evidence and replay cases against host, exposure, verification and agent-boundary controls in your browser.';
  if (!s.includes(B)) { if (count(s, A) !== 1 || count(s, C) !== 1) problems.push(CAT + ': Level 1 lead text has changed'); else pending.set(CAT, s.replace(A, B).replace(C, D2)); }
}
const DECK = 'site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html';
swap(DECK, 'Twenty-five browser practice tools', 'Twenty-nine browser practice tools', 'Twenty-nine browser practice tools');

if (problems.length) { console.error('cp119 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp119 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

// cp116 cyber: the 28-lesson course becomes a named course outside the six levels. It stops claiming to be "the online course for Level 2" (Level 2 has its own course),
// and the flag that said so (level: 2, supersededBy) is replaced by standalone: true. Exact-match edits, all-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp116.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 60)}`); else pending.set(f, s.replace(a, b)); };

swap('tools/build-catalog.mjs', "c.supersededBy ? 'Complete course'", "c.standalone ? 'Complete course'", "c.standalone ? 'Complete course'");
swap('tools/build-catalog.mjs', 'filter((c) => !c.supersededBy)', 'filter((c) => !c.standalone)', 'filter((c) => !c.standalone)');
swap('tools/catalog-html.mjs', "c.supersededBy ? ''", "c.standalone ? ''", "c.standalone ? ''");

const LEAD_OLD = ' This is the online course for Level 2 of Intellica’s Cyber Security Academy.';
const LEAD_NEW = ' It is a complete course in its own right, separate from the six levels; the academy page shows which of its lessons serve each level.';
const POS_NEW = 'A complete course in its own right, not one of the six levels. Its 28 lessons cover the ground of Levels 2 to 6 in one place, and each level course shares some of them (Level 2 shares eight).';
const f = 'site/training/catalog.json';
const s = read(f);
if (s !== null) {
  const cat = JSON.parse(s);
  const cy = cat.series.courses.find((x) => x.id === 'cybersecurity');
  if (!cy) problems.push(f + ': course cybersecurity not found');
  else if (!cy.standalone) {
    if (!cy.lead.endsWith(LEAD_OLD)) problems.push(f + ': cybersecurity lead has changed');
    else cy.lead = cy.lead.slice(0, -LEAD_OLD.length) + LEAD_NEW;
    cy.academyPosition = POS_NEW;
    delete cy.level; delete cy.supersededBy; cy.standalone = true;
    if (cat.featured.id === 'cybersecurity') { cat.featured.kicker = 'Cyber Security Academy · Complete course'; cat.featured.title = cy.title; }
    const tr = cat.tracks.find((t) => t.id === 'cyber');
    if (tr) tr.lead = 'Six levels for securing AI agents and the systems around them. The complete 28-lesson course stands beside them, and the academy page shows which of its lessons serve each level.';
    if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
  }
}

if (problems.length) { console.error('cp116 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [file, t] of pending) fs.writeFileSync(file, t);
console.log(`cp116 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

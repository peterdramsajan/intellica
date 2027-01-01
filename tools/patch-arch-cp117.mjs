#!/usr/bin/env node
// cp117 (arch lane): Level 3 (Quality, Decisions and Evaluation) grows from 20 to 26 lessons: five on verification of agent-built code and one on threat modelling and least privilege.
// The lessons are appended (training-private/quality-decisions/part5.mjs), so lessons 1 to 20 keep their numbers; two new modules come last in the catalogue.
// Shared edits, on the owner's instruction of 2026-12-14 ("you can't wait for anything from any other chat, you do what you need to do here and make notes for them to read and adjust"):
//   site/training/catalog.json (data), worker/cert-api.js (26 lessons, 130 questions), tools/level-health.js and tools/level-course.mjs (26 sections), tools/test-cert-api.mjs.
// Exact-match edits. Idempotent: skipped when the replacement is present; a missing anchor warns. Run from the repo root, then: npm run sync
import fs from 'node:fs';
let bad = 0;
const MODS = [
  { title: 'Verification: knowing it works', note: 'Choose tests by risk, guard boundaries and results, test the tests, review generated code and measure what the team can still explain.',
    lessons: ['Test Strategy for Agent-Built Code', 'Contract Tests and Frozen-Behaviour Tests', 'Testing Your Tests', 'Reviewing Generated Code', 'Comprehension Debt: Measuring It and Paying It Down'] },
  { title: 'Secure design basics', note: 'Mark trust boundaries, ask four questions about threats and give every person and agent only the access the work needs.',
    lessons: ['Threat Modelling, Least Privilege and Trust Boundaries'] },
];
const STEPS = ['Write a test strategy for your next delegated task', 'Guard one boundary and one critical output', 'Plant defects and add a negative control', 'Review one generated change against your record', 'Measure comprehension debt and plan to pay it down', 'Threat-model one flow and set least-privilege access'];
{
  const f = 'site/training/catalog.json';
  const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
  const e = j.ladder && j.ladder.levels.find((x) => x.id === 'quality-decisions');
  if (!e) { console.warn('skipped catalog.json: quality-decisions not found'); bad++; }
  else {
    let changed = false;
    for (const m of MODS) if (!e.modules.some((x) => x.title === m.title)) { e.modules.push(m); changed = true; }
    STEPS.forEach((s) => { if (!e.lab.steps.includes(s)) { e.lab.steps.push(s); changed = true; } });
    const sub = (o, k, a, b) => { if (o && typeof o[k] === 'string' && o[k].includes(a)) { o[k] = o[k].split(a).join(b); changed = true; } };
    sub(e, 'lead', 'Twenty lessons and a lab for each', 'Twenty-six lessons and a lab for each');
    sub(e.course, 'lead', 'Twenty lessons on stating quality in numbers, comparing options honestly, recording decisions and reviewing a design before it ships.', 'Twenty-six lessons on stating quality in numbers, comparing options honestly, recording decisions, reviewing a design before it ships, and checking, reviewing and securing code that agents write.');
    sub(e.course, 'lead', 'Across the twenty labs', 'Across the twenty-six labs');
    (e.course.method || []).forEach((m) => { sub(m, 'text', 'The twenty answers join into one record', 'The twenty-six answers join into one record'); });
    if (changed) { fs.writeFileSync(f, JSON.stringify(j, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log('patched ' + f); } else console.log('already patched ' + f);
  }
}
const swap = (f, a, b, why) => {
  if (!fs.existsSync(f)) { console.warn('skipped ' + f); bad++; return; }
  const s = fs.readFileSync(f, 'utf8');
  if (s.includes(b)) console.log('already patched ' + f);
  else if (!s.includes(a)) { console.warn('skipped ' + f + ': anchor not found (' + why + ')'); bad++; }
  else { fs.writeFileSync(f, s.split(a).join(b)); console.log('patched ' + f); }
};
swap('worker/cert-api.js', "'quality-decisions': { lessons: 20, sections: 20, checks: 6, questions: 100 }", "'quality-decisions': { lessons: 26, sections: 26, checks: 6, questions: 130 }", 'anchor changed?');
swap('tools/level-health.js', 'Array.from({ length: 20 }', 'Array.from({ length: 26 }', 'anchor changed?');
swap('tools/level-course.mjs', 'of 20 sections started', 'of 26 sections started', 'anchor changed?');
swap('tools/level-course.mjs', "sectionsTotal: 12', 'sectionsTotal: 20'", "sectionsTotal: 12', 'sectionsTotal: 26'", 'anchor changed?');
swap('tools/level-course.mjs', "rec.sections, 12, rec.sections >= 12', 'rec.sections, 20, rec.sections >= 20'", "rec.sections, 12, rec.sections >= 12', 'rec.sections, 26, rec.sections >= 26'", 'anchor changed?');
swap('tools/level-course.mjs', "'n <= 12', 'n <= 20'", "'n <= 12', 'n <= 26'", 'anchor changed?');
swap('tools/test-cert-api.mjs', "record: { lessons: 20, sections: 20, checks: 6, mastered: 70 } };\n  assert.equal((await call('POST', '/api/cert/issue', q, e2)).status, 200);", "record: { lessons: 26, sections: 26, checks: 6, mastered: 91 } };\n  assert.equal((await call('POST', '/api/cert/issue', q, e2)).status, 200);", 'anchor changed?');
swap('tools/test-cert-api.mjs', "assert.equal(total, 100, 'quiz total in the Level 3 course", "assert.equal(total, 130, 'quiz total in the Level 3 course", 'anchor changed?');
if (bad) console.warn(bad + ' warning(s): see above');

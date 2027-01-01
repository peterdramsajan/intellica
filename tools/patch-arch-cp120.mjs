#!/usr/bin/env node
// cp120 (arch lane): Level 4 (Agentic AI Architecture) grows from 16 to 24 lessons: seven on building with agents (delegation loop, briefs, bounded delegation, review evidence,
// change control, coordination, what stays human) and one on repair when the agent is wrong. Appended (training-private/agentic-architecture/part5.mjs), so lessons 1 to 16 keep their numbers;
// two new catalogue modules come last.
// Shared edits, on the owner's instruction of 2026-12-14 ("you can't wait for anything from any other chat, you do what you need to do here and make notes for them to read and adjust"):
//   site/training/catalog.json (data), worker/cert-api.js (24 lessons, 72 questions), tools/agent-health.js, tools/agent-course.mjs, tools/test-agent.mjs.
// Exact-match edits. Idempotent: skipped when the replacement is present; a missing anchor warns. Run from the repo root, then: npm run sync
import fs from 'node:fs';
let bad = 0;
const MODS = [
  { title: 'Building with agents', note: 'Run the delegation loop, write briefs an agent can execute, bound the work, record review as evidence, control change, coordinate several workers and keep the human decisions human.',
    lessons: ['The Delegation Loop: Plan, Run, Review, Correct, Update', 'Writing a Brief an Agent Can Execute', 'Bounded Delegation: Ownership, Declared Files, Protected Files', 'Review as Evidence: The Merge-Readiness Record', 'Change Control for Agent Work: Small, Reversible, Safe to Run Twice', 'Coordinating Several Agents or Teams: Interfaces, Requests, Collisions', 'What Stays Human: Decisions, Approvals, Claims'] },
  { title: 'When it goes wrong', note: 'Name the failure modes, detect them early, contain and revert, and repair the cause.',
    lessons: ['When the Agent Is Wrong: Failure Modes and Repair'] },
];
const STEPS = ['Run one delegation loop and update the instructions', 'Write and test a brief', 'Set the bounds for one task', 'Write a merge-readiness record', 'Make a change small, reversible and safe to rerun', 'Design the coordination rules for two workers', 'Decide what stays human and design the approval', 'Plan for the agent being wrong'];
{
  const f = 'site/training/catalog.json';
  const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
  const e = j.ladder && j.ladder.levels.find((x) => x.id === 'agentic-architecture');
  if (!e) { console.warn('skipped catalog.json: agentic-architecture not found'); bad++; }
  else {
    let changed = false;
    for (const m of MODS) if (!e.modules.some((x) => x.title === m.title)) { e.modules.push(m); changed = true; }
    STEPS.forEach((s) => { if (!e.lab.steps.includes(s)) { e.lab.steps.push(s); changed = true; } });
    const sub = (o, k, a, b) => { if (o && typeof o[k] === 'string' && o[k].includes(a)) { o[k] = o[k].split(a).join(b); changed = true; } };
    sub(e.course, 'lead', 'Sixteen lessons on choosing between workflows and agents, writing tools as contracts, setting autonomy and approval, giving coding agents architecture knowledge they can read, and turning rules into checks.', 'Twenty-four lessons on choosing between workflows and agents, writing tools as contracts, setting autonomy and approval, giving coding agents architecture knowledge they can read, turning rules into checks, and building with agents: briefs, bounds, review evidence, change control, coordination and repair.');
    sub(e.course, 'lead', 'Across the sixteen labs', 'Across the twenty-four labs');
    (e.course.method || []).forEach((m) => { sub(m, 'text', 'The sixteen answers join into one design', 'The twenty-four answers join into one design'); });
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
swap('worker/cert-api.js', "'agentic-architecture': { lessons: 16, sections: 16, checks: 6, questions: 48 }", "'agentic-architecture': { lessons: 24, sections: 24, checks: 6, questions: 72 }", 'anchor changed?');
swap('tools/agent-health.js', 'Array.from({ length: 16 }', 'Array.from({ length: 24 }', 'anchor changed?');
swap('tools/agent-health.js', 'All 16 section headings are present', 'All 24 section headings are present', 'anchor changed?');
swap('tools/agent-course.mjs', "of 16 sections started.'", "of 24 sections started.'", 'anchor changed?');
swap('tools/agent-course.mjs', ".replaceAll('sectionsTotal: 12', 'sectionsTotal: 16').replaceAll('rec.sections, 12, rec.sections >= 12', 'rec.sections, 16, rec.sections >= 16')", ".replaceAll('sectionsTotal: 12', 'sectionsTotal: 24').replaceAll('rec.sections, 12, rec.sections >= 12', 'rec.sections, 24, rec.sections >= 24')", 'anchor changed?');
swap('tools/agent-course.mjs', ".replaceAll('n <= 12', 'n <= 16')", ".replaceAll('n <= 12', 'n <= 24')", 'anchor changed?');
swap('tools/test-agent.mjs', "// course source: 16 lessons,", "// course source: 24 lessons,", 'anchor changed?');
swap('tools/test-agent.mjs', "for (const f of ['part1', 'part2', 'part3', 'part4'])", "for (const f of ['part1', 'part2', 'part3', 'part4', 'part5'])", 'anchor changed?');
swap('tools/test-agent.mjs', 'assert.equal(lessons.length, 16);', 'assert.equal(lessons.length, 24);', 'anchor changed?');
if (bad) console.warn(bad + ' warning(s): see above');

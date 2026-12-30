#!/usr/bin/env node
// cp111 (arch lane): Level 1 grows from 28 to 30 lessons (29 construction basics, 30 computing foundations self-check). Level 1 is then complete against its curriculum map.
// Shared edits as in cp104 and cp105, on the owner's instruction of 2026-12-14 to stop waiting for other chats: site/training/catalog.json (data edit), the Level 1 line of
// worker/cert-api.js and tools/foundations-health.js (exact match). Idempotent: safe to run twice; a missing anchor warns. Run from the repo root, then: npm run training
import fs from 'node:fs';
let bad = 0;
const NEW = ['Construction Basics: Writing and Reading Code Well', 'Computing Foundations: A Self-Check'];
const MOD = 'Software engineering at work';
{
  const f = 'site/training/catalog.json';
  const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
  const e = j.ladder && j.ladder.levels.find((x) => x.id === 'software-architecture-foundations');
  const mod = e && e.modules.find((m) => m.title === MOD);
  if (!e || !mod) { console.warn('skipped catalog.json: Level 1 entry or the module "' + MOD + '" not found (cp105 patch not applied?)'); bad++; }
  else {
    let changed = false;
    NEW.forEach((t) => { if (!mod.lessons.includes(t)) { mod.lessons.push(t); changed = true; } });
    NEW.forEach((t, i) => { const s = `Lesson ${29 + i}: ${t}`; if (!e.lab.steps.includes(s)) { e.lab.steps.push(s); changed = true; } });
    const sub = (o, k, a, b) => { if (o && typeof o[k] === 'string' && o[k].includes(a)) { o[k] = o[k].split(a).join(b); changed = true; } };
    sub(mod, 'note', 'Beyond the exam syllabus: review, delivery, planning, operations, interfaces, professional practice and a capstone staged build plan.', 'Beyond the exam syllabus: review, delivery, planning, operations, interfaces, professional practice, a capstone staged build plan, construction basics and a computing foundations self-check.');
    sub(e.lab, 'text', '28 sections in all', '30 sections in all');
    e.lab.checks = e.lab.checks.map((c) => { if (c === 'All 28 section headings are present') { changed = true; return 'All 30 section headings are present'; } return c; });
    sub(e, 'lead', 'Twenty-eight lessons, a hands-on lab', 'Thirty lessons, a hands-on lab');
    sub(e.course, 'lead', 'Twenty-eight lessons: fourteen follow the topics of the iSAQB Foundation curriculum, and fourteen on software engineering in practice go beyond the exam syllabus.', 'Thirty lessons: fourteen follow the topics of the iSAQB Foundation curriculum, and sixteen on software engineering in practice, construction and computing foundations go beyond the exam syllabus.');
    (e.course.method || []).forEach((m) => sub(m, 'text', 'The 28 sections join into one file', 'The 30 sections join into one file'));
    sub(j.ladder, 'lead', 'a 28-lesson foundations course', 'a 30-lesson foundations course');
    const ac = (j.academies || []).find((a) => a.id === 'architecture'); if (ac) sub(ac, 'lead', 'a 28-lesson foundations course', 'a 30-lesson foundations course');
    if (changed) { fs.writeFileSync(f, JSON.stringify(j, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log('patched ' + f); } else console.log('already patched ' + f);
  }
}
const swap = (f, a, b, why) => {
  if (!fs.existsSync(f)) { console.warn('skipped ' + f); bad++; return; }
  const s = fs.readFileSync(f, 'utf8');
  if (s.includes(b)) console.log('already patched ' + f);
  else if (!s.includes(a)) { console.warn('skipped ' + f + ': anchor not found (' + why + ')'); bad++; }
  else { fs.writeFileSync(f, s.replace(a, b)); console.log('patched ' + f); }
};
swap('worker/cert-api.js', "'software-architecture-foundations': { lessons: 28, sections: 28, checks: 6, questions: 140 }", "'software-architecture-foundations': { lessons: 30, sections: 30, checks: 6, questions: 150 }", 'cp105 patch not applied?');
swap('tools/foundations-health.js', 'Array.from({ length: 28 }', 'Array.from({ length: 30 }', 'cp105 patch not applied?');
swap('tools/foundations-health.js', "'All 28 section headings are present'", "'All 30 section headings are present'", 'cp105 patch not applied?');
process.exit(bad ? 1 : 0);

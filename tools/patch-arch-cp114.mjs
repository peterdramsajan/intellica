#!/usr/bin/env node
// cp114 (arch lane): Level 2 (Mastering arc42) grows from 19 to 22 lessons: three online-only lessons after "Agents as readers" (agent instruction files tested,
// handover documents, briefs and decision records). The live workshop deck is NOT touched: the lessons come from tools/arch-academy/arc42-extra.mjs.
// Shared edits, on the owner's instruction of 2026-12-14 ("you can't wait for anything from any other chat, you do what you need to do here and make notes for them to read and adjust"):
//   tools/build-course.mjs (extra-lessons hook), site/training/training.json (module order), worker/cert-api.js (22 lessons, 46 questions), tools/test-cert-api.mjs (record of 22).
// Exact-match edits. Idempotent: skipped when the replacement is present; a missing anchor warns. Run from the repo root, then: npm run training
import fs from 'node:fs';
let bad = 0;
function edit(f, pairs) {
  if (!fs.existsSync(f)) { console.warn('skipped ' + f + ': file not found'); bad++; return; }
  let t = fs.readFileSync(f, 'utf8'), changed = false;
  for (const [a, b] of pairs) {
    if (t.includes(b)) continue;
    if (!t.includes(a)) { console.warn('anchor missing in ' + f + ': ' + a.slice(0, 70)); bad++; continue; }
    t = t.replace(a, () => b); changed = true;
  }
  if (changed) { fs.writeFileSync(f, t); console.log('patched ' + f); } else console.log('already patched ' + f);
}

edit('tools/build-course.mjs', [
  [`function loadLab(dir, lessons) {
  const f = path.join(dir, 'lab.json');
  if (!fs.existsSync(f)) return null;
  const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
  const keys`,
  `/* Online-only lessons (tools/arch-academy/arc42-extra.mjs): inserted before the appendix, so the live workshop deck stays as it is. */
function addExtra(deck, quiz, extra) {
  let at = deck.slides.findIndex((s) => /^Appendix/.test(s.part));
  if (at < 0) at = deck.slides.length;
  const add = [];
  for (const x of extra) {
    x.id = slug(x.part);
    x.slides.forEach((s) => add.push({ part: x.part, t: s.t, o: !!s.o, e: s.e || 0, n: s.n || '', h: s.h }));
    quiz[x.id] = x.quiz;
  }
  deck.slides.splice(at, 0, ...add);
}

function loadLab(dir, lessons, extra = null) {
  const f = path.join(dir, 'lab.json');
  if (!fs.existsSync(f)) return null;
  const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (extra) {
    raw.sections.splice(raw.sections.findIndex((x) => x.key === 'notes'), 0, ...extra.SECTIONS);
    const after = raw.steps.findIndex((x) => x.id === 'part-14-agents-as-readers') + 1;
    raw.steps.splice(after, 0, ...extra.EXTRA.map((x) => ({ id: x.id, ...x.step })));
  }
  const keys`],
  [`    buildOne({ w, c, deck: loadDeck(dir), quiz: arcQuiz, lab: (lessons) => loadLab(dir, lessons), key: master });`,
  `    const extra = fs.existsSync('tools/arch-academy/arc42-extra.mjs') ? await import('./arch-academy/arc42-extra.mjs') : null;
    const deck = loadDeck(dir), quiz = { ...arcQuiz };
    if (extra) addExtra(deck, quiz, extra.EXTRA);
    buildOne({ w, c, deck, quiz, lab: (lessons) => loadLab(dir, lessons, extra), key: master });`],
]);

edit('site/training/training.json', [
  [`              "part-14-agents-as-readers",
              "part-15-close",
              "appendix-quiz-and-quick-card"
            ]
          }`,
  `              "part-14-agents-as-readers",
              "part-14b-agent-instruction-files-tested"
            ]
          },
          {
            "title": "Documents that agents and teams act on",
            "note": "Write handovers a cold reader can continue from, and briefs and decision records that stay true as the work changes.",
            "lessons": [
              "part-14c-handover-documents",
              "part-14d-briefs-and-decision-records"
            ]
          },
          {
            "title": "Finish",
            "note": "Assemble the whole document, run the health check and take it with you.",
            "lessons": [
              "part-15-close",
              "appendix-quiz-and-quick-card"
            ]
          }`],
]);

edit('worker/cert-api.js', [[`arc42: { lessons: 19, sections: 12, checks: 6, questions: 34 }`, `arc42: { lessons: 22, sections: 12, checks: 6, questions: 46 }`]]);
edit('tools/test-cert-api.mjs', [
  ['record: { lessons: 19, sections: 12, checks: 6, mastered: 30 }', 'record: { lessons: 22, sections: 12, checks: 6, mastered: 33 }'],
  ["{ lessons: 19, lessonsTotal: 19, sections: 12, sectionsTotal: 12, checks: 6, checksTotal: 6, mastered: 30, questions: 34 }", "{ lessons: 22, lessonsTotal: 22, sections: 12, sectionsTotal: 12, checks: 6, checksTotal: 6, mastered: 33, questions: 46 }"],
  ['{ lessons: 18 }, { sections: 11 }, { checks: 5 }, { mastered: 23 }', '{ lessons: 21 }, { sections: 11 }, { checks: 5 }, { mastered: 32 }'],
]);
if (bad) console.warn(bad + ' warning(s): see above');

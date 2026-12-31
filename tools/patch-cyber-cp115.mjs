// cp115 cyber: Level 6 grows from twenty-two to twenty-four lessons (risk transfer for agent incidents, operational resilience law and concentration risk) and gains three practice labs.
// Exact-match edits to shared files: the engine entry, the certificate counts, the certificate test and the Level 6 catalogue entry. All-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp115.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 60)}`); else pending.set(f, s.replace(a, b)); };
for (const f of ['training-private/cyber-level-6/part5.mjs', 'tools/cyber-l6-tools/labs-data.mjs', 'tools/cyber-l6-tools/pages.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. Engine: section count, reuse position of the reused capstone lesson (22 to 24), tool list and page writer. */
swap('tools/cyber-level-course.mjs', "health: 'tools/cyber-l6-health.js', sections: 22, reuse: { 18: 1, 19: 2, 20: 22 },", "health: 'tools/cyber-l6-health.js', sections: 24, reuse: { 18: 1, 19: 2, 20: 24 },", "health: 'tools/cyber-l6-health.js', sections: 24, reuse: { 18: 1, 19: 2, 20: 24 },");
swap('tools/cyber-level-course.mjs', "head: 'Governance file header', example: 'Asterion Group agent portfolio',\n      tools: [] },", "head: 'Governance file header', example: 'Asterion Group agent portfolio',\n      tools: [['course/lab/accept/', 'Risk acceptance and autonomy tiers'], ['course/lab/notify/', 'Regulatory notification decisions'], ['course/lab/concentrate/', 'Third-party concentration and exit']] },", "['course/lab/accept/', 'Risk acceptance and autonomy tiers']");
swap('tools/cyber-level-course.mjs', "toolDir: 'tools/cyber-l6-tools', writeTools: () => {} },", "toolDir: 'tools/cyber-l6-tools', writeTools: writeTools6 },", "toolDir: 'tools/cyber-l6-tools', writeTools: writeTools6 },");
swap('tools/cyber-level-course.mjs', "import { writeTools5 } from './cyber-l5-tools/pages.mjs';", "import { writeTools5 } from './cyber-l5-tools/pages.mjs';\nimport { writeTools6 } from './cyber-l6-tools/pages.mjs';", "import { writeTools6 } from './cyber-l6-tools/pages.mjs';");

/* 2. Certificate counts and test. */
swap('worker/cert-api.js', "'cyber-governance': { lessons: 22, sections: 22, checks: 6, questions: 104 }", "'cyber-governance': { lessons: 24, sections: 24, checks: 6, questions: 114 }", "'cyber-governance': { lessons: 24, sections: 24, checks: 6, questions: 114 }");
swap('tools/test-cert-api.mjs', "proof: proof(key('cyber-governance')), record: { lessons: 22, sections: 22, checks: 6, mastered: 80 } };", "proof: proof(key('cyber-governance')), record: { lessons: 24, sections: 24, checks: 6, mastered: 85 } };", "proof: proof(key('cyber-governance')), record: { lessons: 24, sections: 24, checks: 6, mastered: 85 } };");

/* 3. Catalogue entry (JSON edit). */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-governance');
    const T1 = 'Risk transfer: insurance and contractual allocation for agent incidents', T2 = 'Operational resilience law and concentration risk: critical third parties and exit';
    if (!e) problems.push(f + ': cyber-governance is missing');
    else if (!e.modules.some((m) => m.lessons.includes(T1))) {
      const r = (o, k, a, b) => { if (typeof o[k] !== 'string' || count(o[k], a) !== 1) problems.push(`${f}: wording anchor missing in ${k}: ${a.slice(0, 50)}`); else o[k] = o[k].replace(a, b); };
      r(e, 'lead', 'Twenty-two lessons and one governance file you defend at the end.', 'Twenty-four lessons, three design labs for risk acceptance, regulatory notification and third-party concentration, and one governance file you defend at the end.');
      r(e.lab, 'text', 'one lab section per lesson, twenty-two in all.', 'one lab section per lesson, twenty-four in all.');
      r(e.lab, 'text', 'You do not test real systems in the course.', 'Three design labs replay made-up governance decisions against the rules you choose. You do not test real systems in the course.');
      r(e.course, 'lead', 'Twenty-two concise lessons across six modules', 'Twenty-four concise lessons across six modules');
      r(e.course, 'lead', 'The twenty-two lab steps build one governance file', 'The twenty-four lab steps build one governance file');
      const mi = e.course.method.find((x) => x.title === 'One growing governance file');
      if (!mi) problems.push(f + ': the governance file method item is missing'); else r(mi, 'text', 'The twenty-two sections join', 'The twenty-four sections join');
      const m4 = e.modules.find((x) => x.title === 'Quantifying risk and managing suppliers');
      if (!m4) problems.push(f + ': module 4 not found');
      else {
        const q = m4.lessons.indexOf('Quantitative cyber risk and decision analysis'), sc = m4.lessons.indexOf('AI and software supply-chain governance');
        if (q < 0 || sc < 0) problems.push(f + ': lesson titles not found for insertion');
        else { m4.lessons.splice(sc + 1, 0, T2); m4.lessons.splice(q + 1, 0, T1); }
      }
      const st = e.lab.steps, newNo = (n) => (n <= 12 ? n : n <= 14 ? n + 1 : n + 2);
      const re = st.map((x) => { const mm = /^Lesson (\d+): (.*)$/.exec(x); if (!mm) { problems.push(f + ': unexpected lab step ' + x.slice(0, 40)); return x; } return `Lesson ${newNo(+mm[1])}: ${mm[2]}`; });
      re.splice(re.findIndex((x) => x.startsWith('Lesson 14: ')), 0, 'Lesson 13: Map agent loss scenarios to insurance and contract cover');
      re.splice(re.findIndex((x) => x.startsWith('Lesson 17: ')), 0, 'Lesson 16: Map concentration and write a tested exit plan');
      e.lab.steps = re;
      e.lab.checks = e.lab.checks.map((c) => c.replace('All 22 section headings', 'All 24 section headings'));
      if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
    }
  }
}

// arch's cp114 grew arc42 to 22 lessons (ISSUABLE) but left tools/test-hall.mjs on the old 19-lesson record, so npm test fails on main after cp114.
swap('tools/test-hall.mjs', 'const rec = { lessons: 19, sections: 12, checks: 6, mastered: 30 };', 'const rec = { lessons: 22, sections: 12, checks: 6, mastered: 36 };', 'const rec = { lessons: 22, sections: 12, checks: 6, mastered: 36 };');

if (problems.length) { console.error('cp115 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp115 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

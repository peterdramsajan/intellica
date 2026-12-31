// cp113 cyber: Level 5 grows from twenty to twenty-two lessons (automated red-team tooling, disclosure of vulnerabilities in agent systems) and gains three practice labs.
// Exact-match edits to shared files: the engine entry, the certificate counts, the certificate test and the Level 5 catalogue entry. All-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp113.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 60)}`); else pending.set(f, s.replace(a, b)); };
for (const f of ['training-private/cyber-level-5/part5.mjs', 'tools/cyber-l5-tools/labs-data.mjs', 'tools/cyber-l5-tools/pages.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. Engine: section count, reuse positions (16, 17, 18 become 17, 18, 19), tool list, page writer. */
swap('tools/cyber-level-course.mjs', "health: 'tools/cyber-l5-health.js', sections: 20, reuse: { 16: 2, 23: 16, 24: 17, 21: 18 },", "health: 'tools/cyber-l5-health.js', sections: 22, reuse: { 16: 2, 23: 17, 24: 18, 21: 19 },", "health: 'tools/cyber-l5-health.js', sections: 22, reuse: { 16: 2, 23: 17, 24: 18, 21: 19 },");
swap('tools/cyber-level-course.mjs', "labFor: 'Build your own engagement file', store: 'iwu-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Engagement file header', example: 'Quayside Repairs agent platform',\n      tools: [] },", "labFor: 'Build your own engagement file', store: 'iwu-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Engagement file header', example: 'Quayside Repairs agent platform',\n      tools: [['course/lab/roe/', 'Engagement authorisation and rules of engagement'], ['course/lab/measure/', 'Honest measurement of attack success'], ['course/lab/disclose/', 'Disclosure of a vulnerability in someone else’s component']] },", "['course/lab/roe/', 'Engagement authorisation and rules of engagement']");
swap('tools/cyber-level-course.mjs', "toolDir: 'tools/cyber-l5-tools', writeTools: () => {} },", "toolDir: 'tools/cyber-l5-tools', writeTools: writeTools5 },", "toolDir: 'tools/cyber-l5-tools', writeTools: writeTools5 },");
swap('tools/cyber-level-course.mjs', "import { writeTools4 } from './cyber-l4-tools/pages.mjs';", "import { writeTools4 } from './cyber-l4-tools/pages.mjs';\nimport { writeTools5 } from './cyber-l5-tools/pages.mjs';", "import { writeTools5 } from './cyber-l5-tools/pages.mjs';");

/* 2. Certificate counts and test. */
swap('worker/cert-api.js', "'cyber-assurance': { lessons: 20, sections: 20, checks: 6, questions: 92 }", "'cyber-assurance': { lessons: 22, sections: 22, checks: 6, questions: 102 }", "'cyber-assurance': { lessons: 22, sections: 22, checks: 6, questions: 102 }");
swap('tools/test-cert-api.mjs', "proof: proof(key('cyber-assurance')), record: { lessons: 20, sections: 20, checks: 6, mastered: 70 } };", "proof: proof(key('cyber-assurance')), record: { lessons: 22, sections: 22, checks: 6, mastered: 75 } };", "proof: proof(key('cyber-assurance')), record: { lessons: 22, sections: 22, checks: 6, mastered: 75 } };");

/* 3. Catalogue entry (JSON edit). */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-assurance');
    const T1 = 'Automated red-team tooling: scanners, harnesses and what they cannot prove', T2 = 'Disclosure and coordinated reporting for vulnerabilities in agent systems';
    if (!e) problems.push(f + ': cyber-assurance is missing');
    else if (!e.modules.some((m) => m.lessons.includes(T1))) {
      const r = (o, k, a, b) => { if (typeof o[k] !== 'string' || count(o[k], a) !== 1) problems.push(`${f}: wording anchor missing in ${k}: ${a.slice(0, 50)}`); else o[k] = o[k].replace(a, b); };
      r(e, 'lead', 'Twenty lessons and one engagement file you defend at the end.', 'Twenty-two lessons, three design labs for the rules of engagement, honest measurement and disclosure, and one engagement file you defend at the end.');
      r(e.lab, 'text', 'one lab section per lesson, twenty in all.', 'one lab section per lesson, twenty-two in all.');
      r(e.lab, 'text', 'You do not test real systems in the course.', 'Three design labs replay made-up cases against the rules you choose. You do not test real systems in the course.');
      r(e.course, 'lead', 'Twenty concise lessons across six modules', 'Twenty-two concise lessons across six modules');
      const mi = e.course.method.find((x) => x.title === 'One growing engagement file');
      if (!mi) problems.push(f + ': the engagement file method item is missing'); else r(mi, 'text', 'The twenty sections join', 'The twenty-two sections join');
      const mod = (t) => e.modules.find((x) => x.title === t);
      const a = mod('Attack paths, injection and tools'), b = mod('Assurance and reporting');
      if (!a || !b) problems.push(f + ': module titles not found');
      else {
        const i = a.lessons.indexOf('Tool misuse and authorization bypass testing');
        if (i < 0 || !b.lessons.includes('Findings, severity, reporting and retest')) problems.push(f + ': lesson titles not found for insertion');
        else { a.lessons.splice(i + 1, 0, T1); b.lessons.push(T2); }
      }
      const st = e.lab.steps, newNo = (n) => (n < 10 ? n : n + 1);
      const re = st.map((x) => { const mm = /^Lesson (\d+): (.*)$/.exec(x); if (!mm) { problems.push(f + ': unexpected lab step ' + x.slice(0, 40)); return x; } return `Lesson ${newNo(+mm[1])}: ${mm[2]}`; });
      re.splice(re.findIndex((x) => x.startsWith('Lesson 11: ')), 0, 'Lesson 10: Plan, run and report an automated test honestly');
      re.push('Lesson 22: Write a disclosure report and plan for a supplier vulnerability');
      e.lab.steps = re;
      e.lab.checks = e.lab.checks.map((c) => c.replace('All 20 section headings', 'All 22 section headings'));
      if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
    }
  }
}

if (problems.length) { console.error('cp113 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp113 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

// cp112 cyber: Level 4 grows from eighteen to twenty lessons (threat intelligence for agent systems, safe automated response) and gains three practice labs.
// Exact-match edits to shared files: the engine entry, the certificate counts, the certificate test and the Level 4 catalogue entry. All-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp112.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 60)}`); else pending.set(f, s.replace(a, b)); };
for (const f of ['training-private/cyber-level-4/part5.mjs', 'tools/cyber-l4-tools/labs-data.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. Engine: section count, reuse position of the reused containment lesson (12 to 13) and tool list. */
swap('tools/cyber-level-course.mjs', "health: 'tools/cyber-l4-health.js', sections: 18, reuse: { 15: 3, 25: 5, 17: 12 },", "health: 'tools/cyber-l4-health.js', sections: 20, reuse: { 15: 3, 25: 5, 17: 13 },", "health: 'tools/cyber-l4-health.js', sections: 20, reuse: { 15: 3, 25: 5, 17: 13 },");
swap('tools/cyber-level-course.mjs', "tools: [['course/lab/incident/', 'The agent incident (Range lab)']] },", "tools: [['course/lab/incident/', 'The agent incident (Range lab)'], ['course/lab/detect/', 'Detection rules against agent traces'], ['course/lab/respond/', 'Automated response guardrails'], ['course/lab/intel/', 'Handling threat intelligence']] },", "['course/lab/detect/', 'Detection rules against agent traces']");

/* 2. Certificate counts and test. */
swap('worker/cert-api.js', "'cyber-operations': { lessons: 18, sections: 18, checks: 6, questions: 84 }", "'cyber-operations': { lessons: 20, sections: 20, checks: 6, questions: 94 }", "'cyber-operations': { lessons: 20, sections: 20, checks: 6, questions: 94 }");
swap('tools/test-cert-api.mjs', "proof: proof(key('cyber-operations')), record: { lessons: 18, sections: 18, checks: 6, mastered: 60 } };", "proof: proof(key('cyber-operations')), record: { lessons: 20, sections: 20, checks: 6, mastered: 70 } };", "proof: proof(key('cyber-operations')), record: { lessons: 20, sections: 20, checks: 6, mastered: 70 } };");

/* 2b. Arch's cp111 completed Level 1 (lessons 29 and 30 fill the CON and FND areas), so its curriculum-map test, which still expects those two areas to have no live lesson, fails on main.
   Owner instruction (2026-12-14, repeated 2026-12-30): do not wait for other chats; patch and leave a note. The note is docs/board/REQ-0303-arch-curriculum-map-test.md. */
swap('tools/test-arch-curriculum-map.mjs', "assert.deepEqual(gaps, ['CON', 'FND']);", "assert.deepEqual(gaps, []);", "assert.deepEqual(gaps, []);");

/* 3. Catalogue entry (JSON edit). */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-operations');
    if (!e) problems.push(f + ': cyber-operations is missing');
    else if (!e.modules.some((m) => m.lessons.includes('Threat intelligence for agent systems: ATLAS, indicators and sharing'))) {
      const r = (o, k, a, b) => { if (typeof o[k] !== 'string' || count(o[k], a) !== 1) problems.push(`${f}: wording anchor missing in ${k}: ${a.slice(0, 50)}`); else o[k] = o[k].replace(a, b); };
      r(e, 'lead', 'Eighteen lessons, a Range lab that runs a seeded incident against the clock,', 'Twenty lessons, a Range lab that runs a seeded incident against the clock, three design labs for detection rules, automated response and threat intelligence,');
      r(e.lab, 'text', 'one lab section per lesson, eighteen in all.', 'one lab section per lesson, twenty in all.');
      r(e.lab, 'text', 'One lab is a Range lab that runs a seeded incident against the clock.', 'One lab is a Range lab that runs a seeded incident against the clock, and three design labs replay made-up cases against the controls you choose.');
      r(e.course, 'lead', 'Eighteen concise lessons across five modules', 'Twenty concise lessons across five modules');
      r(e.course, 'lead', 'The eighteen lab steps build one operations dossier.', 'The twenty lab steps build one operations dossier.');
      const m = e.course.method.find((x) => x.title === 'One growing dossier');
      if (!m) problems.push(f + ': the dossier method item is missing'); else r(m, 'text', 'The eighteen sections join', 'The twenty sections join');
      const mod = (t) => e.modules.find((x) => x.title === t);
      const det = mod('Detection engineering'), inc = mod('Forensics, containment and recovery');
      if (!det || !inc) problems.push(f + ': module titles not found');
      else {
        const iRM = det.lessons.indexOf('Runtime Monitors and Honest Detection'), iGC = inc.lessons.indexOf('Graduated containment: the action ladder and the Range lab');
        if (iRM < 0 || iGC < 0) problems.push(f + ': lesson titles not found for insertion');
        else { det.lessons.splice(iRM + 1, 0, 'Threat intelligence for agent systems: ATLAS, indicators and sharing'); inc.lessons.splice(iGC + 1, 0, 'Automated response and playbooks with guardrails'); }
      }
      const st = e.lab.steps, newNo = (n) => (n <= 5 ? n : n <= 13 ? n + 1 : n + 2);
      const re = st.map((x) => { const mm = /^Lesson (\d+): (.*)$/.exec(x); if (!mm) { problems.push(f + ': unexpected lab step ' + x.slice(0, 40)); return x; } return `Lesson ${newNo(+mm[1])}: ${mm[2]}`; });
      const at = (n) => re.findIndex((x) => x.startsWith(`Lesson ${n}: `));
      re.splice(at(7), 0, 'Lesson 6: Turn one shared report into a mapped, graded and tested detection');
      re.splice(at(16), 0, 'Lesson 15: Design a safe automated response for two detections');
      e.lab.steps = re;
      e.lab.checks = e.lab.checks.map((c) => c.replace('All 18 section headings', 'All 20 section headings'));
      if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
    }
  }
}

if (problems.length) { console.error('cp112 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp112 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

// cp110 cyber: Level 3 grows from sixteen to nineteen lessons (policy architecture, key management and workload identity, hazard analysis) and gains three practice labs.
// Exact-match edits to shared files: the engine entry, the certificate counts, the certificate test and the Level 3 catalogue entry. All-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp110.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once: ${a.slice(0, 60)}`); else pending.set(f, s.replace(a, b)); };
for (const f of ['training-private/cyber-level-3/part5.mjs', 'tools/cyber-l3-tools/labs-data.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. Engine: section count and tool list. */
swap('tools/cyber-level-course.mjs', "health: 'tools/cyber-l3-health.js', sections: 16,", "health: 'tools/cyber-l3-health.js', sections: 19,", "health: 'tools/cyber-l3-health.js', sections: 19,");
swap('tools/cyber-level-course.mjs', "tools: [['course/lab/cascade/', 'The agent platform under load (Range lab)']] },\n    sectionsWord: 'sections', headingExample: '## 1. Architecture", "tools: [['course/lab/cascade/', 'The agent platform under load (Range lab)'], ['course/lab/authority/', 'Authority graph and delegation'], ['course/lab/policy/', 'Policy decision and enforcement point'], ['course/lab/bus/', 'Agent message bus']] },\n    sectionsWord: 'sections', headingExample: '## 1. Architecture", "['course/lab/authority/', 'Authority graph and delegation']");

/* 2. Certificate counts. */
swap('worker/cert-api.js', "'cyber-architect': { lessons: 16, sections: 16, checks: 6, questions: 68 }", "'cyber-architect': { lessons: 19, sections: 19, checks: 6, questions: 83 }", "'cyber-architect': { lessons: 19, sections: 19, checks: 6, questions: 83 }");
swap('tools/test-cert-api.mjs', "record: { lessons: 16, sections: 16, checks: 6, mastered: 50 } };\n  const ok = await call('POST', '/api/cert/issue', ca, e3);\n  assert.equal(ok.status, 200, JSON.stringify(ok.body));\n  for (const other of ['cybersecurity', 'cyber-foundations', 'cyber-application']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e3)).status, 403, other + ' key does not claim a Level 3 certificate');", "record: { lessons: 19, sections: 19, checks: 6, mastered: 60 } };\n  const ok = await call('POST', '/api/cert/issue', ca, e3);\n  assert.equal(ok.status, 200, JSON.stringify(ok.body));\n  for (const other of ['cybersecurity', 'cyber-foundations', 'cyber-application']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e3)).status, 403, other + ' key does not claim a Level 3 certificate');", "record: { lessons: 19, sections: 19, checks: 6, mastered: 60 } };");

/* 3. Catalogue entry (JSON edit). */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-architect');
    if (!e) problems.push(f + ': cyber-architect is missing');
    else if (e.modules.length !== 6) {
      const r = (o, k, a, b) => { if (typeof o[k] !== 'string' || count(o[k], a) !== 1) problems.push(`${f}: wording anchor missing in ${k}: ${a.slice(0, 50)}`); else o[k] = o[k].replace(a, b); };
      r(e, 'lead', 'Sixteen lessons, a Range lab you run against a seeded traffic spike, and one architecture dossier you defend at the end.', 'Nineteen lessons, a Range lab you run against a seeded traffic spike, three design labs for delegated authority, policy enforcement and the agent message bus, and one architecture dossier you defend at the end.');
      r(e.lab, 'text', 'one lab section per lesson, sixteen in all.', 'one lab section per lesson, nineteen in all.');
      r(e.lab, 'text', 'One lab is a Range lab that runs a simulated platform against a seeded traffic spike.', 'One lab is a Range lab that runs a simulated platform against a seeded traffic spike, and three design labs replay made-up cases against the controls you choose.');
      r(e.course, 'lead', 'Sixteen concise lessons across five modules', 'Nineteen concise lessons across six modules');
      r(e.course, 'lead', 'The sixteen lab steps build one architecture dossier.', 'The nineteen lab steps build one architecture dossier.');
      r(e.course, 'lead', 'against a seeded traffic spike and a slow tool in your browser.', 'against a seeded traffic spike and a slow tool in your browser. Three design labs let you choose the controls for delegated authority, a policy decision and enforcement point, and an agent message bus, and replay nine made-up cases against them.');
      const m = e.course.method.find((x) => x.title === 'One growing dossier');
      if (!m) problems.push(f + ': the dossier method item is missing'); else r(m, 'text', 'The sixteen sections join', 'The nineteen sections join');
      e.outcomes.push({ title: 'Own policy, keys and hazards', text: 'Separate decision from enforcement, give every agent one identity with short-lived scoped tokens, and find unsafe actions before an attacker or a bug does.' });
      const mods = e.modules, t = (m0) => mods.findIndex((x) => x.title === m0);
      const last = mods[t('Assurance and defence')];
      if (!last) problems.push(f + ': the Assurance and defence module is missing');
      else {
        const lessons = last.lessons;
        const rt = lessons.splice(0, 2);
        const policyMod = { title: 'Policy, keys and hazards', note: 'Enforcement outside the model, identity and keys, and hazard analysis.', lessons: [...rt, 'Policy architecture: decision points, enforcement points and the policy lifecycle', 'Key management, workload identity and trust federation', 'Hazard analysis for agent actions: losses, unsafe actions and safe states'] };
        last.title = 'Assurance and defence'; last.note = 'Safety cases, NIST mapping and the defence.';
        mods.splice(mods.indexOf(last), 0, policyMod);
      }
      const st = e.lab.steps;
      const i14 = st.findIndex((x) => x.startsWith('Lesson 14: ')), i15 = st.findIndex((x) => x.startsWith('Lesson 15: ')), i16 = st.findIndex((x) => x.startsWith('Lesson 16: '));
      if (i14 < 0 || i15 < 0 || i16 < 0) problems.push(f + ': lab steps 14 to 16 missing');
      else {
        st[i14] = st[i14].replace('Lesson 14: ', 'Lesson 17: '); st[i15] = st[i15].replace('Lesson 15: ', 'Lesson 18: '); st[i16] = st[i16].replace('Lesson 16: ', 'Lesson 19: ');
        st.splice(i14, 0, 'Lesson 14: Design the policy architecture for one sensitive tool', 'Lesson 15: Design workload identity, key hierarchy, token chain and federation', 'Lesson 16: Run a hazard analysis for one agent action');
      }
      e.lab.checks = e.lab.checks.map((c) => c.replace('All 16 section headings', 'All 19 section headings'));
      if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
    }
  }
}

if (problems.length) { console.error('cp110 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp110 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

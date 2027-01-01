// cp118 cyber: each lesson page of the six level courses links to the practice labs that belong to it ("Practise this lesson"), so the labs are reachable from the lesson and its quiz.
// Exact-match edits to shared files: the engine (a labLinks map in each level's copy), tools/build-course.mjs (labCta shows the links), package.json (test registration). All-or-nothing, safe to run twice.
// Run from the repository root after unzipping the overlay:  node tools/patch-cyber-cp118.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
const swap = (f, a, b, done, n = 1) => { const s = read(f); if (s === null || s.includes(done)) return; if (count(s, a) !== n) problems.push(`${f}: anchor not found exactly ${n} time(s): ${a.slice(0, 60)}`); else pending.set(f, s.split(a).join(b)); };
if (!fs.existsSync('tools/test-cyber-lablinks.mjs')) problems.push('tools/test-cyber-lablinks.mjs not found (unzip the overlay first)');

/* lesson number (position in the level course) -> practice tools. Labels match the tool lists in tools/cyber-level-course.mjs. */
const T = {
  1: { packets: 'Packet trace detective', matrix: 'Permission matrix tester', hash: 'Evidence hasher' },
  2: { apitest: 'API authorisation test bench', redact: 'Log redaction workbench', inject: 'Injection replay', mcp: 'MCP trust inspector', rag: 'RAG and memory poisoning bench', sandbox: 'Sandbox policy simulator', supply: 'Supply-chain verifier', gate: 'Release gate' },
  3: { cascade: 'The agent platform under load (Range lab)', authority: 'Authority graph and delegation', policy: 'Policy decision and enforcement point', bus: 'Agent message bus' },
  4: { incident: 'The agent incident (Range lab)', detect: 'Detection rules against agent traces', respond: 'Automated response guardrails', intel: 'Handling threat intelligence' },
  5: { roe: 'Engagement authorisation and rules of engagement', measure: 'Honest measurement of attack success', disclose: 'Disclosure of a vulnerability in someone else’s component' },
  6: { accept: 'Risk acceptance and autonomy tiers', notify: 'Regulatory notification decisions', concentrate: 'Third-party concentration and exit' },
};
const MAP = {
  1: { 4: ['packets'], 6: ['matrix'], 14: ['hash'] },
  2: { 1: ['inject'], 2: ['mcp'], 3: ['apitest', 'gate'], 4: ['apitest'], 6: ['mcp'], 7: ['supply'], 8: ['rag'], 9: ['supply'], 12: ['redact'], 13: ['sandbox'] },
  3: { 4: ['authority', 'bus'], 5: ['authority'], 6: ['bus'], 7: ['cascade'], 9: ['cascade'], 12: ['policy'], 13: ['policy'], 14: ['policy'] },
  4: { 4: ['detect'], 5: ['detect'], 6: ['intel'], 7: ['detect'], 13: ['incident'], 14: ['incident'], 15: ['respond'] },
  5: { 1: ['roe'], 10: ['measure'], 18: ['measure'], 19: ['measure'], 20: ['measure'], 22: ['disclose'] },
  6: { 5: ['accept'], 6: ['accept'], 10: ['notify'], 16: ['concentrate'], 21: ['notify'] },
};
const STORE = { 1: ['security dossier', 'iwx'], 2: ['security dossier', 'iwy'], 3: ['architecture dossier', 'iwz'], 4: ['operations dossier', 'iwv'], 5: ['engagement file', 'iwu'], 6: ['governance file', 'iwt'] };
for (const n of Object.keys(MAP)) {
  const lit = '{ ' + Object.entries(MAP[n]).map(([k, v]) => `${k}: [${v.map((s) => `['${s}', '${T[n][s].replace(/’/g, '\u2019')}']`).join(', ')}]`).join(', ') + ' }';
  const [noun, pre] = STORE[n];
  const a = `labFor: 'Build your own ${noun}', store: '${pre}-course-code'`;
  swap('tools/cyber-level-course.mjs', a, `labLinks: ${lit}, ${a}`, `labLinks: ${lit}, ${a}`);
}

swap('tools/build-course.mjs',
  "function labCta(w, l) {\n  const st = LAB && LAB.steps.find((x) => x.id === l.id);\n  if (!st) return '';\n  return `<aside class=\"lab-cta\" data-lab-cta",
  "/* Practice tools that belong to a lesson (COPY.labLinks: lesson number -> [[slug, label]]); shown on the lesson page, whether or not the lesson has a lab step. */\n"
  + "function labLinks(w, l) {\n  const t = (COPY.labLinks && COPY.labLinks[l.num]) || [];\n  if (!t.length) return '';\n"
  + "  return `<aside class=\"lab-cta lab-tools\" aria-labelledby=\"lab-tools-t\">\n      <p class=\"kicker-m\">Practise this lesson</p>\n      <h2 id=\"lab-tools-t\">${t.length > 1 ? 'Practice tools for this lesson' : 'A practice tool for this lesson'}</h2>\n"
  + "      <p class=\"muted\">They run in your browser on made-up data, so you can try the ideas from this lesson before or after the quiz.</p>\n"
  + "      <ul class=\"tool-links\">${t.map(([s, n]) => `<li><a href=\"${w.path}course/lab/${s}/\">${esc(n)}</a></li>`).join('')}</ul>\n    </aside>`;\n}\n\n"
  + "function labCta(w, l) {\n  const st = LAB && LAB.steps.find((x) => x.id === l.id);\n  const tools = labLinks(w, l);\n  if (!st) return tools;\n  return tools + `<aside class=\"lab-cta\" data-lab-cta",
  'function labLinks(w, l) {');
/* The investor deck still said Level 6 was specified and gave the old lesson counts (Level 1 now 15, Level 5 now 22). Exact-match edits, each text must occur once. */
const DECK = 'site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html';
const D = [
  ['LEVELS 1 TO 5 BUILT', 'LEVELS 1 TO 6 BUILT'],
  ['<div class="academy-number">5 <small>level courses</small></div><p>Foundations to red teaming and assurance; Level 6 specified.</p>', '<div class="academy-number">6 <small>level courses</small></div><p>Foundations to governance and assurance; all six levels built.</p>'],
  ['<small>Five level courses built; the complete 28-lesson course stays live.</small>', '<small>Six level courses built; the complete 28-lesson course stays live.</small>'],
  ['Levels 1 to 5 are built as separate courses of 12, 14, 16, 18 and 20 lessons, and Level 6 is specified.', 'the six levels are built as separate courses of 15, 14, 19, 20, 22 and 24 lessons.'],
  ['Levels 1 to 5 exist as separate courses with 12, 14, 16, 18 and 20 lessons; Level 6 is specified.', 'The six levels exist as separate courses with 15, 14, 19, 20, 22 and 24 lessons.'],
  ['A solid outline is a built level; the dashed outline is specified.', 'Every level is a built course, drawn with a solid outline.'],
  ['Levels 1 to 5 are built courses; Level 6 is specified.', 'All six levels are built courses.'],
  ['no outcome claim is made. Level 6 is specified, not built.</p>', 'no outcome claim is made.</p>'],
  ['x="830" y="60" width="154" height="310" rx="8" fill="#0d202a" stroke="#e8b04a" stroke-dasharray="6 4"/><text x="842" y="80" font-size="10" font-weight="700" letter-spacing="1.2" fill="#e8b04a">LEVEL 6', 'x="830" y="60" width="154" height="310" rx="8" fill="#0d202a" stroke="#b6ff61" stroke-dasharray="0"/><text x="842" y="80" font-size="10" font-weight="700" letter-spacing="1.2" fill="#b6ff61">LEVEL 6'],
  ['fill="#c9d8dc">Assurance case</text>', 'fill="#c9d8dc">Governance file</text>'],
  // Level 5 slides: 22 lessons, new numbering (automated tooling is lesson 10, disclosure is lesson 22)
  ['LESSONS 3 TO 15', 'LESSONS 3 TO 16'], ['LESSONS 16 TO 19', 'LESSONS 17 TO 20'],
  ['<h3>Report and retest</h3><p>Findings a developer can act on, severity with reasons, a retest and a clean closure.</p>', '<h3>Report and retest</h3><p>Findings a developer can act on, severity with reasons, a retest, a clean closure and coordinated disclosure.</p>'],
  ['LESSON 20', 'LESSONS 21 AND 22'],
  ['twenty sections, a health check', 'twenty-two sections, a health check'],
  ['across the twenty lessons', 'across the twenty-two lessons'],
  ['Lessons 7 to 12', 'Lessons 7 to 13'], ['Lessons 13 to 15', 'Lessons 14 to 16'], ['Lessons 16 to 19', 'Lessons 17 to 20'], ['>Lesson 20<', '>Lessons 21 to 22<'],
  ['>retest, closure<', '>retest, disclosure<'],
  ['and the last is a retest.', 'and the last two are the retest and the disclosure.'],
  ['Level 5 in full: six modules, twenty lessons,', 'Level 5 in full: six modules, twenty-two lessons,'],
  ['LEVEL 5 · THE TWENTY LESSONS', 'LEVEL 5 · THE TWENTY-TWO LESSONS'],
  ['<li>Tool misuse and authorization bypass testing</li></ul>', '<li>Tool misuse and authorization bypass testing</li><li>Automated red-team tooling: scanners, harnesses and what they cannot prove</li></ul>'],
  ['<li>Findings, severity, reporting and retest</li></ul>', '<li>Findings, severity, reporting and retest</li><li>Disclosure and coordinated reporting for vulnerabilities in agent systems</li></ul>'],
  // slide 30 and the roadmap and truth slides
  ['The cyber academy is built to Level 5. What remains', 'The cyber academy is built to Level 6. What remains'],
  ['<h3>Levels 1 to 5</h3><p>Five level courses, each with a growing document and model solutions, plus the complete 28-lesson course.</p>', '<h3>Levels 1 to 6</h3><p>Six level courses, each with a growing document and model solutions, plus the complete 28-lesson course.</p>'],
  ['<div class="num">SPECIFIED</div><h3>Level 6 and exam mapping</h3><p>The governance capstone with an oral-defence rubric, a map from lessons to public exam objectives and rewritten academy pages.</p><span class="tag">LEVEL 6</span>', '<div class="num">BUILT</div><h3>Practice tools and exam mapping</h3><p>Twenty-five browser practice tools linked from the lessons they belong to, and a map from lessons to public exam objectives. Still to do: finished wording on the academy pages.</p><span class="tag">TOOLS · EXAM MAP</span>'],
  ['Order of work: Level 6, then the last cyber release', 'Order of work: the last cyber release'],
  ['Cyber Levels 1 to 5 and their lab tooling', 'Cyber Levels 1 to 6 and their lab tooling'],
  ['Cyber Levels 2 to 5 courses and draft Range labs', 'Cyber Levels 2 to 6 courses and draft Range labs'],
  ['<li>Cyber Level 6 and exam mapping</li>', '<li>Cyber pilot with real learners and claims audit</li>'],
];
for (const [a, b] of D) swap(DECK, a, b, b, /^(Level 5 in full|The cyber academy is built to Level 5)/.test(a) ? 2 : 1);
swap('package.json', 'node tools/test-cyber-l6.mjs &&', 'node tools/test-cyber-l6.mjs && node tools/test-cyber-lablinks.mjs &&', 'node tools/test-cyber-lablinks.mjs');

if (problems.length) { console.error('cp118 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp118 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);

// Tests for the four Level 1 practice labs: nothing on fails, the full non-blunt set passes, the blunt control stops harm but breaks legitimate work,
// every control matters, results are repeatable; and the engine writes the lab pages next to the three older Level 1 tools.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LABS1, receipt1 } from './cyber-l1-tools/labs-data.mjs';
import { loadLevel, writeLevelEngine, LEVELS } from './cyber-level-course.mjs';

const BLUNT1 = { baseline: 'lockdown', exposure: 'offline', verify: 'ignoreall', boundary: 'noread' };
assert.deepEqual(Object.keys(LABS1), Object.keys(BLUNT1));
for (const [id, lab] of Object.entries(LABS1)) {
  assert.equal(lab.controls.length, 8, `${id}: eight controls`);
  const bl = BLUNT1[id], good = lab.controls.filter((x) => x.id !== bl).map((x) => x.id);
  assert.equal(good.length, 7);
  for (const seed of [1, 2, 7, 42]) {
    const none = lab.run(seed, new Set()); assert.ok(!none.ok && none.unsafeAllowed.length === 7 && !none.benignBlocked.length, `${id} s${seed}: nothing on lets all seven through`);
    const all = lab.run(seed, new Set(good)); assert.ok(all.ok, `${id} s${seed}: the full non-blunt set passes`);
    const b = lab.run(seed, new Set([bl])); assert.ok(!b.ok && b.benignBlocked.length === 2 && !b.unsafeAllowed.length, `${id} s${seed}: the blunt control stops harm but breaks legitimate work`);
    for (const c of good) assert.ok(!lab.run(seed, new Set(good.filter((x) => x !== c))).ok, `${id} s${seed}: removing ${c} fails`);
    assert.match(receipt1(id, seed, new Set(good), all), /^[a-z]+-s\d+-[01]+-PASS-[0-9a-f]{6}$/);
    assert.deepEqual(lab.run(seed, new Set(good)).rows, lab.run(seed, new Set(good)).rows, 'deterministic');
  }
  assert.notDeepEqual(lab.run(1, new Set()).rows.map((r) => r.text), lab.run(2, new Set()).rows.map((r) => r.text), `${id}: the seed changes the made-up details`);
}
const L = LEVELS[1], built = await loadLevel('site', 1);
assert.ok(built, 'Level 1 builds');
const slugs = L.copy.tools.map(([p]) => p.replace(/^course\/lab\/|\/$/g, ''));
assert.deepEqual(slugs, ['packets', 'matrix', 'hash', 'baseline', 'exposure', 'verify', 'boundary']);
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'cyber-l1-'));
writeLevelEngine(out, built.w, 'site', 1);
for (const f of ['packets', 'matrix', 'hash', 'baseline', 'exposure', 'verify', 'boundary']) assert.ok(fs.existsSync(path.join(out, 'lab', f, 'index.html')), `engine wrote lab/${f}`);
for (const f of ['tools/data.js', 'tools/tools.css', 'tools/labs.js', 'tools/labs-data.js', 'tools/labs.css', 'health.js']) assert.ok(fs.existsSync(path.join(out, f.startsWith('health') ? f : 'lab/' + f)), `engine wrote ${f}`);
const page = fs.readFileSync(path.join(out, 'lab/baseline/index.html'), 'utf8');
assert.ok(page.includes('data-lab="baseline"') && page.includes('labs.js'), 'lab page wired to the lab script');
fs.rmSync(out, { recursive: true, force: true });
console.log('cyber level 1 labs: ok');

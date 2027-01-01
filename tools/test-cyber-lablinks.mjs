// The "Practise this lesson" links on the level course lesson pages: every link points at a tool the level really has, every lesson number is in range,
// and (when the site has been built) each linked lesson page carries its links and every link target exists.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { LEVELS } from './cyber-level-course.mjs';

let links = 0, checkedPages = false;
for (const [n, L] of Object.entries(LEVELS)) {
  const map = L.copy.labLinks;
  assert.ok(map && Object.keys(map).length, `level ${n} has lab links`);
  const slugs = new Map(L.copy.tools.map(([p, label]) => [p.replace(/^course\/lab\/|\/$/g, ''), label]));
  const cat = JSON.parse(fs.readFileSync('site/training/catalog.json', 'utf8')).series.courses.find((x) => x.id === L.id);
  const lessons = cat.modules.reduce((a, m) => a + m.lessons.length, 0);
  const used = new Set();
  for (const [no, list] of Object.entries(map)) {
    assert.ok(+no >= 1 && +no <= lessons, `level ${n}: lesson ${no} is outside 1 to ${lessons}`);
    assert.ok(list.length >= 1 && list.length <= 2, `level ${n} lesson ${no}: one or two tools`);
    for (const [s, label] of list) { assert.ok(slugs.has(s), `level ${n} lesson ${no}: ${s} is not a tool of this level`); assert.equal(label, slugs.get(s), `level ${n}: label of ${s} matches the tool list`); used.add(s); links++; }
  }
  for (const s of slugs.keys()) assert.ok(used.has(s), `level ${n}: tool ${s} is linked from at least one lesson`);
  const built = `dist/training/${L.id}/course`;
  // A dist built before this code changed (an older sync or deploy) has no links yet; the page check only runs on a build made with the current code.
  const fresh = fs.existsSync(built) && fs.statSync(path.join(built, 'index.html')).mtimeMs > Math.max(fs.statSync('tools/build-course.mjs').mtimeMs, fs.statSync('tools/cyber-level-course.mjs').mtimeMs);
  if (fresh) {
    const dirs = fs.readdirSync(built).filter((d) => fs.existsSync(path.join(built, d, 'index.html')) && d !== 'lab' && d !== 'learn');
    const pages = dirs.map((d) => fs.readFileSync(path.join(built, d, 'index.html'), 'utf8')).filter((h) => /Lesson \d+ of/.test(h));
    assert.equal(pages.length, lessons, `level ${n}: lesson pages built`);
    let seen = 0;
    for (const h of pages) {
      const no = +/Lesson (\d+) of/.exec(h)[1], want = map[no] || [];
      const box = /<aside class="lab-cta lab-tools"[\s\S]*?<\/aside>/.exec(h), got = [...(box ? box[0] : '').matchAll(/href="[^"]*course\/lab\/([a-z]+)\/"[^>]*>[^<]*<\/a><\/li>/g)].map((m) => m[1]);
      assert.deepEqual(got, want.map((x) => x[0]), `level ${n} lesson ${no}: links on the page`);
      seen += got.length;
      for (const s of got) assert.ok(fs.existsSync(path.join(built, 'lab', s, 'index.html')), `level ${n}: lab page ${s} exists`);
    }
    checkedPages = true;
    assert.equal(seen, Object.values(map).reduce((a, l) => a + l.length, 0));
  }
}
console.log(`cyber lab links ok: ${links} links across 6 levels${checkedPages ? ', lesson pages checked' : ', lesson pages not checked (dist older than the build code or the engine)'}`);

// Level 1 practice labs page writer for the Cyber Security Academy. Called by tools/cyber-level-course.mjs (writeLevelEngine, extraTools) after the three older Level 1 tools are written.
// It copies the lab files into the course's lab/tools/ folder and writes lab/<id>/index.html for each lab. Everything runs in the learner's browser.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from '../training-shell.mjs';
import { LABS1 } from './labs-data.mjs';

export function writeLabs1(L, out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve(L.toolDir);
  /* cp119: four runnable labs on the same seeded, control-set replay pattern as the Level 2 labs. */
  put('tools/labs-data.js', fs.readFileSync(path.join(src, 'labs-data.mjs'), 'utf8'));
  put('tools/labs.js', fs.readFileSync(path.join(src, 'labs.js'), 'utf8'));
  put('tools/labs.css', fs.readFileSync(path.resolve('tools/cyber-tools/tools.css'), 'utf8') + '\n.xt input[type=number] { background: transparent; color: var(--text-hi); border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); font: inherit; max-width: 100%; }\n.xt .grid2 { display: grid; gap: var(--s3); grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }\n.xt .rules li.ok::marker { content: "\u2713 "; } .xt .rules li.bad::marker { content: "\u2717 "; }\n');
  const lnav = (here) => `<nav class="subnav" aria-label="Practice labs"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>${here}</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  for (const [id, lab] of Object.entries(LABS1)) {
    const lbody = `${lnav(xesc(lab.title))}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice lab</p><h1>${xesc(lab.title)}</h1><p class="lead">${xesc(lab.lead)} It is a simulation of design decisions with made-up data: it models decisions and does not test a real host, network, account or agent.</p></div></section>
    <div class="xt" data-lab="${id}">
      <div class="grid2">
        <div>
          <h2>Controls</h2>
          <ul class="rules" data-controls></ul>
          <label>Seed (changes the made-up names and numbers) <input type="number" min="1" step="1" value="1" data-seed></label>
          <p><button class="btn btn-primary" type="button" data-run>Replay the cases</button></p>
        </div>
        <div><h2>Result</h2><div data-out aria-live="polite"></div></div>
      </div>
      <p class="muted small">Everything here is synthetic and runs in your browser. A pass shows the design logic holds in this model, not that a real system is safe.</p>
    </div>
    <script type="module" src="${base}tools/labs.js"></script>`;
    put(`${id}/index.html`, page({ title: `${lab.title} | ${w.title}`, description: lab.lead, canonicalPath: `${base}${id}/`, body: lbody, css: [`${base}tools/labs.css`] }));
  }
}

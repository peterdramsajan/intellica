// Training home page body (cp109). Own file, read by tools/build-training.mjs (patched by tools/patch-arch-cp109.mjs).
// Built from docs/architecture-academy/HOME-REDESIGN-SPEC.md and docs/research/arch-home-hero-payment-research-2026-12-26.md.
// Owner rules: the line "Vibe coding gets you a demo. Architecture gets you a system." stays (2026-11-29); finished-product rule (no status words);
// no prices changed; payment copy says only what is switched on (bank deposit). Public copy: no competitor names, no counts of learners, no rankings.
import { LEVELS as ENG } from './levels.mjs';
import { LEVELS as CYBER } from '../cyber-academy/levels.mjs';
import { LEVELS as GOV } from '../aigov-academy/levels.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const DOORS = [
  { id: 'architecture', cls: 'amber', outcome: 'Engineer software with AI agents, and show the work is right.', who: 'Engineers, tech leads and anyone moving into architecture.', cta: 'Preview Level 1 free', ctaPath: '/training/software-architecture-foundations/course/', levels: ENG.map((l) => l.short) },
  { id: 'cybersecurity', cls: 'teal', outcome: 'Secure the AI agents your organisation is about to run.', who: 'Security engineers, architects and developers.', cta: 'See the academy', levels: CYBER.map((l) => l.title) },
  { id: 'aigovernance', cls: 'violet', outcome: 'Run AI under rules you can show to an auditor.', who: 'Risk, compliance, product, legal and leaders.', cta: 'See the academy', levels: GOV.map((l) => l.title) },
  { id: 'aibusiness', cls: 'green', outcome: 'Put AI agents to work in your team and your business.', who: 'Managers, founders, operations and marketing teams.', cta: 'See the academy', courses: true },
];

const LEAVE = [
  ['Work you can show', 'Each course builds one real piece of work for a system you know: an architecture file, a decision record, a security pack. You finish with something to hand to a colleague, an employer or a client.'],
  ['Results you can re-run', 'Range labs are simulators for real decisions. Your result carries a receipt, so a reviewer can run the same case and get the same numbers.'],
  ['A certificate anyone can check', 'Each certificate has a credential ID and a public page that confirms it under the published rule. Share it or save it as a PDF.'],
];

const lessonsOf = (c) => (c.modules || []).reduce((n, m) => n + (m.lessons || []).length, 0);
const money = (c) => { const p = c.course && c.course.price; return p ? `${p.label}${p.ttd ? ` \u00b7 TT$${Number(p.ttd).toLocaleString('en-US')}` : ''}` : ''; };

// every course that can be bought today, grouped by academy; read from the catalogue so the page cannot disagree with the course pages
function courseGrid(catalog, arc) {
  const open = (c) => Boolean(c && c.course && c.course.enabled);
  const items = [];
  for (const l of catalog.ladder.levels.filter(open)) items.push({ n: l.n, tag: `Software Engineering \u00b7 Level ${l.n}`, c: l });
  items.push({ n: 2, tag: 'Software Engineering \u00b7 Level 2', c: { ...arc, title: 'Mastering arc42' } });
  items.sort((a, b) => a.n - b.n);
  const ser = catalog.series.courses;
  for (const c of ser.filter((x) => x.academy === 'cybersecurity' && open(x))) items.push({ tag: c.id === 'cybersecurity' ? 'Cyber Security \u00b7 Complete course' : `Cyber Security \u00b7 Level ${c.level}`, c });
  for (const c of ser.filter((x) => x.id === 'ai-governance-foundations' && open(x))) items.push({ tag: 'AI Governance \u00b7 Level 1', c });
  const card = ({ tag, c }) => {
    const facts = [`${lessonsOf(c.course && c.course.modules ? c.course : c)} lessons`, ...(c.lab && c.lab.steps ? [`${c.lab.steps.length}-step lab`] : [])];
    return `
        <article class="open-card">
          <p class="cat-tag">${esc(tag)}</p>
          <h3><a href="${c.path}">${esc(c.title)}</a></h3>
          <p>${esc(c.lead || (c.course && c.course.lead) || '')}</p>
          <ul class="open-facts">${facts.map((x) => `<li>${esc(x)}</li>`).join('')}<li>${(c.course && c.course.free ? c.course.free.length : 0) || 2} free preview lessons</li></ul>
          <p class="open-price">${esc(money(c))}</p>
          <div class="actions"><a class="btn btn-primary" href="${c.path}course/">Preview free lessons</a><a class="btn btn-ghost" href="${c.path}">See the course</a></div>
        </article>`;
  };
  const groups = [['Software Engineering Academy', /^Software/], ['Cyber Security Academy', /^Cyber/], ['AI Governance Academy', /^AI Gov/]];
  return groups.map(([name, re], i) => {
    const g = items.filter((x) => re.test(x.tag));
    return g.length ? `
      <details class="hv-group"${i === 0 ? ' open' : ''}><summary>${name} <span>${g.length} ${g.length === 1 ? 'course' : 'courses'}</span></summary>
      <div class="open-grid">${g.map(card).join('')}
      </div></details>` : '';
  }).join('');
}

export function homeBody({ catalog, cards, FAQ, arc }) {
  const acad = Object.fromEntries((catalog.academies || []).map((a) => [a.id, a]));
  const byId = Object.fromEntries((catalog.series?.courses || []).map((c) => [c.id, c]));
  const door = (d) => {
    const a = acad[d.id];
    if (!a) return '';
    const list = d.courses ? (a.courses || []).map((id) => byId[id]).filter(Boolean).map((c) => c.title) : d.levels;
    const noun = d.courses ? 'The six courses' : 'The six levels';
    return `
        <article class="hv-door hv-${d.cls}">
          <p class="hv-tag">${esc(a.tag)}</p>
          <h3><a href="${a.path}">${esc(a.title)}</a></h3>
          <p class="hv-outcome">${esc(d.outcome)}</p>
          <p class="hv-who">For: ${esc(d.who)}</p>
          <details class="hv-levels"><summary>${noun}</summary><ol>${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ol></details>
          <div class="actions"><a class="btn btn-primary" href="${d.ctaPath || a.path}">${esc(d.cta)}</a>${d.ctaPath ? `<a class="btn btn-ghost" href="${a.path}">See the academy</a>` : ''}</div>
        </article>`;
  };
  return `
    <section class="t-hero t-hero-index hv-hero" aria-labelledby="ti-t">
      <div class="t-hero-copy">
        <p class="eyebrow">Intellica Training</p>
        <h1 id="ti-t" class="t-title-sm">Vibe coding gets you a demo. Architecture gets you a system.</h1>
        <p class="lead">Hands-on academies in software engineering, cyber security, AI governance and AI for business, for people who work with AI agents and have to answer for the result. Every course ends in work you can show and a certificate anyone can check.</p>
        <div class="actions hv-cta"><a class="btn btn-primary" href="/training/software-architecture-foundations/course/">Try a free lesson</a><a class="btn btn-ghost" href="/training/start/">Find my route</a><a class="btn btn-link" href="/training/my-courses/">I have an access code</a></div>
        <p class="muted small">Free preview lessons in every open course. Seven-day refund.</p>
      </div>
      <ul class="hv-leave" aria-label="What you leave with">${LEAVE.map(([h, t]) => `<li><strong>${esc(h)}</strong><span>${esc(t)}</span></li>`).join('')}</ul>
    </section>

    <section class="t-block" id="academies" aria-labelledby="hv-ac-t">
      <p class="eyebrow">Four academies</p>
      <h2 id="hv-ac-t">Choose the work you do</h2>
      <p class="sub">Each academy has six levels or six courses, each ending in a lab and a certificate. Start where your experience is, or <a href="/training/start/">let two questions find your route</a>, including the courses to skip.</p>
      <div class="hv-doors">${DOORS.map(door).join('')}
      </div>
    </section>

    <section class="t-block" id="courses" aria-labelledby="hv-crs-t">
      <p class="eyebrow">Courses</p>
      <h2 id="hv-crs-t">Every course you can start today</h2>
      <p class="sub">${esc(catalog.coursesLead)} Prices are shown in US$ and, for visitors in Trinidad and Tobago, TT$ by bank deposit.</p>
      ${courseGrid(catalog, arc)}
    </section>

    <section class="t-block hv-try" id="try" aria-labelledby="hv-try-t">
      <p class="eyebrow">Range labs</p>
      <h2 id="hv-try-t">Make the decision. See it break.</h2>
      <p class="sub">Range labs are simulators for the choices real engineers make. Size the system, face a surge you cannot argue with, then a failure you did not plan for. Your result comes with a receipt that anyone can re-run.</p>
      <div class="actions"><a class="btn btn-primary" href="/training/architecture-academy/range/">Open the Range labs</a><a class="btn btn-ghost" href="/training/how-it-works/">How the courses work</a></div>
    </section>

    <section class="t-block" id="exams" aria-labelledby="hv-ex-t">
      <p class="eyebrow">Exams</p>
      <h2 id="hv-ex-t">Prepare for the exams that matter</h2>
      <p class="sub">Level 1 follows the topics of the iSAQB Foundation curriculum and includes five timed practice papers with a report by chapter. Higher levels map to published professional standards and written assessments, and every academy page shows the mapping. All of it is independent self-study: exams are booked separately with the bodies that run them, and our practice questions are original, never real exam questions.</p>
      <div class="actions"><a class="btn btn-ghost" href="/training/architecture-academy/level-1/#exams">See what Level 1 prepares for</a></div>
    </section>

    <section class="t-block" id="live" aria-labelledby="ws-t">
      <p class="eyebrow">Live workshop</p>
      <h2 id="ws-t">Prefer a room and a facilitator?</h2>
      <p class="sub">Workshops are small-group days on a real system, with a printed workbook and time for questions. Each builds on an online course, so you can prepare first and keep practising afterwards.</p>
      <div class="ws-list">${cards}
      </div>
    </section>

    <section class="t-block" id="price" aria-labelledby="hv-pr-t">
      <p class="eyebrow">Price and access</p>
      <h2 id="hv-pr-t">One payment. Yours to keep.</h2>
      <p class="sub">Each course has one price, shown on its page. You get lifetime access to your edition and its updates, free preview lessons, and a seven-day refund. Pay by bank deposit from the course page and your access code opens the course.</p>
      <div class="cols c3">${FAQ.map(([h, t]) => `<div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>
      <p class="muted small">${esc(catalog.certificate.scope)}</p>
    </section>

    <section class="t-block" aria-labelledby="team-t">
      <p class="eyebrow">For teams</p>
      <h2 id="team-t">Training a whole team?</h2>
      <p class="sub">We can run a workshop on your own system, or build a learning path across several courses for your staff. <a href="/consulting/">See how we work with teams</a>, or contact us on WhatsApp.</p>
    </section>`;
}

#!/usr/bin/env node
// cp109 (arch lane): rebuilt Training home page, a "How the courses work" page, and no email address on the workshop pages.
// Shared edits (build-training.mjs, training.json, browser-test.mjs) by the owner's instruction of 2026-12-14 (do not wait for other chats; leave notes) and
// 2026-12-26 ("completely step back and audit and re-create the training home page"; "remove my email address"). Exact match; idempotent; a missing anchor warns.
// Run from the repo root, then: npm run training
import fs from 'node:fs';
let bad = 0;
const edit = (f, pairs) => {
  if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); bad++; return; }
  let s = fs.readFileSync(f, 'utf8'), changed = false;
  for (const [a, b] of pairs) {
    if (s.includes(b)) continue;
    if (!s.includes(a)) { console.warn(`skipped in ${f}: anchor not found: ${a.slice(0, 80)}`); bad++; continue; }
    s = s.split(a).join(b); changed = true;
  }
  if (changed) { fs.writeFileSync(f, s); console.log('patched ' + f); } else console.log('already patched ' + f);
};

edit('tools/build-training.mjs', [
  ["import { courseTiles, certificateBlock, allLevels, levelPath } from './catalog-html.mjs';",
   "import { courseTiles, certificateBlock, allLevels, levelPath } from './catalog-html.mjs';\nimport { homeBody } from './arch-academy/home-v2.mjs'; // rebuilt home page (cp109)"],
  // the old home body stays as the source of the How the courses work page
  ["  const body = `\n    <section class=\"t-hero t-hero-index\" aria-labelledby=\"ti-t\">",
   "  const oldBody = `\n    <section class=\"t-hero t-hero-index\" aria-labelledby=\"ti-t\">"],
  ["    canonicalPath: '/training/',\n    ld: null,\n    css: ['/training/catalog.css'],\n    body,\n  });\n}",
   "    canonicalPath: '/training/',\n    ld: null,\n    css: ['/training/catalog.css', '/training/architecture-academy/home-v2.css'],\n    body: homeBody({ catalog, cards, FAQ, arc: data.workshops[0] }),\n  });\n}\n\n/* ---------- how the courses work (the process, pedagogy and research sections moved off the home page, cp109) ---------- */\n\nfunction howPage() {\n  const a = HOW.old.indexOf('<section class=\"t-block\" id=\"different\"'), z = HOW.old.indexOf('<section class=\"t-block\" id=\"live\"');\n  const body = `\n    <section class=\"t-hero t-hero-single\" aria-labelledby=\"how-h\">\n      <div class=\"t-hero-copy\">\n        <p class=\"eyebrow\">Intellica Training</p>\n        <h1 id=\"how-h\">How the courses work</h1>\n        <p class=\"lead\">What you do in a lab, the tools you run, how a course is made and kept current, and the research behind the method.</p>\n        <div class=\"actions\"><a class=\"btn btn-primary\" href=\"/training/\">Back to training</a><a class=\"btn btn-ghost\" href=\"/training/start/\">Find my route</a></div>\n      </div>\n    </section>\n${HOW.old.slice(a, z)}`;\n  return page({\n    title: 'How the courses work | Intellica Training',\n    description: 'The lab method, the tools you run, how each course is researched and kept current, and the evidence behind the teaching approach.',\n    canonicalPath: '/training/how-it-works/',\n    ld: null,\n    css: ['/training/catalog.css'],\n    body,\n  });\n}"],
  ["  return page({\n    title: 'Training | Intellica',", "  HOW.old = oldBody;\n  return page({\n    title: 'Training | Intellica',"],
  ["/* ---------- training index ---------- */\n", "/* ---------- training index ---------- */\n\nconst HOW = { old: '' };\n"],
  ["write('training/index.html', indexPage());", "write('training/index.html', indexPage());\nwrite('training/how-it-works/index.html', howPage());"],
  // practice papers: five, not three
  ["Level 1 includes three timed 40-question practice papers", "Level 1 includes five timed 40-question practice papers"],
  // workshop registration: WhatsApp only, no email address
  ["Send your details and we reply by email to confirm your seat.</p>", "Message us on WhatsApp with your name and we confirm your seat there.</p>"],
  ["        <div class=\"reg-plain\" id=\"reg-plain\">\n          <div class=\"actions\">\n            <a class=\"btn btn-primary\" data-mail href=\"${esc(mailtoHref(w))}\">Email to reserve</a>\n            <a class=\"btn btn-ghost\" href=\"${esc(wa)}\" rel=\"noopener\">WhatsApp</a>",
   "        <div class=\"reg-plain\" id=\"reg-plain\">\n          <div class=\"actions\">\n            <a class=\"btn btn-primary\" href=\"${esc(wa)}\" rel=\"noopener\">Reserve on WhatsApp</a>"],
  ["Reserving opens your email app with your details ready to send. Nothing is stored on this site. We reply by email to confirm your seat; registered participants get the exact room before the day.", "Reserving opens WhatsApp with a message ready to send. Nothing is stored on this site. We reply there to confirm your seat; registered participants get the exact room before the day."],
  ["<strong>You send your details.</strong> Name, email and, if you like, the team you will work with.", "<strong>You send your details.</strong> Your name and, if you like, the team you will work with."],
  ["<strong>We reply to confirm.</strong> You get your confirmation and the next steps by email.", "<strong>We reply to confirm.</strong> You get your confirmation and the next steps on WhatsApp."],
]);

// the reservation form (it built an email to a mailbox) is removed
{
  const f = 'tools/build-training.mjs';
  let s = fs.readFileSync(f, 'utf8');
  const re = /\n        <form id="reserve" class="reserve" data-to=[\s\S]*?<\/form>\n/;
  if (re.test(s)) { fs.writeFileSync(f, s.replace(re, '\n')); console.log('patched ' + f + ' (reservation form removed)'); }
  else console.log('already patched ' + f + ' (reservation form)');
}

// the workshop's contact address is taken out of the data
{
  const f = 'site/training/training.json';
  if (!fs.existsSync(f)) { console.warn('skipped ' + f); bad++; }
  else {
    const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
    let n = 0;
    for (const w of j.workshops || []) if (Object.prototype.hasOwnProperty.call(w, 'contact')) { delete w.contact; n++; }
    if (n) { fs.writeFileSync(f, JSON.stringify(j, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log('patched ' + f); } else console.log('already patched ' + f);
  }
}

// browser test: the register page now has a WhatsApp button and no mailbox
edit('tools/browser-test.mjs', [
  ["  assert.match(await page.locator('a[href^=\"mailto:\"]').first().getAttribute('href'), /^mailto:dpramsajan@meeting-mind\\.com\\?subject=/);",
   "  assert.match(await page.locator('a[href^=\"https://wa.me/\"]').first().getAttribute('href'), /^https:\\/\\/wa\\.me\\/\\d+\\?text=/);\n  assert.equal(await page.locator('a[href^=\"mailto:\"]').count(), 0);"],
  ["await step('training: registration form builds an email to the company address and shows no personal mailbox', async () => {\n  const p = await open(HOME + WS + 'register/');\n  assert.equal(await p.locator('#reserve').isVisible(), true);\n  assert.equal(await p.locator('#reserve').getAttribute('data-to'), 'dpramsajan@meeting-mind.com');\n  assert.ok(!/gmail\\.com/.test(await p.content()), 'a personal mailbox is in the page');",
   "await step('training: registration is by WhatsApp and shows no email address', async () => {\n  const p = await open(HOME + WS + 'register/');\n  assert.equal(await p.locator('#reserve').count(), 0);\n  assert.ok(!/@meeting-mind\\.com|gmail\\.com/.test(await p.content()), 'an email address is in the page');"],
]);

// workshop price note: no email
{
  const f = 'site/training/training.json';
  const a = 'After that, the standard price is confirmed by email.', b = 'After that, the standard price is confirmed on WhatsApp.';
  if (fs.existsSync(f)) { const s = fs.readFileSync(f, 'utf8'); if (s.includes(a)) { fs.writeFileSync(f, s.split(a).join(b)); console.log('patched ' + f + ' (price note)'); } else console.log('already patched ' + f + ' (price note)'); }
}

// CLAUDE.md: one line pointing at the new-Codespace steps (the owner asked for this on 2026-12-18)
edit('CLAUDE.md', [
  ['\n## 2. Academy state', '\nNew Codespace or moved repo (from a zip, no scanning): `docs/architecture-academy/NEW-CODESPACE.md`.\n\n## 2. Academy state'],
]);

// docs manifest: list the new guide
{
  const f = 'docs/DOCS-MANIFEST.json';
  if (!fs.existsSync(f)) { console.warn('skipped ' + f); bad++; }
  else {
    const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw), p = 'docs/architecture-academy/NEW-CODESPACE.md';
    if (j.docs.some((d) => d.path === p)) console.log('already patched ' + f);
    else { j.docs.push({ path: p, kind: 'guide', owner: 'arch', status: 'canonical', topic: 'new-codespace', note: 'Short steps to set up a new Codespace or move the repo from a zip' }); fs.writeFileSync(f, JSON.stringify(j, null, 1).replace(/^ /gm, ' ') + (raw.endsWith('\n') ? '\n' : '')); console.log('patched ' + f); }
  }
}
process.exit(bad ? 1 : 0);

---
checkpoint: 109
lane: arch
work: training-home-rebuild
date: 2026-12-26
base: cp108
docs-only: false
install: "unzip -o Intellica_cp109_arch_training-home-rebuild_overlay.zip && node tools/patch-arch-cp109.mjs && rm Intellica_cp109_arch_training-home-rebuild_overlay.zip && npm run training && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp109 arch: rebuilt training home, how-it-works page, no email on workshop pages\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Training home rebuilt (hero line kept, four academy cards, every open course grouped with US$ and TT$, range labs, exams, workshop, price and access, teams): Built not live"
  - "New page /training/how-it-works/ holds the lab method, tools, process and research text moved off the home page: Built not live"
  - "Workshop registration is WhatsApp only; no email address on the workshop pages: Built not live"
touches-shared:
  - "tools/build-training.mjs, site/training/training.json, tools/browser-test.mjs, CLAUDE.md (one line), docs/DOCS-MANIFEST.json: by tools/patch-arch-cp109.mjs, exact match, idempotent. Owner instruction 2026-12-26: completely step back, audit and re-create the training home page; remove my email address. Owner instruction 2026-12-14: do not wait for other chats, leave notes."
needs:
  - "platform: the home page template and tools/build-training.mjs are now patched by arch (this note replaces REQ-0005). security.txt and the product sites still carry the company mailbox; the owner's instruction was about the training pages, so those are untouched."
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp110: construction basics and computing foundations lessons to finish Level 1; then Level 2 lessons"
---
# Checkpoint 109: Training home rebuilt (arch, 2026-12-26)
Numbering: cyber took cp106 and cp107, arch cp108 was installed, so this is cp109.

## In this checkpoint
- `tools/arch-academy/home-v2.mjs` and `site/training/architecture-academy/home-v2.css` (new): the home body, reading the catalogue so prices and counts cannot drift.
- `tools/patch-arch-cp109.mjs`: wires it into build-training.mjs, adds the How the courses work page, fixes "three" to "five" mock papers, removes the reservation form and mailbox from the workshop register page, drops the contact field from training.json, updates the two browser-test steps, adds one line to CLAUDE.md and lists the new guide.
- `docs/architecture-academy/NEW-CODESPACE.md`: the short steps for a new Codespace or a moved repo, as the owner asked.
- Research note `docs/research/arch-home-hero-payment-research-2026-12-26.md`.

## Checked here
Build in a scratch tree; patch run twice, second run changes nothing; docs check 0 errors; claims check only the cyber "accredited" error; academy check ok; Playwright at 1280 and 390 px on the home, how-it-works and register pages: no sideways scroll, no mailto links, no console errors. Home page height 5,655 px desktop and 10,330 px phone (spec target was 4,000 and 6,000: courses are grouped and collapsed to get close).

## Not checked
tools/browser-test.mjs (needs the full local servers; its two edited steps are untested); the live site; keyboard and screen reader; contrast measurement; any real visitor. Not built: lab screenshot, founder note, price ladder, early-bird wording on the workshop card (set by the countdown script).

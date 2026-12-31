---
checkpoint: 114
lane: arch
work: level2-three-lessons
date: 2026-12-30
base: cp113
docs-only: false
install: "unzip -o Intellica_cp114_arch_level2-three-lessons_overlay.zip && node tools/patch-arch-cp114.mjs && rm Intellica_cp114_arch_level2-three-lessons_overlay.zip && npm run training && node tools/test-arch-practice.mjs && node tools/test-arch-curriculum-map.mjs && node tools/test-cert-api.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp114 arch: Level 2 three new lessons\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 2 (Mastering arc42) grows from 19 to 22 lessons: agent instruction files tested (18), handover documents (19), briefs and decision records (20); each with 8 slides, 4 quiz questions and a lab step: Built not live"
  - "Do-it-now tasks 2-18, 2-19, 2-20 (16 Level 2 tasks): Built not live"
  - "Close and appendix move to lessons 21 and 22; curriculum map 128 live, 29 planned; certificate limits for arc42 22 lessons and 46 questions: Built not live"
touches-shared:
  - "tools/build-course.mjs (hook that inserts online-only lessons before the appendix), site/training/training.json (module order), worker/cert-api.js (arc42 limits), tools/test-cert-api.mjs: by tools/patch-arch-cp114.mjs, exact match, idempotent. Owner instruction 2026-12-14: do not wait for other chats, leave notes."
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp115: Level 3 (six new lessons: test strategy for agent-built code, contract and golden tests, testing your tests, reviewing generated code, and two more from the map)"
---
# Checkpoint 114: Level 2 gets three lessons (arch, 2026-12-30)
Numbering: cyber took cp112 (Level 4 intel and response labs) and cp113 (Level 5 tooling and disclosure labs) while this was built, so this is cp114. Their patches edit only their own cyber lines of tools/test-cert-api.mjs and worker/cert-api.js, and the same one-line gap fix in test-arch-curriculum-map.mjs that this checkpoint already contains (both skip if present); mine edit the arc42 lines, so any install order works.

Design note: Level 2 is generated from the live workshop deck, so the new lessons are NOT added to the deck. They live in `tools/arch-academy/arc42-extra.mjs` and `tools/build-course.mjs` inserts them before the appendix at build time (plus two lab sections and three lab steps). The workshop day is unchanged. Lessons 1 to 17 keep their numbers; close and appendix become 21 and 22.

## In this checkpoint
- `tools/arch-academy/arc42-extra.mjs`: the three lessons, quiz and lab data.
- Tasks 2-18, 2-19, 2-20 in tasks-l2.mjs (200-seed check passes); test expects 16.
- `tools/arch-academy/data.mjs` titles, `curriculum-map.mjs` tags (2.18 to 2.22, three planned entries removed), `levels.mjs` Level 2 evidence lines (6 modules), tests and regenerated map docs.
- Shared edits by `tools/patch-arch-cp114.mjs` (listed above). Cyber and platform: the arc42 course now has six modules; the cert limits changed to 22 lessons and 46 questions (70% = 33 questions to mastery).
- Research note `docs/research/arch-level2-agent-docs-round-2026-12-30.md`.

## Checked here
Course build with a throwaway key (three lesson pages, lab data and lesson data created); practice, curriculum-map, cert-api, scenarios, range, board and code tests pass; academy check ok (128 live lessons); docs check 0 errors; claims only the cyber "accredited" error; patch run twice, second changes nothing; task checker 200 seeds ok.

## Not checked
Full npm test; real-key deploy; how the three lessons look and read in a browser with a real code; keyboard and screen reader; any outside reader or expert check; the old test `browser-test.mjs` (mentions the arc42 lesson list, not edited).

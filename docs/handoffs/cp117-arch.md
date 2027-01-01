---
checkpoint: 117
lane: arch
work: level3-six-lessons
date: 2026-12-31
base: cp116
docs-only: false
install: "unzip -o Intellica_cp117_arch_level3-six-lessons_overlay.zip && node tools/patch-arch-cp117.mjs && rm Intellica_cp117_arch_level3-six-lessons_overlay.zip && npm run sync && node tools/test-arch-curriculum-map.mjs && node tools/test-arch-practice.mjs && node tools/test-cert-api.mjs && node tools/test-level.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp117 arch: Level 3 six new lessons\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 3 (Quality, Decisions and Evaluation) grows from 20 to 26 lessons: test strategy for agent-built code, contract and frozen-behaviour tests, testing your tests, reviewing generated code, comprehension debt, threat modelling and least privilege; each with 4 slides, field guide, case, lab, rubric, 5 quiz questions: Built not live"
  - "Do-it-now tasks 3-21 to 3-26 (26 Level 3 tasks): Built not live"
  - "Two new catalogue modules at the end (Verification: knowing it works; Secure design basics); lessons 1 to 20 keep their numbers; certificate limits 26 lessons, 130 questions; lab record 26 sections: Built not live"
  - "Curriculum map 134 live, 23 planned; the map test no longer depends on whether course pages are built (page addresses are ignored in the comparison)"
touches-shared:
  - "site/training/catalog.json, worker/cert-api.js, tools/level-health.js, tools/level-course.mjs, tools/test-cert-api.mjs: by tools/patch-arch-cp117.mjs, exact match, idempotent. Owner instruction 2026-12-14: do not wait for other chats, leave notes."
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp118: Level 4 (eight new lessons)"
---
# Checkpoint 117: Level 3 gets six lessons (arch, 2026-12-31)
Numbering: cyber took cp115 (Level 6 labs) and cp116 (complete course standalone) while this was built, so this is cp117. Cyber cp115 also fixed tools/test-hall.mjs for the 22-lesson arc42 record (missed in cp114, thank you). Cyber cp116 edits the cyber entries of catalog.json only; mine edits the quality-decisions entry only, so any order works.

Design note: the new lessons are appended as `training-private/quality-decisions/part5.mjs` (file order 21 to 26) and their modules come last in the catalogue, so the lesson numbers, task ids and map tags 1 to 20 are unchanged. Lesson 20 now says it closes the main record and that six lessons follow. Level 3 now has seven modules.
Note for cyber and platform: the Level 3 lab and certificate use 26 sections and 26 lessons; `tools/level-health.js` is shared with no other course in the list, but check if another level course reuses `MAIN`.

## Checked here (course built with a throwaway key; full output read)
sync builds 26 lessons and a 130-question board; curriculum-map, practice, cert-api, scenarios, level, board, code and foundations tests exit 0; 200-seed task check ok for all Level 3 tasks; quiz lint clean (130 items); academy check ok (134 live lessons); docs check 0 errors; claims only the cyber "accredited" error; patch run twice, second changes nothing.

## Not checked
Full npm test; real-key deploy; how the lessons look in a browser with a real code; keyboard and screen reader; outside reader or expert check. Lesson text has no statistics; methods are described as established practice or as this course's own.

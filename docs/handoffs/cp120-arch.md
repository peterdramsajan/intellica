---
checkpoint: 120
lane: arch
work: level4-eight-lessons
date: 2026-12-31
base: cp119
docs-only: false
install: "unzip -o Intellica_cp120_arch_level4-eight-lessons_overlay.zip && node tools/patch-arch-cp120.mjs && rm Intellica_cp120_arch_level4-eight-lessons_overlay.zip && npm run sync && node tools/test-agent.mjs && node tools/test-arch-curriculum-map.mjs && node tools/test-cert-api.mjs && node tools/test-level.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp120 arch: Level 4 eight new lessons\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 4 (Agentic AI Architecture) grows from 16 to 24 lessons: delegation loop, briefs, bounded delegation, review as evidence, change control, coordination, what stays human, when the agent is wrong; each with 4 slides, field guide, case, lab, rubric, 3 quiz questions, 3 sources: Built not live"
  - "Two new catalogue modules at the end (Building with agents; When it goes wrong); lessons 1 to 16 keep their numbers; certificate limits 24 lessons, 72 questions; lab record 24 sections: Built not live"
  - "Curriculum map 142 live, 15 planned"
touches-shared:
  - "site/training/catalog.json, worker/cert-api.js, tools/agent-health.js, tools/agent-course.mjs, tools/test-agent.mjs: by tools/patch-arch-cp120.mjs, exact match, idempotent. Owner instruction 2026-12-14: do not wait for other chats, leave notes."
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp121: Level 5 (eleven new lessons)"
---
# Checkpoint 120: Level 4 gets eight lessons (arch, 2026-12-31)
Numbering: cyber took cp118 (lesson-lab links and deck) and cp119 (Level 1 labs) while this was built, so this is cp120. Their patches edit cyber-level-course.mjs and the cyber entries of catalog.json only; mine edits the agentic-architecture entry and the agent files only, so any order works.

Design note: the lessons are appended as `training-private/agentic-architecture/part5.mjs` (file order 17 to 24) and their modules come last, so the lab sections and lesson numbers 1 to 16 are unchanged. Lesson 16 (the architecture note and ownership) is no longer the last lesson: the new lessons build on it. Level 4 now has six modules. The map planned a "Building with agents" module before "Running agent systems you can trust"; it is last here so no numbers move (a later reorder would renumber sections).
Note for cyber and platform: `tools/agent-health.js` checks 24 section headings now; `test-hall.mjs` still fails in trees without cyber cp115 (its arc42 record), not caused by this checkpoint.

## Checked here (course built with a throwaway key; full output read)
sync builds the course; test-agent, curriculum-map, practice, cert-api, scenarios, level, board and code tests exit 0; quiz lint clean (Level 4: 72 items); academy check ok (142 live lessons); docs check 0 errors; patch run twice, second changes nothing.

## Not checked
Full npm test; real-key deploy; how the lessons look in a browser with a real code; keyboard and screen reader; outside reader or expert check; there are no do-it-now tasks for Level 4 (none exist for Levels 4 to 6 yet).

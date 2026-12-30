---
checkpoint: 111
lane: arch
work: level1-complete-construction-foundations
date: 2026-12-30
base: cp110
docs-only: false
install: "unzip -o Intellica_cp111_arch_level1-complete_overlay.zip && node tools/patch-arch-cp111.mjs && rm Intellica_cp111_arch_level1-complete_overlay.zip && npm run training && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/test-arch-curriculum-map.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp111 arch: Level 1 lessons 29 and 30, Level 1 complete\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 1 lessons 29 (construction basics) and 30 (computing foundations self-check), each with 8 slides, guide, case, lab with model answer, rubric, 5 quiz questions: Built not live"
  - "Do-it-now tasks 1-29 and 1-30 (30 of 30 Level 1 lessons now have one): Built not live"
  - "Level 1 count 28 to 30 in catalogue text, lab steps, certificate limits (30 lessons, 150 questions), health check, academy and exam pages: Built not live"
touches-shared:
  - "site/training/catalog.json, worker/cert-api.js, tools/foundations-health.js: by tools/patch-arch-cp111.mjs, exact match, idempotent. Owner instruction 2026-12-14: do not wait for other chats, leave notes."
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp112: Level 2 (three new lessons: handover documents; briefs and decision records as living documents; agent instruction files that earn their place), then Level 3"
---
# Checkpoint 111: Level 1 complete against its map (arch, 2026-12-30)
Numbering: cyber took cp110 (Level 3 policy, keys and hazards labs) while this was being finished, so this is cp111. Their patch edits only the cyber-architect catalogue entry and the cyber-architect line of worker/cert-api.js; mine edits only the Level 1 entry and its own line, so the two can be installed in either order.

## In this checkpoint
- \`training-private/foundations/lessons-13.mjs\`: lessons 29 and 30, titles added to curriculum-map.json (extension X-SE now lists 15 to 30).
- Tasks 1-29 and 1-30 in tasks-l1x.mjs (200-seed tests pass).
- Curriculum map: LIVE 1.29 (CON) and 1.30 (FND), the two planned Level 1 entries removed; generated map docs regenerated (125 live, 32 planned, Level 1 total 30, overall 157).
- Text updates: levels.mjs mapping row, overview-long.mjs, exams.mjs (lessons 15 to 30), scenarios.mjs.
- Research note \`docs/research/arch-se-level1-finish-round-2026-12-30.md\`.

## Checked here
Lesson validator 30 lessons 0 problems; course build with a throwaway key (both lesson pages created); test-foundations ok (30 lessons, 240 slides, 150 quiz questions, 206 bank items, 5 mocks of 40); curriculum-map, practice, scenarios, cert-api tests pass; academy check ok (125 live lessons, 85 pages); docs check 0 errors; claims only the cyber "accredited" error; patch run twice, second changes nothing.

## Not checked
Full npm test; real-key deploy; any outside reader or expert fact-check of lessons 29 and 30 (the Kleppmann edition year and the latency figures need checking); keyboard and screen reader; lessons 29 and 30 sit after the capstone in order though they are foundations material (a re-ordering needs renumbering and is left for a later cp).

---
checkpoint: 108
lane: arch
work: level1-tasks-and-exams
date: 2026-12-17
base: cp107
docs-only: false
install: "unzip -o Intellica_cp108_arch_level1-tasks-exams_overlay.zip && rm Intellica_cp108_arch_level1-tasks-exams_overlay.zip && npm run training && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/test-arch-curriculum-map.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp108 arch: tasks for lessons 15 to 28 and exams on the Level 1 page\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Do-it-now tasks 1-15 to 1-28 (two rounds each, 200-seed tested): Built not live until deployed"
  - "Level 1 page gains seven exam sections (what it prepares for, how the exam works, chapter to lesson map, practice kit, study plan, beyond the syllabus, FAQ): Built not live"
touches-shared: []
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp109: construction basics and computing foundations lessons to finish Level 1, then Level 2 (3 new lessons)"
---
# Checkpoint 108: Level 1 tasks and exam sections (arch, 2026-12-17)

Numbering: cyber took cp106 and cp107 (read both; they touch only cyber files, the catalogue summary text and the cyber home tile, none of mine), so this is cp108.

## In this checkpoint
- `site/training/architecture-academy/practice/tasks-l1x.mjs` (new): 14 tasks for lessons 15 to 28. `tasks-l1.mjs` now exports the 28 together, so builders and `practice.js` are unchanged.
- `tools/arch-academy/exams.mjs` (new), hooked into `tools/build-arch-academy.mjs` for Level 1 only: exam sections. Chapter to lesson table is computed from the curriculum goals.
- Tests and scenarios text updated for 28 tasks. No shared file is touched.

## Exam facts and their limits
Published exam guide for the foundation curriculum is from the 2020 rules (about 40 questions, 75 minutes, 60 per cent pass); the page says to check current rules with the certification body. Nothing claims approval, endorsement or real questions. Other bodies' syllabuses are mentioned only as background, with no preparation claim.

## Checked here
Practice tests 10 pass; scenarios 6; curriculum map 6; academy check ok (83 pages); docs check 0 errors; claims only the cyber "accredited" error (not mine); Playwright desktop and 390px: no horizontal scroll or console errors on Level 1 and two task pages.

## Not checked
Full `npm test`; real-key deploy build; phone in light theme; screen reader; any real learner; expert reading of the exam facts or the tasks.

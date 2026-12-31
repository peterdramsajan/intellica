---
checkpoint: 113
lane: cyber
work: level5-red-team-tooling-disclosure-labs
date: 2026-12-30
base: cp112
docs-only: false
install: "unzip -o Intellica_cp113_cyber_level5-tooling-disclosure-labs_overlay.zip && node tools/patch-cyber-cp113.mjs && rm Intellica_cp113_cyber_level5-tooling-disclosure-labs_overlay.zip && npm test && git add tools docs training-private site/training/catalog.json worker/cert-api.js && git commit -m \"cp113 cyber: Level 5 red-team tooling, disclosure and labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 5 grows to twenty-two lessons with automated red-team tooling and disclosure of vulnerabilities in agent systems Built not live"
  - "Level 5 gains its first runnable labs: rules of engagement, honest measurement, disclosure Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 5 section count, reuse positions, tool list, page writer; patched)
  - worker/cert-api.js (ISSUABLE counts for cyber-assurance; patched)
  - tools/test-cert-api.mjs (Level 5 record; patched)
  - site/training/catalog.json (Level 5 entry; patched)
needs: []
next: "Level 6 alignment with the spec, then labs for Levels 1 and 3 to 5 that remain"
---
# cp113 cyber: Level 5 grows to twenty-two lessons and gains three labs

Node 22 is needed for `npm test`.

## State changes
- Level 5 (`cyber-assurance`): 20 to 22 lessons, 92 to 102 questions. New lesson 10 (automated red-team tooling) and new lesson 22 (disclosure and coordinated reporting). Old lessons 10 to 15 are now 11 to 16, 19 and 20 are now 20 and 21; the reused lessons move to positions 17, 18 and 19 (engine reuse map updated). Cross-references in parts 2 to 4 updated.
- Three practice labs, the first runnable labs for Level 5 (same seeded replay pattern as Levels 2 to 4): `tools/cyber-l5-tools/labs-data.mjs`, `labs.js`, `pages.mjs` (`writeTools5`, now wired into the engine).
- Health check: 22 sections; numeric sections are now 8, 13, 20 and 21.

## Tested
`node tools/test-cyber-l5.mjs`, `test-cert-api`, `lint-quiz --strict`, patch run twice. Full suite on a clean copy: see the delivering reply.

## Research
`docs/research/cyber-level5-tooling-disclosure-2026-12-30.md`.

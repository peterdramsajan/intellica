---
checkpoint: 115
lane: cyber
work: level6-risk-transfer-resilience-labs
date: 2026-12-30
base: cp114
docs-only: false
install: "unzip -o Intellica_cp115_cyber_level6-risk-transfer-resilience-labs_overlay.zip && node tools/patch-cyber-cp115.mjs && rm Intellica_cp115_cyber_level6-risk-transfer-resilience-labs_overlay.zip && npm test && git add tools docs training-private site/training/catalog.json worker/cert-api.js && git commit -m \"cp115 cyber: Level 6 risk transfer, resilience law and labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 6 grows to twenty-four lessons with risk transfer for agent incidents and operational resilience law and concentration risk Built not live"
  - "Level 6 gains its first runnable labs: risk acceptance and autonomy tiers, regulatory notification decisions, third-party concentration and exit Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 6 section count, reuse position, tool list, page writer; patched)
  - worker/cert-api.js (ISSUABLE counts for cyber-governance; patched)
  - tools/test-cert-api.mjs (Level 6 record; patched)
  - site/training/catalog.json (Level 6 entry; patched)
  - tools/test-hall.mjs (arc42 record 19→22 lessons; arch cp114 raised the arc42 count but not this test; patched)
needs: []
next: "Reclassify the 28-lesson course as a named non-level course; link Level 2 lessons and quizzes to the labs; investor-deck cyber slides; labs for Level 1 and the remaining spec labs; final cyber launch zip"
---
# cp115 cyber: Level 6 grows to twenty-four lessons and gains three labs

Numbering: arch took cp114 (Level 2 three lessons) while this was being finished, so this is cp115. The patches edit different lines of the shared files (arch: arc42 limits; cyber: cyber-governance).

Node 22 is needed for `npm test`.

## State changes
- Level 6 (`cyber-governance`): 22 to 24 lessons, 104 to 114 questions. New lesson 13 (risk transfer: insurance and contractual allocation) and new lesson 16 (operational resilience law and concentration risk, with DORA as the worked regime). Own lessons renumbered (13 and 14 become 14 and 15; 15 to 21 become 17 to 23); the reused capstone moves from position 22 to 24 (engine reuse map updated). Capstone cross-references to sections 15, 17 and 20 updated to 17, 19 and 22.
- Three practice labs, the first for Level 6: `tools/cyber-l6-tools/labs-data.mjs`, `labs.js`, `pages.mjs` (`writeTools6`, wired into the engine).
- Health check: 24 sections; numeric sections are 12, 18, 22 and 23.
- The spec file for Level 6 (section 11 of the upgrade spec) was no longer available in this session, so gaps were found by checking the lessons for coverage: DORA and concentration risk and insurance were absent. Compare the result with the spec when it is next to hand.

## Tested
`node tools/test-cyber-l6.mjs`, `test-cert-api`, `lint-quiz --strict`, patch run twice. Full suite on a clean copy: see the delivering reply.

## Research
`docs/research/cyber-level6-risk-transfer-resilience-2026-12-30.md`.

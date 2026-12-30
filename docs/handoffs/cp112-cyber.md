---
checkpoint: 112
lane: cyber
work: level4-threat-intel-automated-response-labs
date: 2026-12-30
base: cp111
docs-only: false
install: "unzip -o Intellica_cp112_cyber_level4-intel-response-labs_overlay.zip && node tools/patch-cyber-cp112.mjs && rm Intellica_cp112_cyber_level4-intel-response-labs_overlay.zip && npm test && git add tools docs training-private site/training/catalog.json worker/cert-api.js && git commit -m \"cp112 cyber: Level 4 threat intelligence, automated response and labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 4 grows to twenty lessons with threat intelligence for agent systems and automated response with guardrails Built not live"
  - "Level 4 gains three runnable labs: detection rules, response guardrails, threat-intelligence handling Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 4 section count, reuse position, tool list; patched)
  - worker/cert-api.js (ISSUABLE counts for cyber-operations; patched)
  - tools/test-cert-api.mjs (Level 4 record; patched)
  - site/training/catalog.json (Level 4 entry; patched)
  - tools/test-arch-curriculum-map.mjs (one assertion, see REQ-0303; patched)
needs: []
requests-open: [REQ-0303]
next: "Level 5 upgrade"
---
# cp112 cyber: Level 4 grows to twenty lessons and gains three labs

Numbering: arch took cp111 (Level 1 complete) while this was being finished, so this is cp112. The patches touch different entries of the shared files (arch: foundations; cyber: cyber-operations).

Node 22 is needed for `npm test` (the board API test uses `node:sqlite`).

## State changes
- Level 4 (`cyber-operations`): 18 to 20 lessons, 84 to 94 questions. New lesson 6 (threat intelligence, ATLAS, indicators, sharing) and new lesson 15 (automated response and playbooks with guardrails). Old lessons 6 to 13 are now 7 to 14, and 14 to 18 are now 16 to 20 (parts 2 to 4 renumbered, new `part5.mjs`); the reused containment lesson moves from position 12 to 13.
- Three practice labs (seeded replay, same pattern as Levels 2 and 3): `tools/cyber-l4-tools/labs-data.mjs`, `labs.js`, `pages.mjs`.
- Health check: 20 sections; numeric sections are now 7, 14, 17 and 18.
- Dossier lab references updated: the Range lab is lessons 14 and 18.

## Tested
`node tools/test-cyber-l4.mjs`, `test-cert-api`, `lint-quiz --strict`, patch run twice. Full suite on a clean copy: see the delivering reply.

## Research
`docs/research/cyber-level4-intel-response-2026-12-30.md`.

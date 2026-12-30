---
checkpoint: 110
lane: cyber
work: level3-policy-keys-hazards-labs
date: 2026-12-26
base: cp107
docs-only: false
install: "unzip -o Intellica_cp110_cyber_level3-policy-keys-hazards-labs_overlay.zip && node tools/patch-cyber-cp110.mjs && rm Intellica_cp110_cyber_level3-policy-keys-hazards-labs_overlay.zip && npm test && git add tools docs training-private site/training/catalog.json worker/cert-api.js && git commit -m \"cp110 cyber: Level 3 policy, keys, hazards and labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 3 grows to nineteen lessons with policy architecture, key management and workload identity, and hazard analysis Built not live"
  - "Level 3 gains three runnable labs: authority graph, policy enforcement point, agent message bus Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 3 section count and tool list; patched)
  - worker/cert-api.js (ISSUABLE counts for cyber-architect; patched)
  - tools/test-cert-api.mjs (Level 3 record counts; patched)
  - site/training/catalog.json (Level 3 entry; patched)
needs: []
next: "Level 4 upgrade (cp111 or the next number the owner gives)"
---
# cp110 cyber: Level 3 grows to nineteen lessons and gains three labs

**Install line** (Codespace, `/workspaces/intellica`, zip in the folder):

    unzip -o Intellica_cp110_cyber_level3-policy-keys-hazards-labs_overlay.zip && node tools/patch-cyber-cp110.mjs && rm Intellica_cp110_cyber_level3-policy-keys-hazards-labs_overlay.zip && git add tools docs training-private site/training/catalog.json worker/cert-api.js && git commit -m "cp110 cyber: Level 3 policy, keys, hazards and labs" && git push origin main

## State changes
- Level 3 (`cyber-architect`): 16 to 19 lessons, 5 to 6 modules, 68 to 83 questions. New lessons: 14 Policy architecture, 15 Key management, workload identity and trust federation, 16 Hazard analysis for agent actions. Old 14 to 16 are now 17 to 19 (`part4.mjs`, new `part5.mjs`).
- Three practice labs (seeded replay, same pattern as Level 2): authority graph and delegation, policy decision and enforcement point, agent message bus. Each has a deliberately blunt control that breaks legitimate work. Files: `tools/cyber-l3-tools/labs-data.mjs`, `labs.js`, `pages.mjs`.
- Shared files patched by `tools/patch-cyber-cp110.mjs` (exact-match, idempotent): engine entry and tool list, `ISSUABLE` counts (19, 19, 6, 83), `tools/test-cert-api.mjs` Level 3 record, catalogue entry.
- Health check now 19 sections; numbers check uses s17.

## Tested
`node tools/test-cyber-l3.mjs`, `lint-quiz --strict`, patch run twice. Full `npm test`, sync/check and headless lab check: see the reply that delivered this zip.

## Research
`docs/research/cyber-level3-policy-keys-hazards-2026-12-26.md`.

## Needs / next
Owner: certificates already issued for Level 3 at 16 lessons would not match the new counts (none are sold yet). Next: Level 4 upgrade.

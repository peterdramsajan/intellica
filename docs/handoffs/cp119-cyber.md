---
checkpoint: 119
lane: cyber
work: level1-labs
date: 2027-01-01
base: cp118
docs-only: false
install: "unzip -o Intellica_cp119_cyber_level1-labs_overlay.zip && node tools/patch-cyber-cp119.mjs && rm Intellica_cp119_cyber_level1-labs_overlay.zip"
state-changes:
  - "Level 1 gains four runnable practice labs (host baseline and patching, exposure and fix priority, verifying requests and sign-ins, the agent boundary), linked from lessons 3, 5, 8, 11, 12 and 13; Level 1 now has seven practice tools Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (import, Level 1 tools list, labLinks and extraTools; one hook line in writeLevelEngine; patched)
  - package.json (test list gains tools/test-cyber-l1-labs.mjs; patched)
  - site/training/catalog.json (Level 1 lead and course lead: three practice tools became seven; patched)
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html (tool count 25 to 29; patched)
needs: []
next: "Remaining Level 3 labs (approval and stop, cloud hardening); other spec labs; final cyber launch release (finished wording, labs promoted, full browser suite)"
---
# cp119 cyber: four Level 1 labs

Level 1 had three small tools (packet trace, permission matrix, evidence hasher) but none of the seeded replay labs that Levels 2 to 6 have. Now it has four, on the same pattern: each lab replays nine cases (two legitimate, seven unsafe) against eight controls, of which one is deliberately too blunt. Nothing on lets all seven through; the seven right controls pass; the blunt one stops the harm but breaks the two legitimate cases; removing any one right control fails; the same seed gives the same result; the result code is a checkable string.

| Lab | Lessons | Cases come from |
|---|---|---|
| Host baseline and patching | 3 | spec L1-R2 (host baseline inspection) |
| Exposure and fix priority | 5, 8 | spec L1-R3 (asset exposure triage) |
| Verifying requests and sign-ins | 11, 12 | spec L1-R6 (social-engineering verification) |
| The agent boundary | 13 | spec L1-R5 (agent boundary and prompt injection) |

Spec L1-R1 is the packet trace tool and L1-R4 the permission matrix tool, both already built; spec L1-R7 and L1-R8 are not built here. The engine gets an optional `extraTools` hook so Level 1's three older tools keep their own writer. `tools/test-cyber-lablinks.mjs` (cp118) now also treats a `dist` older than the engine as stale and skips the page check.

Numbering: highest uploaded was cp118 (cyber). Node 22 for `npm test`.

## Tested
Lab logic on seeds 1, 2, 7 and 42; engine writes all seven Level 1 tool pages; lesson pages carry 47 links across six levels; patch run twice; `npm run sync`; `npm test` (Node 22); claims, academy and docs checks. Not checked: the lab pages in a browser; the wording of the lab cases has had no outside reading.

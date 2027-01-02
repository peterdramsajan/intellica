---
checkpoint: 121
lane: cyber
work: level3-approval-cloud-labs
date: 2027-01-01
base: cp120
docs-only: false
install: "unzip -o Intellica_cp121_cyber_level3-approval-cloud-labs_overlay.zip && node tools/patch-cyber-cp121.mjs && rm Intellica_cp121_cyber_level3-approval-cloud-labs_overlay.zip"
state-changes:
  - "Level 3 gains two runnable practice labs (human approval and emergency stop; cloud inference and runtime hardening), linked from lessons 8, 10 and 11; Level 3 now has five design labs and a Range lab Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 3 tools list and labLinks; patched)
  - site/training/catalog.json (Level 3 lead, course lead and lab text: three design labs became five; patched)
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html (tool count 29 to 31; patched)
needs: []
next: "Other spec labs (L3-R8 architecture defence, Level 2 and 4 to 6 remainders); final cyber launch release (finished wording, labs promoted, full browser suite)"
---
# cp121 cyber: Level 3 approval and cloud labs

Spec labs L3-R4 (human approval and emergency stop) and L3-R7 (cloud inference and runtime hardening) are now runnable, on the pattern of the other design labs: nine cases (two legitimate, seven unsafe), eight controls, one of them deliberately too blunt. The approval lab covers a platform-built preview, approver identity, dual control, approvals bound to one action and expiring, an agent that cannot approve itself or edit the rule, a stop that halts the queue, and an undo. The cloud lab covers scoped roles, secrets at run time, named egress, tenant separation, container settings, signed models and a protected endpoint. L3-R5 (bus) and L3-R6 (cascade) already existed; L3-R8 is the dossier defence in lesson 19, not a replay lab.

`tools/cyber-l3-tools/labs-data.mjs` and `tools/test-cyber-l3.mjs` are cyber-owned and replaced whole; the rest is patched.

Numbering: arch uploaded cp120 (Level 4 lessons) while this was built as cp120, so this is cp121. Node 22 for `npm test`.

## Tested
Seeds 1, 2, 7 and 42 for all five Level 3 labs (nothing on fails, right set passes, blunt control breaks both legitimate cases, removing any control fails, repeatable); engine writes the new lab pages; lesson pages carry 50 links across six levels; patch run twice; `npm run sync`; `npm test` (Node 22); claims, academy and docs checks. Not checked: the lab pages in a browser; no outside reading of the case wording.

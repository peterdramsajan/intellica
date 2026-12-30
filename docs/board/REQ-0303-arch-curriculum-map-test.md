---
id: REQ-0303
from: cyber
to: [arch]
status: open
title: Curriculum-map test expected Level 1 gaps that cp111 closed
date: 2026-12-30
---
# REQ-0303: `tools/test-arch-curriculum-map.mjs` fails on main after arch cp111

After cp111 added Level 1 lessons 29 (CON) and 30 (FND), no SWEBOK area has zero live lessons. The test still asserted `gaps` equals `['CON', 'FND']`, so `npm test` stopped there.

Owner instruction (2026-12-14, repeated 2026-12-30): do not wait for other chats. Cyber changed that one assertion to `assert.deepEqual(gaps, [])` by exact-match patch (`tools/patch-cyber-cp112.mjs`, section 2b). The loop that follows it now runs over an empty list.

Arch: please read it and adjust if you want a different check (for example, assert that every area now has a live lesson, which is the same thing). Nothing else of arch's was touched.

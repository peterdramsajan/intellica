---
checkpoint: 116
lane: cyber
work: complete-course-standalone
date: 2026-12-30
base: cp115
docs-only: false
install: "unzip -o Intellica_cp116_cyber_complete-course-standalone_overlay.zip && node tools/patch-cyber-cp116.mjs && rm Intellica_cp116_cyber_complete-course-standalone_overlay.zip"
state-changes:
  - "The 28-lesson Agentic Cyber Security course is a named complete course outside the six levels, no longer described as the Level 2 course Built not live"
touches-shared:
  - site/training/catalog.json (cybersecurity course: lead, academyPosition, level and supersededBy replaced by standalone: true; featured block and cyber track lead; patched)
  - tools/build-catalog.mjs (reads standalone instead of supersededBy; patched)
  - tools/catalog-html.mjs (breadcrumb reads standalone; patched)
needs: []
next: "Link Level 2 lessons and quizzes to the labs; investor-deck cyber slides; labs for Level 1 and the remaining spec labs; final cyber launch zip"
---
# cp116 cyber: the 28-lesson course stands beside the six levels

The course page, the front-page featured block and the cyber track line all called the 28-lesson course "the online course for Level 2", which has been untrue since Level 2 got its own 14-lesson course. Now the course is described as a complete course in its own right. Code and catalogue use `standalone: true` instead of `level: 2` plus `supersededBy`. It stays off the start-page level picker, as before. Course id, price, access codes and certificates are unchanged.

Numbering: highest uploaded was cp115 (cyber), so this is cp116. Node 22 is needed for `npm test`.

## Tested
Patch run twice; `npm run sync`; `npm test` (Node 22); cyber claims and academy checks. Not checked: the live site in a browser.

---
checkpoint: 118
lane: cyber
work: lesson-lab-links-and-deck
date: 2027-01-01
base: cp117
docs-only: false
install: "unzip -o Intellica_cp118_cyber_lesson-lab-links-and-deck_overlay.zip && node tools/patch-cyber-cp118.mjs && rm Intellica_cp118_cyber_lesson-lab-links-and-deck_overlay.zip"
state-changes:
  - "Each level course lesson page shows a Practise this lesson block linking its practice tools (41 links, all 25 tools of the six levels) Built not live"
  - "The investor deck cyber slides say all six levels are built, with current lesson counts and the new Level 5 numbering Built not live"
touches-shared:
  - tools/build-course.mjs (labCta also shows COPY.labLinks; patched)
  - tools/cyber-level-course.mjs (labLinks map in each level's copy; patched)
  - package.json (test list gains tools/test-cyber-lablinks.mjs; patched)
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html (cyber wording only; patched)
needs: []
next: "Labs for Level 1 and the remaining Level 3 labs; final cyber launch release (finished wording, labs promoted, full browser suite)"
---
# cp118 cyber: lessons link to their labs; investor deck brought up to date

## Lesson pages
The practice tools were only reachable from the labs page. Each lesson page of Levels 1 to 6 now shows "Practise this lesson" with the tool or tools that belong to it, under the player (so beside the quiz). The map lives in the engine (`copy.labLinks`, lesson number to tools); every tool of every level is linked from at least one lesson. `tools/test-cyber-lablinks.mjs` checks the map against each level's tool list and, on a built site, that each lesson page carries exactly its links and every target page exists.

## Investor deck
Cyber slides said Level 6 was specified and gave 12, 14, 16, 18 and 20 lessons. Now: six built levels of 15, 14, 19, 20, 22 and 24 lessons; the Level 5 syllabus, stage and step slides use the 22-lesson numbering (automated tooling is lesson 10, disclosure is lesson 22); the Level 6 box is drawn solid with "Governance file"; the exam map is shown as built and the pilot as the remaining item. Left alone: architecture and platform slides, and the Range-lab counts on the platform slides (not cyber's to change).

Numbering: arch uploaded cp117 (Level 3 lessons) while this was built as cp117, so this is cp118. Node 22 for `npm test`.

## Tested
Patch run twice, and run from an unpatched copy of the four shared files (result identical); lab-links test on a built site; `npm run sync`; `npm test`. Not checked: the pages and the deck in a browser; the lesson-to-lab pairing is my reading of lesson titles, so skim the 41 links.

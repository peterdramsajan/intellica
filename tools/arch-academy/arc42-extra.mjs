// Three online-only lessons added to Level 2 (Mastering arc42). They are NOT in the live workshop deck.
// tools/build-course.mjs inserts them before the appendix. Each entry: part (lesson label), slides (deck slide shape: t, h, e, n, o),
// quiz (same shape as training-private/arc42-quiz.json). The lab steps and sections live in site/training/arc42/lab.json.
// Original text. Case: Doubles-to-Go (the running example of the course).

export const EXTRA = [
  {
    part: 'Part 14b · Agent instruction files, tested',
    slides: [
      { t: 'Part 14b: Agent instruction files, tested', h: "<p class='m'>Part 14b · online only</p><h1>Agent instruction files, tested</h1><p>Every line has to earn its place.</p>" },
      { t: 'A rule is a hypothesis', h: "<h2>A rule is a hypothesis</h2><p>When you write “always do X” in an agent file, you are predicting that the agent will do better with the line than without it.</p><p>Most teams never check. The file grows every time something goes wrong, and nobody removes a line.</p><p class='k'>Treat each line as a claim you can test, and keep only the ones that pass.</p>", n: 'The previous lesson showed that short, specific files tend to do better than long, generated ones. This lesson is the method for getting your own file there, one line at a time.' },
      { t: 'Three questions for every line', h: "<h2>Three questions for every line</h2><table><tr><th>Question</th><th>If the answer is no</th></tr><tr><td>Can the agent not work this out from the code?</td><td>Cut it. The code already says it.</td></tr><tr><td>Did breaking this rule cause a real failure?</td><td>Mark it unproven. Test it before you keep it.</td></tr><tr><td>Can a check catch a broken rule?</td><td>Write the check, or move the rule into a test.</td></tr></table><p class='m'>A line that fails all three is decoration.</p>" },
      { t: 'Audit: a bloated file', h: "<h2>Audit: a bloated file</h2><table><tr><th>Line in the file</th><th>Verdict</th></tr><tr><td>We use TypeScript and Jest</td><td>Cut: package.json says so</td></tr><tr><td>Write clean, readable code</td><td>Cut: nothing to test, nothing to do</td></tr><tr><td>Do not call the provider API directly</td><td>Fix: add “call it through the Payment Adapter (ADR-0003)”</td></tr><tr><td>Every write request carries an idempotency key</td><td>Keep, and enforce with a contract test</td></tr><tr><td>Never touch the invoices table</td><td>Unproven: find the incident, or test it</td></tr></table>" },
      { t: 'Test one line: remove it and rerun', h: "<h2>Test one line: remove it and rerun</h2><ol><li>Pick the rule and one small task where it should matter</li><li>Run the task with the rule, several times</li><li>Run it again without the rule, the same number of times</li><li>Compare against a success test you wrote <b>before</b> you looked</li></ol><p class='m'>Agent runs vary, so one run proves nothing. Same task, same model, same starting commit.</p>", n: 'This is the same fair-experiment idea as the three-arm experiment in Part 14, applied to a single line.' },
      { t: 'The negative control', h: "<h2>The negative control</h2><p>A test that always passes tells you nothing. Before you trust a result, check that your task can fail.</p><p>Run the task with a deliberately <span class='k'>wrong</span> rule. If the agent still passes, the task is too easy to show anything.</p><p class='k'>If it passes without the rule too, the rule is not earning its place.</p>" },
      { t: 'Keep a reason next to every rule', h: "<h2>Keep a reason next to every rule</h2><ul><li>Link each rule to the ADR, incident or contract that justifies it</li><li>Put a review date or a trigger on the file: a new model, a new tool, a new architecture decision</li><li>When a rule has no reason left, delete it in the same commit that removes the reason</li></ul><p class='m'>Doubles-to-Go: “All provider calls go through Payment Adapter (ADR-0003)”. If ADR-0003 is superseded, this line is now wrong.</p>" },
      { e: 10, t: 'Exercise 12', h: "<h2>Exercise 12: audit your agent index (10 min)</h2><ol><li>Open the agent index from Part 14</li><li>For every line, answer the three questions and write cut, fix, keep or unproven</li><li>Pick one kept rule and write the test: the task, the success test and what you would compare</li></ol><div class='xp'><b>Experienced?</b> Run the test for real on one rule, three runs each way, and note what changed.</div>" },
      { e: 2, t: 'Check: instruction files', h: "<h2>Check: instruction files (2 min)</h2><ul><li>No line states what the code already shows</li><li>Every rule says what to do instead</li><li>Every rule has a reason you can point to</li><li>At least one rule has a check or a test</li></ul>" },
    ],
    quiz: [
      { q: 'A line in your agent file says “write clean code”. What is the best action?', o: ['Keep it, it does no harm', 'Cut it, or replace it with a rule you can check', 'Move it to the top', 'Make it longer'], a: 1, why: 'A line that cannot be checked and gives no alternative does not change what the agent does.' },
      { q: 'You remove a rule and the agent still passes your task every time. What does that show?', o: ['The rule is essential', 'The rule is not earning its place for this task', 'The agent ignored the file', 'The test is perfect'], a: 1, why: 'If the result does not change without the rule, the rule is not helping on that task.' },
      { q: 'Why run a negative control?', o: ['To make the experiment longer', 'To check that your task can fail at all', 'To train the agent', 'To avoid writing a success test'], a: 1, why: 'A task that cannot fail cannot show that a rule helps.' },
      { q: 'What should sit next to each rule in the file?', o: ['The author’s name', 'The reason: an ADR, incident or contract', 'A joke', 'The date it was typed'], a: 1, why: 'A rule with its reason can be removed safely when the reason goes away.' },
    ],
    step: {
      title: 'Audit and test your agent index', sections: ['agents'], minutes: 15,
      brief: 'Take the agent index from the last step and test it line by line.',
      do: ['For every line, write cut, fix, keep or unproven next to it. Delete the cuts.', 'For each kept rule, add the reason in brackets: an ADR, a contract or an incident.', 'Pick one rule and write one sentence for how you would test it: the task, the success test, and what you would compare.', 'Add one line saying when the file should be reviewed.'],
      done: ['No line states what the code already shows', 'Every rule says what to do instead', 'Every rule has a reason in brackets', 'One rule has a test described'],
      experienced: 'Run the test on one rule, three runs with it and three without, and write down what changed.',
    },
  },

  {
    part: 'Part 14c · Handover documents',
    slides: [
      { t: 'Part 14c: Handover documents', h: "<p class='m'>Part 14c · online only</p><h1>Handover documents</h1><p>Work that survives the end of a session.</p>" },
      { t: 'Every session ends', h: "<h2>Every session ends</h2><ul><li><span class='k'>People:</span> shifts end, people take leave, people change teams</li><li><span class='k'>Agents:</span> a session closes, and the next one starts knowing nothing</li><li><span class='k'>You:</span> next Monday, you will not remember Friday</li></ul><p class='k'>The next reader starts cold. A handover is what you leave them.</p>", n: 'The code shows what exists. It does not show what was tried, what is half done or what to do next. That gap is what a handover fills.' },
      { t: 'What a handover must hold', h: "<h2>What a handover must hold</h2><table><tr><th>Part</th><th>Question it answers</th></tr><tr><td>State</td><td>What works, what is half done, what is broken</td></tr><tr><td>Next step</td><td>What do I do first, exactly?</td></tr><tr><td>Decisions</td><td>What was chosen and why (link the ADR)</td></tr><tr><td>Traps</td><td>What looks right but is wrong, or was tried and failed</td></tr><tr><td>Proof</td><td>How do I check the state is what you say it is?</td></tr></table>" },
      { t: 'The cold-start test', h: "<h2>The cold-start test</h2><p>Give the handover and the repository to someone who has never seen the work. Do not explain anything.</p><p>Can they say what to do first, and why, in five minutes?</p><p class='k'>If not, the handover is not finished. Fix the document, not the reader.</p>" },
      { t: 'Example: Doubles-to-Go handover', h: "<h2>Example: a short handover</h2><div class='xp sx8'># Handover: order retries (2026-12-14, commit 4f2a9c1)<br><br>## State<br>- Retry with backoff works for card payments (tests pass)<br>- Cash-on-pickup retries not started<br><br>## Next step<br>- Add the idempotency key to the cash path. Contract: docs/contracts/place-order.md<br><br>## Decisions<br>- Max 5 attempts (ADR-0007)<br><br>## Traps<br>- Do not retry on a 4xx: it created duplicate orders last week<br><br>## Proof<br>- npm test: 212 pass. Check the failing case: test/retry-cash.todo.js</div>" },
      { t: 'What does not belong', h: "<h2>What does not belong</h2><ul><li>A diary of everything you did. Nobody can act on it.</li><li>Passwords, keys or personal data</li><li>Anything the code or the arc42 already says: link to it</li><li>Opinions with no decision attached</li></ul><p class='m'>Short and exact beats long and complete.</p>" },
      { t: 'Keep it true', h: "<h2>Keep it true</h2><ul><li>Write it as the <span class='k'>last</span> action of the session, while you still remember</li><li>Put the date and the commit on top so a reader can tell if it is stale</li><li>Replace it each time. Do not stack up old ones.</li><li>The next person deletes what they have used</li></ul>" },
      { e: 10, t: 'Exercise 13', h: "<h2>Exercise 13: write a handover (10 min)</h2><ol><li>Pick the piece of work you would hand over first, today</li><li>Fill the five parts: state, next step, decisions, traps, proof</li><li>Put the date and commit on top</li><li>Swap with a teammate, or read it tomorrow, and run the cold-start test</li></ol><div class='xp'><b>Experienced?</b> Hand it to a fresh agent session and see which question it has to ask you.</div>" },
      { e: 2, t: 'Check: handover', h: "<h2>Check: handover (2 min)</h2><ul><li>The next step is one action, not a topic</li><li>At least one trap is named</li><li>Date and commit are on top</li><li>No secrets are in it</li></ul>" },
    ],
    quiz: [
      { q: 'What is the first thing a reader needs from a handover?', o: ['A history of the project', 'The exact next step', 'The author’s opinions', 'A list of every file'], a: 1, why: 'A cold reader has to be able to act. The next step comes with the state.' },
      { q: 'Why put the date and commit at the top?', o: ['It looks official', 'So the reader can tell whether it is stale', 'To assign blame', 'The tools require it'], a: 1, why: 'If the code has moved on since the commit, the reader knows to check before trusting it.' },
      { q: 'What does the cold-start test check?', o: ['Whether the code compiles', 'Whether someone new can continue without asking you', 'Whether the team agrees', 'Whether the file is short'], a: 1, why: 'The test of a handover is what a stranger can do with it.' },
      { q: 'Which belongs in a handover?', o: ['A password for the test account', 'A trap: “do not retry on a 4xx”', 'A copy of the whole arc42', 'A log of every command'], a: 1, why: 'Traps are the facts the code cannot show. Secrets never belong, and long copies go stale.' },
    ],
    step: {
      title: 'Write a handover', sections: ['handover'], minutes: 10,
      brief: 'Leave the next reader what they need to continue cold.',
      do: ['Put today’s date and the current commit at the top.', 'Write the state in three lines or fewer: works, half done, broken.', 'Write the next step as one action.', 'Add the decisions (with links), at least one trap, and how to check the state.'],
      done: ['Date and commit are on top', 'The next step is one action', 'At least one trap is named', 'There are no secrets in it'],
      experienced: 'Hand it to a fresh agent session and write down the first question it asks.',
    },
  },

  {
    part: 'Part 14d · Briefs and decision records',
    slides: [
      { t: 'Part 14d: Briefs and decision records', h: "<p class='m'>Part 14d · online only</p><h1>Briefs and decision records</h1><p>Documents that stay alive.</p>" },
      { t: 'Two documents, two jobs', h: "<h2>Two documents, two jobs</h2><table><tr><th></th><th>Brief</th><th>Decision record</th></tr><tr><td>Answers</td><td>What are we making, and when is it done?</td><td>What did we choose, and why?</td></tr><tr><td>Changes</td><td>Whenever understanding changes</td><td>Never edited once accepted: replaced</td></tr><tr><td>Reader</td><td>Whoever starts the work</td><td>Whoever wonders about the past</td></tr></table>", n: 'Section 9 of arc42 already holds decisions. This lesson shows how a decision record is kept, and how a brief keeps pointing at the right ones.' },
      { t: 'What a brief holds', h: "<h2>What a brief holds</h2><ul><li><span class='k'>Goal:</span> what and why, in two sentences</li><li><span class='k'>Done when:</span> checks anyone can run</li><li><span class='k'>Constraints:</span> links to section 2 and the relevant ADRs</li><li><span class='k'>Out of scope:</span> what we are not doing</li><li><span class='k'>Open questions:</span> what we do not know yet</li></ul><p class='m'>A brief with no “done when” is a wish.</p>" },
      { t: 'Example: Doubles-to-Go brief', h: "<h2>Example: a brief</h2><div class='xp sx8'># Brief: pickup reminders<br>Goal: customers get one text 10 minutes before their pickup slot, so fewer orders are left uncollected.<br>Done when: a test order sends exactly one text; a repeated request sends no second text (idempotency key, ADR-0007).<br>Constraints: C3 (no card data in messages); SMS provider contract (ADR-0004).<br>Out of scope: email, and reminders for cash orders.<br>Open: who pays for texts above the free tier?</div>" },
      { t: 'A decision record, in five parts', h: "<h2>A decision record, in five parts</h2><ol><li><span class='k'>Title</span> and number: ADR-0007</li><li><span class='k'>Status:</span> proposed, accepted, or superseded by ADR-00NN</li><li><span class='k'>Context:</span> the forces at play, in plain words</li><li><span class='k'>Decision:</span> what we will do</li><li><span class='k'>Consequences:</span> what gets easier, and what gets harder</li></ol><p class='m'>The format goes back to Michael Nygard’s 2011 essay on documenting architecture decisions. Keep records in the repository, next to the code.</p>" },
      { t: 'How a record stays alive', h: "<h2>How a record stays alive</h2><ul><li>An accepted record is <span class='k'>not rewritten</span>. When the decision changes, write a new record and mark the old one superseded, with a link both ways.</li><li>Add a <span class='k'>revisit if</span> line: the condition that should reopen the decision (“if volume passes 2,000 orders a minute”).</li><li>The brief links to the records it relies on. A record links back to the briefs it served.</li></ul>" },
      { t: 'Drift check', h: "<h2>Drift check</h2><table><tr><th>Symptom</th><th>Fix</th></tr><tr><td>Brief cites an ADR that is superseded</td><td>Update the link and re-read the brief</td></tr><tr><td>Code does something no record explains</td><td>Write the record, or change the code</td></tr><tr><td>A “revisit if” condition is now true</td><td>Open a new record</td></tr></table><p class='m'>A small script that checks every ADR link resolves catches most of this.</p>" },
      { e: 12, t: 'Exercise 14', h: "<h2>Exercise 14: brief and record (12 min)</h2><ol><li>Write a brief for the next piece of work: goal, done when, constraints, out of scope, open questions</li><li>Link one decision it depends on. If you have no record for it, write one in five parts.</li><li>Add a “revisit if” line with a number</li></ol><div class='xp'><b>Experienced?</b> Find an old decision in your project that was changed in code but never replaced on paper, and write the superseding record.</div>" },
      { e: 2, t: 'Check: briefs and records', h: "<h2>Check: briefs and records (2 min)</h2><ul><li>The brief has a “done when” anyone can run</li><li>Every record has a status</li><li>No accepted record was edited: it was replaced</li><li>Each record has a revisit condition</li></ul>" },
    ],
    quiz: [
      { q: 'An accepted ADR no longer fits. What do you do?', o: ['Edit the old record', 'Write a new record and mark the old one superseded', 'Delete it', 'Ignore it'], a: 1, why: 'The old record stays as history. The new one explains the change.' },
      { q: 'What makes a brief more than a wish?', o: ['A long description', 'A “done when” anyone can check', 'A deadline', 'A picture'], a: 1, why: 'Without a check that tells you the work is done, nobody can agree it is.' },
      { q: 'What does a “revisit if” line do?', o: ['Delays the decision', 'Says what condition should reopen it', 'Names the owner', 'Replaces the context'], a: 1, why: 'It turns a silent assumption into a trigger someone can see.' },
      { q: 'Where should decision records live?', o: ['In a chat thread', 'In the repository, next to the code', 'In one person’s notes', 'On a whiteboard'], a: 1, why: 'Next to the code they are found, versioned and reviewed with it.' },
    ],
    step: {
      title: 'Write a brief and a decision record', sections: ['brief'], minutes: 12,
      brief: 'One living brief, and one decision record it points to.',
      do: ['Write the brief: goal, done when, constraints, out of scope, open questions.', 'Link one decision. Write its record: title, status, context, decision, consequences.', 'Add a “revisit if” line with a number.', 'Check that the brief links to the record and the record links back.'],
      done: ['The brief has a done-when check anyone can run', 'The record has a status', 'A revisit condition is written with a number', 'Brief and record link to each other'],
      experienced: 'Replace one old decision from your project with a superseding record, and link both ways.',
    },
  },
];

// New lab sections these steps use (merged into site/training/arc42/lab.json by the same patch that adds the steps).
export const SECTIONS = [
  { key: 'handover', title: 'Handover (not part of arc42)', short: 'Handover', extra: true,
    template: ['# Handover: _what_ (_date_, commit _hash_)', '', '## State', '- _works_', '- _half done_', '- _broken_', '', '## Next step', '- _one action_', '', '## Decisions', '- _what, and the ADR_', '', '## Traps', '- _what looks right but is wrong_', '', '## Proof', '- _how to check this is true_'],
    snippets: [{ label: 'Trap line', text: ['- Do not _thing_: _what happened last time_.'] }] },
  { key: 'brief', title: 'Brief and decision record (not part of arc42)', short: 'Brief', extra: true,
    template: ['# Brief: _name_', 'Goal: _what and why, two sentences_', 'Done when: _checks anyone can run_', 'Constraints: _C1, ADR-0001_', 'Out of scope: _what we are not doing_', 'Open: _what we do not know yet_', '', '# ADR-_NNNN_: _title_', 'Status: _proposed / accepted / superseded by ADR-NNNN_', 'Context: _the forces, in plain words_', 'Decision: _what we will do_', 'Consequences: _easier, and harder_', 'Revisit if: _a condition with a number_'],
    snippets: [{ label: 'Revisit line', text: ['Revisit if: _measure_ passes _number_.'] }] },
];
